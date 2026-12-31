import { LATE_CANCEL_FEE_RATIO } from "./constants.js";
import { splitTrip, type TripSegmentInput } from "./cost-split.js";

export interface SettlementBookingInput {
  userId: string;
  fromSeq: number;
  toSeq: number;
  status: string;
  maxSharePoisha: number;
  cancelType?: string | null;
  cancelledAt?: Date | null;
  createdAt: Date;
}

export interface PlannedLedgerEntry {
  userId: string;
  type: "RIDE_SHARE" | "LATE_CANCEL_FEE";
  amountPoisha: number; // negative = rider owes, positive = host credit
  note: string;
}

export interface PlannedRideSettlement {
  entries: PlannedLedgerEntry[];
  hostNetSharePoisha: number;
  totalLateFeesPoisha: number;
}

/**
 * A-05 pure ride settlement calculation.
 * - Host cancelled ride -> zero entries.
 * - Only COMPLETED riders participate in splitTrip.
 * - NO_SHOW and LATE cancel riders pay 50% of maxSharePoisha, capped at hostShare
 *   in chronological order; fees reduce host's share and never alter other riders' shares.
 */
export function computeRideSettlement(params: {
  rideStatus: string;
  hostId: string;
  tripCostPoisha: number;
  segments: TripSegmentInput[];
  bookings: SettlementBookingInput[];
}): PlannedRideSettlement {
  const { rideStatus, hostId, tripCostPoisha, segments, bookings } = params;

  if (rideStatus === "CANCELLED") {
    return { entries: [], hostNetSharePoisha: 0, totalLateFeesPoisha: 0 };
  }

  const completedRiders = bookings
    .filter((b) => b.status === "COMPLETED")
    .map((b) => ({
      userId: b.userId,
      fromSeq: b.fromSeq,
      toSeq: b.toSeq,
    }));

  const split = splitTrip(tripCostPoisha, segments, completedRiders);
  const entries: PlannedLedgerEntry[] = [];

  for (const s of split.shares) {
    if (s.amountPoisha > 0) {
      entries.push({
        userId: s.userId,
        type: "RIDE_SHARE",
        amountPoisha: -s.amountPoisha,
        note: "যাত্রীর রাইড খরচ (অংশভিত্তিক ভাগ)",
      });
    }
  }

  // Penalized riders: NO_SHOW or LATE cancel, ordered chronologically
  const penalized = bookings
    .filter(
      (b) =>
        b.status === "NO_SHOW" ||
        (b.status === "CANCELLED" && b.cancelType === "LATE")
    )
    .sort((a, b) => {
      const ta = (a.cancelledAt ?? a.createdAt).getTime();
      const tb = (b.cancelledAt ?? b.createdAt).getTime();
      return ta - tb;
    });

  let remainingHostCap = split.hostShare;
  let totalLateFees = 0;

  for (const b of penalized) {
    if (remainingHostCap <= 0) break;
    const rawFee = Math.floor(b.maxSharePoisha * LATE_CANCEL_FEE_RATIO);
    const fee = Math.min(rawFee, remainingHostCap);
    if (fee <= 0) continue;

    remainingHostCap -= fee;
    totalLateFees += fee;

    entries.push({
      userId: b.userId,
      type: "LATE_CANCEL_FEE",
      amountPoisha: -fee,
      note:
        b.status === "NO_SHOW"
          ? "অনুপস্থিতি (No-show) ৫০% ফি"
          : "বিলম্বিত বাতিল (Late cancel) ৫০% ফি",
    });
  }

  const hostNetSharePoisha = Math.max(0, split.hostShare - totalLateFees);

  // Host credit = total collected from completed riders + late fees
  const totalRiderCharges =
    split.shares.reduce((sum, s) => sum + s.amountPoisha, 0) + totalLateFees;

  if (totalRiderCharges > 0) {
    entries.push({
      userId: hostId,
      type: "RIDE_SHARE",
      amountPoisha: totalRiderCharges,
      note: "হোস্ট প্রাপ্য (যাত্রী ভাগ ও ফি)",
    });
  }

  return {
    entries,
    hostNetSharePoisha,
    totalLateFeesPoisha: totalLateFees,
  };
}
