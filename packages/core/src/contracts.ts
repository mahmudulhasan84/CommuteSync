/**
 * Cross-module interface contracts between Mahmud (H-*) and Alamin (A-*).
 * Both developers code against these types so parallel work compiles and runs
 * cleanly without waiting for the other developer to finish.
 */

export type UserRole = "HOST" | "PASSENGER" | "MODERATOR";
export type VerificationStatus = "PENDING" | "VERIFIED" | "SUSPENDED";
export type GenderCode = "FEMALE" | "MALE" | "OTHER" | "UNSPECIFIED";
export type LocaleCode = "en" | "bn";

export interface NotificationPayload {
  userId: string;
  type:
    | "BOOKING_REQUESTED"
    | "BOOKING_ACCEPTED"
    | "BOOKING_REJECTED"
    | "BOOKING_CANCELLED"
    | "WAITLIST_SEAT_OPEN"
    | "ID_APPROVED"
    | "ID_REJECTED"
    | "SOS_ALERT"
    | "STATEMENT_READY";
  title: string;
  body: string;
  metaJson?: Record<string, unknown>;
}

export interface SafetyExclusions {
  blockedUserIds: string[];
  onlyWomenOnly: boolean;
}

export interface WorkerWakePayload {
  jobName:
    | "test.ping"
    | "rides.generate7d"
    | "match.compute"
    | "ride.settle"
    | "cost.monthly"
    | "demand.aggregate";
  data: Record<string, unknown>;
}

export interface SegmentSeatDeltaParams {
  rideId: string;
  fromSeq: number;
  toSeq: number;
  /** Negative to reserve seats (e.g. -1), positive to release seats (e.g. +1). */
  delta: number;
}

/**
 * Contract signatures implemented inside each owner's feature module.
 */
export interface CrossModuleContracts {
  /** Owner: Alamin (A-02). Atomic RideSegment update inside Prisma tx. */
  updateSegmentSeatsTx: (tx: unknown, params: SegmentSeatDeltaParams) => Promise<{ ok: boolean }>;
  /** Owner: Alamin (A-07). True if user has an unpaid statement older than 7 days. */
  hasOverdueStatement: (userId: string) => Promise<boolean>;
  /** Owner: Mahmud (H-07). Creates notification row (used by H-05, H-06, A-10). */
  sendNotification: (payload: NotificationPayload) => Promise<void>;
  /** Owner: Mahmud (H-13). Used by Alamin's matcher (A-03). */
  getSafetyExclusions: (userId: string) => Promise<SafetyExclusions>;
  /** Owner: Alamin (A-12). Score adjustment added to match score (A-03). */
  getReliabilityBonus: (userId: string) => Promise<number>;
}

const getEnv = (): Record<string, string | undefined> =>
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

/**
 * Safe default stubs so local builds pass before both sides replace their own handler.
 */
export const defaultStubs: CrossModuleContracts = {
  async updateSegmentSeatsTx() {
    return { ok: true };
  },
  async hasOverdueStatement() {
    return false;
  },
  async sendNotification(payload) {
    if (getEnv().NODE_ENV !== "production") {
      console.info("[stub:sendNotification]", payload.type, payload.userId);
    }
  },
  async getSafetyExclusions() {
    return { blockedUserIds: [], onlyWomenOnly: false };
  },
  async getReliabilityBonus() {
    return 0;
  },
};

/**
 * Safe helper to wake the background worker (A-01 / A-08).
 * Skips quietly if WORKER_WAKE_URL is not configured locally.
 */
export async function wakeWorker(payload: WorkerWakePayload): Promise<{ queued: boolean; skipped?: boolean }> {
  const env = getEnv();
  const wakeUrl = env.WORKER_WAKE_URL;
  const secret = env.WORKER_SECRET;
  if (!wakeUrl || !secret) {
    return { queued: false, skipped: true };
  }

  const res = await fetch(wakeUrl, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-worker-secret": secret,
    },
    body: JSON.stringify(payload),
  });
  return { queued: res.ok };
}
