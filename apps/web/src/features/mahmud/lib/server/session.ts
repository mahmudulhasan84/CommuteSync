import crypto from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "@commutesync/db";
import { assertAuthorized, type AuthGuardContext, type RoleCode } from "../auth-rules";
import { AppError } from "../errors";

export const SESSION_COOKIE_NAME = "cs_session";
export const MOD_SESSION_COOKIE_NAME = "cs_mod_session";
const SESSION_TTL_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

export function getAuthSecret(): string {
  return (
    process.env.BETTER_AUTH_SECRET ||
    (process.env.NODE_ENV !== "production" ? "dev-local-only-secret-change-in-env" : "")
  );
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hexHash] = parts;
  const actual = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hexHash, "hex");
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

export function hashSessionToken(rawToken: string): string {
  return crypto.createHash("sha256").update(rawToken).digest("hex");
}

export async function createDbSession(
  userId: string,
  meta?: { ipAddress?: string; userAgent?: string }
): Promise<{ rawToken: string; expiresAt: Date }> {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      userId,
      token: tokenHash,
      expiresAt,
      ipAddress: meta?.ipAddress ?? null,
      userAgent: meta?.userAgent ?? null,
    },
  });

  return { rawToken, expiresAt };
}

export async function setSessionCookie(rawToken: string, expiresAt: Date): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export async function setModSessionCookie(rawToken: string, expiresAt: Date): Promise<void> {
  const store = await cookies();
  store.set(MOD_SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearModSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(MOD_SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

async function getSessionUserByCookie(cookieName: string): Promise<
  (AuthGuardContext & {
    email: string;
    name: string;
    gender: "FEMALE" | "MALE" | "OTHER" | "UNSPECIFIED";
    genderVerified: boolean;
    institutionName: string;
    language: "en" | "bn";
    emailVerified: boolean;
  }) | null
> {
  const store = await cookies();
  const rawToken = store.get(cookieName)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const session = await prisma.session.findUnique({
    where: { token: tokenHash },
    include: {
      user: {
        include: {
          memberships: { include: { institution: true } },
        },
      },
    },
  });

  if (!session || session.expiresAt.getTime() <= Date.now()) {
    return null;
  }

  const user = session.user;
  const firstMembership = user.memberships[0];
  const institutionId = firstMembership?.institutionId ?? "";
  const institutionName = firstMembership?.institution?.name ?? "";
  const roles = user.memberships.map((m) => m.role as RoleCode);

  return {
    userId: user.id,
    institutionId,
    institutionName,
    status: user.status,
    roles,
    email: user.email,
    name: user.name,
    gender: user.gender,
    genderVerified: user.genderVerified,
    language: user.language === "bn" ? "bn" : "en",
    emailVerified: user.emailVerified,
  };
}

export async function getSessionUser() {
  return getSessionUserByCookie(SESSION_COOKIE_NAME);
}

export async function getModeratorSessionUser() {
  return getSessionUserByCookie(MOD_SESSION_COOKIE_NAME);
}

/**
 * Spec-mandated requireUser(role) guard.
 * Reads `cs_mod_session` exclusively for MODERATOR routes so moderator and
 * regular user sessions never collide or overwrite each other.
 */
export async function requireUser(
  requiredRole?: RoleCode,
  options?: { requireVerified?: boolean; targetInstitutionId?: string }
) {
  const ctx =
    requiredRole === "MODERATOR"
      ? await getModeratorSessionUser()
      : await getSessionUser();
  assertAuthorized(ctx, {
    requiredRole,
    requireVerified: options?.requireVerified,
    targetInstitutionId: options?.targetInstitutionId,
  });
  return ctx!;
}

export function extractErrorResponse(err: unknown): Response {
  if (err instanceof AppError) {
    return Response.json(err.toBody(), {
      status: err.status,
      headers: { "Cache-Control": "no-store" },
    });
  }
  console.error("[api:unexpected]", err instanceof Error ? err.message : "unknown_error");
  return Response.json(
    { error: { code: "INTERNAL_ERROR", message: "সার্ভারে সমস্যা হয়েছে। পরে আবার চেষ্টা করো।" } },
    { status: 500, headers: { "Cache-Control": "no-store" } }
  );
}
