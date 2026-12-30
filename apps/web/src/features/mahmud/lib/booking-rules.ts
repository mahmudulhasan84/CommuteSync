import { isWithinLateCancelWindow } from "@commutesync/core";
import { AppError } from "./errors";
import type { GenderCode } from "@commutesync/core";

export type SpecBookingStatus =
  | "REQUESTED"
  | "ACCEPTED"
  | "REJECTED"
  | "CANCELLED"
  | "EXPIRED"
  | "CHECKED_IN"
  | "COMPLETED"
  | "NO_SHOW";

export type SpecRideStatus = "SCHEDULED" | "STARTED" | "COMPLETED" | "CANCELLED";

export interface BookingCheckInput {
  userId: string;
  userStatus: "PENDING" | "VERIFIED" | "SUSPENDED";
  userGender: GenderCode;
  rideHostId: string;
  rideStatus: SpecRideStatus;
  rideDepartureAt: Date;
  rideWomenOnly: boolean;
  totalStops: number;
  fromSeq: number;
  toSeq: number;
  isBlockedEitherWay: boolean;
  hasOverdue: boolean;
  hasActiveBookingSameRide: boolean;
  hasAcceptedBookingWithin60Min: boolean;
  segmentSeatsLeft: number[]; // seatsLeft for seq in [fromSeq, toSeq)
  now?: Date;
}

/**
 * H-04 exact 9-step validation order. Stops on the FIRST failure.
 */
export function validateBookingRequest(input: BookingCheckInput): { ok: true } {
  const now = input.now ?? new Date();

  // 1. VERIFIED check
  if (input.userStatus !== "VERIFIED") {
    throw new AppError(403, "VERIFY_FIRST", "আগে যাচাই করুন।");
  }
  // 2. Ride SCHEDULED & not past departure
  if (input.rideStatus !== "SCHEDULED" || input.rideDepartureAt.getTime() <= now.getTime()) {
    throw new AppError(409, "RIDE_UNAVAILABLE", "রাইডটি আর পাওয়া যাচ্ছে না।");
  }
  // 3. Cannot book own ride
  if (input.userId === input.rideHostId) {
    throw new AppError(422, "OWN_RIDE", "নিজের রাইডে সিট বুক করা যাবে না।");
  }
  // 4. Blocked or women-only mismatch -> generic message (hides block/privacy reason)
  if (input.isBlockedEitherWay || (input.rideWomenOnly && input.userGender !== "FEMALE")) {
    throw new AppError(404, "RIDE_NOT_FOUND", "রাইডটি পাওয়া যাচ্ছে না।");
  }
  // 5. Segment sequence bounds
  if (
    !Number.isInteger(input.fromSeq) ||
    !Number.isInteger(input.toSeq) ||
    input.fromSeq < 0 ||
    input.fromSeq >= input.toSeq ||
    input.toSeq >= input.totalStops
  ) {
    throw new AppError(422, "INVALID_SEGMENTS", "ওঠা ও নামার স্টপেজ সঠিক নয়।");
  }
  // 6. Overdue balance (A-07)
  if (input.hasOverdue) {
    throw new AppError(403, "OVERDUE_BALANCE", "বকেয়া পরিশোধ করুন।");
  }
  // 7. Duplicate active booking on same ride
  if (input.hasActiveBookingSameRide) {
    throw new AppError(409, "DUPLICATE_BOOKING", "এই রাইডে তোমার একটি সক্রিয় বুকিং ইতিমধ্যেই আছে।");
  }
  // 8. Overlapping ACCEPTED booking within 60 minutes
  if (input.hasAcceptedBookingWithin60Min) {
    throw new AppError(409, "TIME_OVERLAP", "একই সময়ে (৬০ মিনিটের মধ্যে) অন্য একটি রাইডের সাথে সময় মিলে যাচ্ছে।");
  }
  // 9. Seats available across every segment i in [fromSeq, toSeq)
  const expectedSegments = input.toSeq - input.fromSeq;
  if (
    input.segmentSeatsLeft.length < expectedSegments ||
    input.segmentSeatsLeft.some((seats) => seats <= 0)
  ) {
    throw new AppError(409, "NO_SEATS_LEFT", "এই অংশে কোনো সিট খালি নেই।");
  }

  return { ok: true };
}

export function isRequestExpired(
  status: SpecBookingStatus,
  departureAt: Date,
  now: Date = new Date()
): boolean {
  return status === "REQUESTED" && departureAt.getTime() <= now.getTime();
}

export function getPassengerCancelOutcome(input: {
  status: SpecBookingStatus;
  departureAt: Date;
  cancelReason?: "USER_CANCEL" | "SKIP_TODAY";
  now?: Date;
}): { releaseSeats: boolean; lateCancel: boolean; cancelReason: string } {
  if (input.status === "CHECKED_IN" || input.status === "COMPLETED" || input.status === "CANCELLED") {
    throw new AppError(409, "CANNOT_CANCEL", "এই অবস্থায় বুকিং বাতিল করা যাবে না।");
  }
  if (input.status === "REJECTED" || input.status === "EXPIRED" || input.status === "NO_SHOW") {
    throw new AppError(409, "CANNOT_CANCEL", "এই বুকিংটি আর বাতিল করা যাবে না।");
  }

  const wasAccepted = input.status === "ACCEPTED";
  const lateCancel = wasAccepted && isWithinLateCancelWindow(input.departureAt, input.now);

  return {
    releaseSeats: wasAccepted,
    lateCancel,
    cancelReason: input.cancelReason ?? "USER_CANCEL",
  };
}

export function validateHostRideCancel(reason?: string): string {
  const clean = reason?.trim() ?? "";
  if (clean.length < 3) {
    throw new AppError(422, "REASON_REQUIRED", "পুরো রাইড বাতিল করতে কারণ লিখতে হবে।");
  }
  return clean;
}

/**
 * Checks whether a timestamp falls on "today" in Asia/Dhaka (UTC+6).
 */
export function isTodayInDhaka(target: Date, now: Date = new Date()): boolean {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return fmt.format(target) === fmt.format(now);
}

export function canShowSkipToday(input: {
  status: SpecBookingStatus;
  departureAt: Date;
  now?: Date;
}): boolean {
  const now = input.now ?? new Date();
  if (input.status !== "ACCEPTED" && input.status !== "REQUESTED") return false;
  if (input.departureAt.getTime() <= now.getTime()) return false;
  return isTodayInDhaka(input.departureAt, now);
}

/**
 * H-13 rule: Only FEMALE hosts can create women-only rides, and
 * only FEMALE passengers can view/book them.
 */
export function canHostCreateWomenOnlyRide(gender: GenderCode): boolean {
  return gender === "FEMALE";
}
