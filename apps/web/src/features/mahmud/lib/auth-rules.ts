import crypto from "node:crypto";
import { AppError } from "./errors";

export const BD_PHONE_REGEX = /^01[3-9]\d{8}$/;
export const OTP_LENGTH = 6;
export const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
export const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60 seconds
export const OTP_MAX_PER_HOUR = 5;
export const OTP_MAX_ATTEMPTS = 5;

export function isValidBdPhone(phone: string): boolean {
  return BD_PHONE_REGEX.test(phone.trim());
}

export function isValidPassword(password: string): boolean {
  return typeof password === "string" && password.length >= 8;
}

/**
 * Exact institutional domain check.
 * Blocks spoofing like "buet.ac.bd.evil.com" or "fakebuet.ac.bd".
 */
export function isEmailDomainAllowed(email: string, allowedDomains: string[]): boolean {
  const normalized = email.trim().toLowerCase();
  const parts = normalized.split("@");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return false;
  const emailDomain = parts[1];

  return allowedDomains.some((raw) => {
    const domain = raw.trim().toLowerCase().replace(/^@/, "");
    return domain.length > 0 && emailDomain === domain;
  });
}

export function generateOtpCode(): string {
  // Cryptographically secure 6-digit OTP
  return crypto.randomInt(100000, 1000000).toString();
}

export function hashSecretCode(code: string, saltSecret: string): string {
  return crypto.createHmac("sha256", saltSecret).update(code.trim()).digest("hex");
}

export function verifySecretCodeHash(code: string, expectedHash: string, saltSecret: string): boolean {
  const actualHash = hashSecretCode(code, saltSecret);
  const a = Buffer.from(actualHash, "hex");
  const b = Buffer.from(expectedHash, "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export interface OtpRateState {
  lastSentAt: Date | null;
  sentCountLastHour: number;
}

export function checkOtpSendAllowed(
  state: OtpRateState,
  now: Date = new Date()
): { allowed: true } | { allowed: false; retryAfterSec: number; reasonBn: string } {
  if (state.lastSentAt) {
    const elapsedMs = now.getTime() - state.lastSentAt.getTime();
    if (elapsedMs < OTP_RESEND_COOLDOWN_MS) {
      const retryAfterSec = Math.ceil((OTP_RESEND_COOLDOWN_MS - elapsedMs) / 1000);
      return {
        allowed: false,
        retryAfterSec,
        reasonBn: `আবার OTP পাঠাতে ${retryAfterSec} সেকেন্ড অপেক্ষা করো।`,
      };
    }
  }
  if (state.sentCountLastHour >= OTP_MAX_PER_HOUR) {
    return {
      allowed: false,
      retryAfterSec: 3600,
      reasonBn: "এক ঘণ্টায় সর্বোচ্চ ৫ বার OTP পাঠানো যায়। পরে আবার চেষ্টা করো।",
    };
  }
  return { allowed: true };
}

export interface StoredOtpState {
  hash: string;
  expiresAt: Date;
  attempts: number;
  invalidated: boolean;
}

export function evaluateOtpAttempt(
  stored: StoredOtpState,
  inputCode: string,
  saltSecret: string,
  now: Date = new Date()
): { ok: true } | { ok: false; code: string; messageBn: string; invalidate: boolean } {
  if (stored.invalidated) {
    return {
      ok: false,
      code: "OTP_INVALIDATED",
      messageBn: "এই OTP বাতিল হয়ে গেছে। নতুন OTP চাও।",
      invalidate: true,
    };
  }
  if (now.getTime() > stored.expiresAt.getTime()) {
    return {
      ok: false,
      code: "OTP_EXPIRED",
      messageBn: "OTP-এর মেয়াদ শেষ হয়ে গেছে। নতুন OTP চাও।",
      invalidate: true,
    };
  }
  if (!/^\d{6}$/.test(inputCode.trim())) {
    return {
      ok: false,
      code: "OTP_INVALID_FORMAT",
      messageBn: "৬ সংখ্যার সঠিক OTP দাও।",
      invalidate: false,
    };
  }
  if (verifySecretCodeHash(inputCode, stored.hash, saltSecret)) {
    return { ok: true };
  }
  const nextAttempts = stored.attempts + 1;
  const shouldInvalidate = nextAttempts >= OTP_MAX_ATTEMPTS;
  return {
    ok: false,
    code: shouldInvalidate ? "OTP_MAX_ATTEMPTS" : "OTP_MISMATCH",
    messageBn: shouldInvalidate
      ? "পরপর ৫ বার ভুল OTP দেওয়ায় এটি বাতিল হয়েছে। নতুন OTP চাও।"
      : "ভুল OTP। আবার চেষ্টা করো।",
    invalidate: shouldInvalidate,
  };
}

export type RoleCode = "HOST" | "PASSENGER" | "MODERATOR";
export type MembershipStatusCode = "PENDING" | "VERIFIED" | "SUSPENDED";

export interface AuthGuardContext {
  userId: string;
  institutionId: string;
  status: MembershipStatusCode;
  roles: RoleCode[];
}

/**
 * Enforces the spec's exact guard order:
 * Login -> VERIFIED & not suspended -> Role -> Same institution (404 to hide existence).
 */
export function assertAuthorized(
  ctx: AuthGuardContext | null,
  options: {
    requiredRole?: RoleCode;
    requireVerified?: boolean;
    targetInstitutionId?: string;
  } = {}
): AuthGuardContext {
  if (!ctx) {
    throw new AppError(401, "UNAUTHORIZED", "দয়া করে আগে লগইন করো।");
  }
  if (ctx.status === "SUSPENDED") {
    throw new AppError(403, "ACCOUNT_SUSPENDED", "তোমার অ্যাকাউন্টটি স্থগিত করা হয়েছে।");
  }
  if (options.requireVerified !== false && ctx.status !== "VERIFIED") {
    throw new AppError(403, "VERIFY_REQUIRED", "আগে প্রাতিষ্ঠানিক পরিচয় যাচাই করো।");
  }
  if (options.requiredRole && !ctx.roles.includes(options.requiredRole)) {
    throw new AppError(403, "FORBIDDEN", "এই কাজটি করার অনুমতি তোমার নেই।");
  }
  if (options.targetInstitutionId && options.targetInstitutionId !== ctx.institutionId) {
    // 404 intentionally hides existence of another institution's records
    throw new AppError(404, "NOT_FOUND", "তথ্যটি পাওয়া যায়নি।");
  }
  return ctx;
}

/**
 * H-03 rule: MODERATOR role can ONLY be granted by seed script, never via API/form.
 */
export function isSelfAssignableRole(role: string): role is "HOST" | "PASSENGER" {
  return role === "HOST" || role === "PASSENGER";
}
