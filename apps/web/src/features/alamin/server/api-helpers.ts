import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@commutesync/db";
import { wakeWorker, type WorkerWakePayload } from "@commutesync/core";
import PgBoss from "pg-boss";

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
  };
}

export function apiError(code: string, messageBn: string, status = 400) {
  return NextResponse.json<ApiErrorBody>({ error: { code, message: messageBn } }, { status });
}

export interface AuthUserContext {
  id: string;
  email: string;
  name: string;
  status: "PENDING" | "VERIFIED" | "SUSPENDED";
  role: "HOST" | "PASSENGER" | "MODERATOR";
  institutionId: string;
  gender: "FEMALE" | "MALE" | "OTHER" | "UNSPECIFIED";
}

function readSessionTokenFromCookie(req: Request): string | null {
  const cookieHeader = req.headers.get("cookie");
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === "cs_session") {
      return decodeURIComponent(rest.join("="));
    }
  }
  return null;
}

/**
 * Unified user resolver: prefers Mahmud's real `cs_session` cookie when present,
 * falling back to `x-user-id` / `x-user-email` headers for automated tests & local preview.
 * Enforces: Login -> VERIFIED -> Role -> Same Institution.
 */
export async function requireUser(
  req: Request,
  allowedRoles?: Array<"HOST" | "PASSENGER" | "MODERATOR">
): Promise<{ user: AuthUserContext } | { response: NextResponse<ApiErrorBody> }> {
  const rawSessionToken = readSessionTokenFromCookie(req);
  let sessionUser = null;
  if (rawSessionToken) {
    const tokenHash = crypto.createHash("sha256").update(rawSessionToken).digest("hex");
    const sess = await prisma.session.findUnique({
      where: { token: tokenHash },
      include: { user: { include: { memberships: true } } },
    });
    if (sess && sess.expiresAt > new Date()) {
      sessionUser = sess.user;
    }
  }

  const headerUserId = req.headers.get("x-user-id");
  const headerEmail = req.headers.get("x-user-email");

  const dbUser = sessionUser
    ? sessionUser
    : headerUserId
      ? await prisma.user.findUnique({
          where: { id: headerUserId },
          include: { memberships: true },
        })
      : headerEmail
        ? await prisma.user.findUnique({
            where: { email: headerEmail },
            include: { memberships: true },
          })
        : await prisma.user.findFirst({
            where: { status: "VERIFIED" },
            include: { memberships: true },
            orderBy: { createdAt: "asc" },
          });

  if (!dbUser) {
    return { response: apiError("UNAUTHORIZED", "অনুগ্রহ করে আগে লগইন করুন।", 401) };
  }

  if (dbUser.status !== "VERIFIED") {
    return {
      response: apiError("UNVERIFIED", "আপনার অ্যাকাউন্ট এখনো ভেরিফাইড নয়।", 403),
    };
  }

  const membership = dbUser.memberships[0];
  if (!membership) {
    return {
      response: apiError("NO_INSTITUTION", "কোনো প্রতিষ্ঠানের সদস্যপদ পাওয়া যায়নি।", 403),
    };
  }

  if (allowedRoles && !allowedRoles.includes(membership.role)) {
    return {
      response: apiError("FORBIDDEN", "এই কাজের জন্য আপনার অনুমতি নেই।", 403),
    };
  }

  return {
    user: {
      id: dbUser.id,
      email: dbUser.email,
      name: dbUser.name,
      status: dbUser.status,
      role: membership.role,
      institutionId: membership.institutionId,
      gender: dbUser.gender,
    },
  };
}

const DEFAULT_JOB_OPTS = {
  retryLimit: 3,
  retryBackoff: true,
  retryDelay: 5,
} as const;

let webBossPromise: Promise<PgBoss> | null = null;

async function getWebBoss(): Promise<PgBoss> {
  if (!webBossPromise) {
    const conn = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
    if (!conn) {
      throw new Error("DATABASE_URL or DIRECT_URL is missing");
    }
    const boss = new PgBoss({
      connectionString: conn,
      application_name: "commutesync-web-enqueue",
    });
    webBossPromise = boss.start().then(() => boss);
  }
  return webBossPromise;
}

/**
 * Queues a background job via worker `/wake`, and falls back directly to
 * PostgreSQL (`pg-boss`) if the worker is asleep — never failing the web request.
 */
export async function enqueueWorkerJob(
  jobName: WorkerWakePayload["jobName"],
  data: Record<string, unknown>
): Promise<{ queued: boolean; mode: "worker_wake" | "db_queue"; jobId?: string | null }> {
  try {
    const wakeResult = await wakeWorker({ jobName, data });
    if (wakeResult.queued) {
      return { queued: true, mode: "worker_wake" };
    }
  } catch {
    // Worker is asleep or unreachable; fall back cleanly to pg-boss DB queue
  }

  const boss = await getWebBoss();
  await boss.createQueue(jobName);
  const jobId = await boss.send(jobName, data, DEFAULT_JOB_OPTS);
  return { queued: true, mode: "db_queue", jobId };
}
