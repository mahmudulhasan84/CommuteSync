import { NextResponse } from "next/server";
import { wakeWorker, type WorkerWakePayload } from "@commutesync/core";
import { PgBoss } from "pg-boss";
import {
  getModeratorSessionUser,
  getSessionUser,
} from "@/features/mahmud/lib/server/session";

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

/**
 * Shared auth guard backed by the real `cs_session` HttpOnly cookie.
 * Never trusts client-supplied `x-user-id` / `x-user-email` headers and
 * never falls back to another database user.
 * Enforces: Login -> NOT SUSPENDED -> VERIFIED -> Institution -> Role.
 */
export async function requireUser(
  _req: Request,
  allowedRoles?: Array<"HOST" | "PASSENGER" | "MODERATOR">
): Promise<{ user: AuthUserContext } | { response: NextResponse<ApiErrorBody> }> {
  const modOnly =
    Boolean(allowedRoles) &&
    allowedRoles!.length === 1 &&
    allowedRoles![0] === "MODERATOR";
  const sessionUser = modOnly
    ? await getModeratorSessionUser()
    : await getSessionUser();

  if (!sessionUser) {
    return { response: apiError("UNAUTHORIZED", "অনুগ্রহ করে আগে লগইন করুন।", 401) };
  }

  if (sessionUser.status === "SUSPENDED") {
    return {
      response: apiError("SUSPENDED", "আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে।", 403),
    };
  }

  if (sessionUser.status !== "VERIFIED") {
    return {
      response: apiError("UNVERIFIED", "আপনার অ্যাকাউন্ট এখনো ভেরিফাইড নয়।", 403),
    };
  }

  if (!sessionUser.institutionId) {
    return {
      response: apiError("NO_INSTITUTION", "কোনো প্রতিষ্ঠানের সদস্যপদ পাওয়া যায়নি।", 403),
    };
  }

  const matchedRole = allowedRoles
    ? allowedRoles.find((role) => sessionUser.roles.includes(role))
    : (sessionUser.roles[0] as AuthUserContext["role"] | undefined);

  if (!matchedRole) {
    return {
      response: apiError("FORBIDDEN", "এই কাজের জন্য আপনার অনুমতি নেই।", 403),
    };
  }

  return {
    user: {
      id: sessionUser.userId,
      email: sessionUser.email,
      name: sessionUser.name,
      status: sessionUser.status,
      role: matchedRole,
      institutionId: sessionUser.institutionId,
      gender: sessionUser.gender,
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
