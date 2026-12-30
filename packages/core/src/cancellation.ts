import { LATE_CANCEL_FEE_RATIO, LATE_CANCEL_WINDOW_MS } from "./constants.js";

/**
 * Single source of truth for the 2-hour cancellation rule used by:
 * - H-05 (Booking cancel)
 * - H-10 (Skip Today)
 * - A-05 (Trip settlement / 50% late cancellation charge)
 */
export function isWithinLateCancelWindow(
  departureAt: Date | string,
  now: Date = new Date()
): boolean {
  const departureMs = typeof departureAt === "string" ? Date.parse(departureAt) : departureAt.getTime();
  const diffMs = departureMs - now.getTime();
  return diffMs <= LATE_CANCEL_WINDOW_MS;
}

export type CancelPolicyType = "EARLY" | "LATE" | "SKIP_TODAY";

export function classifyCancellation(
  departureAt: Date | string,
  isSkipToday: boolean,
  now: Date = new Date()
): { cancelType: CancelPolicyType; chargeRatio: number } {
  const isLate = isWithinLateCancelWindow(departureAt, now);
  if (isLate) {
    return { cancelType: "LATE", chargeRatio: LATE_CANCEL_FEE_RATIO };
  }
  return { cancelType: isSkipToday ? "SKIP_TODAY" : "EARLY", chargeRatio: 0 };
}

export function computeCancelChargePoisha(
  farePoisha: number,
  departureAt: Date | string,
  now: Date = new Date()
): number {
  if (!isWithinLateCancelWindow(departureAt, now)) {
    return 0;
  }
  return Math.round(farePoisha * LATE_CANCEL_FEE_RATIO);
}
