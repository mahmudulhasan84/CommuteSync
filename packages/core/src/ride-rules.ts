import {
  DHAKA_UTC_OFFSET_MINUTES,
  MAX_RATE_POISHA_PER_KM,
  type VehicleCategory,
} from "./constants.js";
import type { SegmentSeatDeltaParams } from "./contracts.js";

export function inferVehicleCategory(model: string): VehicleCategory {
  const upper = model.toUpperCase();
  if (upper.includes("MICROBUS") || upper.includes("HIACE") || upper.includes("NOAH")) {
    return "MICROBUS";
  }
  if (upper.includes("CNG")) {
    return "CNG";
  }
  return "CAR";
}

export function computeMaxTripCostPoisha(
  totalMeters: number,
  vehicleCategory: VehicleCategory,
  overrides?: Partial<Record<VehicleCategory, number>>
): number {
  const rate = overrides?.[vehicleCategory] ?? MAX_RATE_POISHA_PER_KM[vehicleCategory];
  const km = Math.max(1, totalMeters / 1000);
  return Math.round(km * rate);
}

export function validateSeatsForVehicle(seats: number, vehicleSeatCount: number): boolean {
  return Number.isInteger(seats) && seats >= 1 && seats <= vehicleSeatCount;
}

export function parseDhakaHHmm(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isInteger(h) || !Number.isInteger(m) || h < 0 || h > 23 || m < 0 || m > 59) {
    throw new Error(`Invalid HH:mm time: ${hhmm}`);
  }
  return h * 60 + m;
}

export function hasTemplateTimeConflict(
  candidateTime: string,
  candidateDays: number[],
  existingTemplates: Array<{ id?: string; departureTime: string; activeDays: number[]; isActive: boolean }>,
  excludeTemplateId?: string
): boolean {
  const candidateMin = parseDhakaHHmm(candidateTime);
  for (const tpl of existingTemplates) {
    if (!tpl.isActive) continue;
    if (excludeTemplateId && tpl.id === excludeTemplateId) continue;
    const sharesDay = candidateDays.some((d) => tpl.activeDays.includes(d));
    if (!sharesDay) continue;
    const existingMin = parseDhakaHHmm(tpl.departureTime);
    if (Math.abs(candidateMin - existingMin) < 60) {
      return true;
    }
  }
  return false;
}

export interface DhakaDateSlot {
  dateStr: string; // YYYY-MM-DD in Asia/Dhaka
  weekday: number; // 0=Sun .. 6=Sat
  departureAtUtc: Date;
}

/**
 * Computes upcoming 7-day departure slots in Asia/Dhaka (UTC+6),
 * skipping holidays and today's slot if departureTime has already passed.
 */
export function build7DayDepartureSlots(params: {
  nowUtc: Date;
  departureTime: string;
  activeDays: number[];
  holidays?: string[];
}): DhakaDateSlot[] {
  const { nowUtc, departureTime, activeDays, holidays = [] } = params;
  const holidaySet = new Set(holidays);
  const offsetMs = DHAKA_UTC_OFFSET_MINUTES * 60 * 1000;
  const dhakaNow = new Date(nowUtc.getTime() + offsetMs);

  const [hh, mm] = departureTime.split(":").map(Number);
  const slots: DhakaDateSlot[] = [];

  for (let dayOffset = 0; dayOffset < 7; dayOffset++) {
    const d = new Date(
      Date.UTC(
        dhakaNow.getUTCFullYear(),
        dhakaNow.getUTCMonth(),
        dhakaNow.getUTCDate() + dayOffset,
        0,
        0,
        0,
        0
      )
    );
    const weekday = d.getUTCDay();
    if (!activeDays.includes(weekday)) continue;

    const yyyy = d.getUTCFullYear();
    const mStr = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dStr = String(d.getUTCDate()).padStart(2, "0");
    const dateStr = `${yyyy}-${mStr}-${dStr}`;
    if (holidaySet.has(dateStr)) continue;

    const departureDhakaMs = Date.UTC(yyyy, d.getUTCMonth(), d.getUTCDate(), hh, mm, 0, 0);
    const departureAtUtc = new Date(departureDhakaMs - offsetMs);

    if (departureAtUtc.getTime() <= nowUtc.getTime()) {
      continue; // Today's departure time already passed
    }

    slots.push({ dateStr, weekday, departureAtUtc });
  }

  return slots;
}

interface SegmentTxClient {
  rideSegment: {
    findMany: (args: {
      where: { rideId: string; fromSeq: { gte: number }; toSeq: { lte: number } };
    }) => Promise<Array<{ id: string; seatsLeft: number }>>;
    update: (args: {
      where: { id: string };
      data: { seatsLeft: number };
    }) => Promise<unknown>;
  };
}

/**
 * Shared contract (A-02): Atomic RideSegment seat update inside a Prisma transaction.
 */
export async function updateSegmentSeatsTx(
  tx: unknown,
  params: SegmentSeatDeltaParams
): Promise<{ ok: boolean }> {
  const client = tx as SegmentTxClient;
  const segments = await client.rideSegment.findMany({
    where: {
      rideId: params.rideId,
      fromSeq: { gte: params.fromSeq },
      toSeq: { lte: params.toSeq },
    },
  });

  if (segments.length === 0) {
    throw new Error("NO_SEGMENTS_FOUND");
  }

  for (const seg of segments) {
    const nextSeats = seg.seatsLeft + params.delta;
    if (nextSeats < 0) {
      throw new Error("INSUFFICIENT_SEGMENT_SEATS");
    }
    await client.rideSegment.update({
      where: { id: seg.id },
      data: { seatsLeft: nextSeats },
    });
  }

  return { ok: true };
}
