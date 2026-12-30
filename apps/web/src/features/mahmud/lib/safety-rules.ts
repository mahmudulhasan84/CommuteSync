import crypto from "node:crypto";
import { AppError } from "./errors";
import { hashSecretCode, verifySecretCodeHash } from "./auth-rules";

export const REPORT_CATEGORIES = [
  "HARASSMENT",
  "RECKLESS_DRIVING",
  "UNPAID_SHARE",
  "FAKE_IDENTITY",
  "PUNCTUALITY",
] as const;

export type ReportCategory = (typeof REPORT_CATEGORIES)[number];

/**
 * H-07: Only these notification types trigger an email.
 */
export const EMAIL_NOTIFICATION_TYPES = new Set([
  "OTP",
  "BOOKING_ACCEPTED",
  "RIDE_CANCELLED",
  "ID_APPROVED",
  "ID_REJECTED",
  "STATEMENT_READY",
  "SOS_ALERT",
]);

export function shouldSendEmailForNotification(type: string): boolean {
  return EMAIL_NOTIFICATION_TYPES.has(type);
}

/**
 * H-06: Moderator cannot resolve a report filed by or against themselves.
 */
export function assertCanResolveReport(input: {
  moderatorId: string;
  reporterId: string;
  targetUserId: string;
}): void {
  if (input.moderatorId === input.reporterId || input.moderatorId === input.targetUserId) {
    throw new AppError(403, "SELF_REPORT_FORBIDDEN", "নিজের বিরুদ্ধে বা নিজের করা রিপোর্ট সমাধান করা যাবে না।");
  }
}

export function validateSameRideReport(input: {
  reporterId: string;
  targetUserId: string;
  participantIds: string[];
  category: string;
}): void {
  if (input.reporterId === input.targetUserId) {
    throw new AppError(422, "CANNOT_REPORT_SELF", "নিজেকে রিপোর্ট করা যাবে না।");
  }
  if (!(REPORT_CATEGORIES as readonly string[]).includes(input.category)) {
    throw new AppError(422, "INVALID_CATEGORY", "রিপোর্টের সঠিক ধরন নির্বাচন করো।");
  }
  const set = new Set(input.participantIds);
  if (!set.has(input.reporterId) || !set.has(input.targetUserId)) {
    throw new AppError(403, "NOT_RIDE_PARTICIPANT", "শুধুমাত্র একই রাইডে যুক্ত সদস্যরা একে অন্যকে রিপোর্ট করতে পারবেন।");
  }
}

/**
 * H-11: Boarding PIN rules (4 digits, 30 min pre-departure window,
 * 5 wrong attempts -> 10 min lockout, never exposed in Host API payload).
 */
export const PIN_MAX_ATTEMPTS = 5;
export const PIN_LOCK_MS = 10 * 60 * 1000; // 10 minutes
export const CHECKIN_EARLY_WINDOW_MS = 30 * 60 * 1000; // 30 minutes before departure

export function generateBoardingPin(): string {
  return crypto.randomInt(1000, 10000).toString();
}

export function verifyBoardingPinAttempt(input: {
  bookingStatus: string;
  rideDepartureAt: Date;
  hostId: string;
  actorUserId: string;
  expectedHash: string;
  pinInput: string;
  attempts: number;
  lockedUntil: Date | null;
  secret: string;
  now?: Date;
}): { ok: true } | { ok: false; code: string; messageBn: string; nextAttempts: number; nextLockedUntil: Date | null } {
  const now = input.now ?? new Date();

  if (input.actorUserId !== input.hostId) {
    throw new AppError(403, "FORBIDDEN", "শুধুমাত্র এই রাইডের হোস্ট PIN যাচাই করতে পারবেন।");
  }
  if (input.bookingStatus !== "ACCEPTED") {
    throw new AppError(409, "INVALID_BOOKING_STATUS", "শুধুমাত্র অনুমোদিত বুকিংয়ের জন্য check-in করা যাবে।");
  }
  if (now.getTime() < input.rideDepartureAt.getTime() - CHECKIN_EARLY_WINDOW_MS) {
    throw new AppError(422, "TOO_EARLY", "রাইড ছাড়ার ৩০ মিনিট আগে থেকে check-in চালু হবে।");
  }
  if (input.lockedUntil && input.lockedUntil.getTime() > now.getTime()) {
    throw new AppError(429, "PIN_LOCKED", "৫ বার ভুল PIN দেওয়ায় ১০ মিনিটের জন্য যাচাই বন্ধ আছে।");
  }
  if (verifySecretCodeHash(input.pinInput, input.expectedHash, input.secret)) {
    return { ok: true };
  }
  const nextAttempts = input.attempts + 1;
  const shouldLock = nextAttempts >= PIN_MAX_ATTEMPTS;
  return {
    ok: false,
    code: shouldLock ? "PIN_LOCKED" : "PIN_MISMATCH",
    messageBn: shouldLock
      ? "পরপর ৫ বার ভুল PIN দেওয়ায় ১০ মিনিটের জন্য বন্ধ করা হলো।"
      : "ভুল PIN। আবার চেষ্টা করো।",
    nextAttempts: shouldLock ? 0 : nextAttempts,
    nextLockedUntil: shouldLock ? new Date(now.getTime() + PIN_LOCK_MS) : null,
  };
}

export function hashBoardingPin(pin: string, secret: string): string {
  return hashSecretCode(pin, secret);
}

/**
 * Strips PIN fields before returning booking payloads to a Host.
 */
export function sanitizeBookingForHost<T extends Record<string, unknown>>(booking: T): Omit<T, "pin" | "pinHash"> {
  const copy = { ...booking };
  delete copy.pin;
  delete copy.pinHash;
  return copy;
}

/**
 * H-12: Safe SOS confirmation message (never promises "সাহায্য আসছে").
 */
export const SOS_SENT_MESSAGE_BN =
  "সতর্কবার্তা মডারেটর প্যানেলে পাঠানো হয়েছে। জরুরি প্রয়োজনে এখনই ৯৯৯-এ কল করো অথবা পরিচিত কাউকে তথ্য শেয়ার করো।";
