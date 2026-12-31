import { DHAKA_UTC_OFFSET_MINUTES } from "./constants.js";

export interface MatchRouteStopInput {
  stopId: string;
  seq: number;
  distanceMeters: number;
  lat?: number | null;
  lng?: number | null;
}

export interface MatchRideInput {
  rideId: string;
  hostId: string;
  institutionId: string;
  status: string;
  departureAt: Date;
  isWomenOnly: boolean;
  hostReliability?: number; // 0..1, defaults to 0.8
  routeStops: MatchRouteStopInput[];
  segments: Array<{ fromSeq: number; toSeq: number; seatsLeft: number }>;
}

export interface MatchPreferenceInput {
  userId: string;
  institutionId: string;
  gender: string;
  fromStopId: string;
  toStopId: string;
  originLat?: number | null;
  originLng?: number | null;
  days: number[]; // 0=Sun .. 6=Sat
  preferredTime: string; // "HH:mm" Asia/Dhaka
  flexMinutes: number;
  maxWalkM: number;
  blockedUserIds?: string[];
}

export interface MatchCandidateResult {
  rideId: string;
  fromSeq: number;
  toSeq: number;
  walkM: number;
  timeDiffMin: number;
  score: number;
  reasonBn: string;
  reasonEn: string;
}

export function haversineMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

/**
 * Estimates minutes from route origin (~24 km/h Dhaka traffic = 400 m/min).
 */
export function estimateMinutesFromDistance(distanceMeters: number): number {
  return Math.round(distanceMeters / 400);
}

export function getDhakaDayAndMinutes(utcDate: Date): {
  weekday: number;
  minutesOfDay: number;
} {
  const dhaka = new Date(utcDate.getTime() + DHAKA_UTC_OFFSET_MINUTES * 60 * 1000);
  return {
    weekday: dhaka.getUTCDay(),
    minutesOfDay: dhaka.getUTCHours() * 60 + dhaka.getUTCMinutes(),
  };
}

export function matchRidesPure(
  pref: MatchPreferenceInput,
  rides: MatchRideInput[],
  nowUtc: Date = new Date()
): MatchCandidateResult[] {
  const [prefH, prefM] = pref.preferredTime.split(":").map(Number);
  const prefMinutes = prefH * 60 + prefM;
  const blockedSet = new Set(pref.blockedUserIds ?? []);

  const candidates: MatchCandidateResult[] = [];

  for (const ride of rides) {
    // 1. Same institution, SCHEDULED, future ride
    if (ride.institutionId !== pref.institutionId) continue;
    if (ride.status !== "SCHEDULED") continue;
    if (ride.departureAt.getTime() <= nowUtc.getTime()) continue;

    // 2. Not own ride, not blocked, women-only eligibility
    if (ride.hostId === pref.userId) continue;
    if (blockedSet.has(ride.hostId)) continue;
    if (ride.isWomenOnly && pref.gender !== "FEMALE") continue;

    // 3. Matching day in Asia/Dhaka
    const dhakaDepart = getDhakaDayAndMinutes(ride.departureAt);
    if (pref.days.length > 0 && !pref.days.includes(dhakaDepart.weekday)) continue;

    // 4. Both pickup & drop on route AND fromSeq < toSeq (no reverse rides)
    const fromStop = ride.routeStops.find((s) => s.stopId === pref.fromStopId);
    const toStop = ride.routeStops.find((s) => s.stopId === pref.toStopId);
    if (!fromStop || !toStop) continue;
    if (fromStop.seq >= toStop.seq) continue;

    // 5. Pickup time within flexMinutes
    const pickupMinutes =
      (dhakaDepart.minutesOfDay + estimateMinutesFromDistance(fromStop.distanceMeters)) %
      (24 * 60);
    const rawDiff = Math.abs(pickupMinutes - prefMinutes);
    const timeDiffMin = Math.min(rawDiff, 24 * 60 - rawDiff);
    if (timeDiffMin > pref.flexMinutes) continue;

    // 6. Walking distance <= maxWalkM (0 if user selected stop directly without originLat/Lng)
    let walkM = 0;
    if (
      pref.originLat != null &&
      pref.originLng != null &&
      fromStop.lat != null &&
      fromStop.lng != null
    ) {
      walkM = haversineMeters(pref.originLat, pref.originLng, fromStop.lat, fromStop.lng);
    }
    if (walkM > pref.maxWalkM) continue;

    // 7. Every segment fromSeq <= i < toSeq has seatsLeft >= 1
    let allSegmentsHaveSeats = true;
    for (let seq = fromStop.seq; seq < toStop.seq; seq++) {
      const seg = ride.segments.find((s) => s.fromSeq === seq && s.toSeq === seq + 1);
      if (!seg || seg.seatsLeft < 1) {
        allSegmentsHaveSeats = false;
        break;
      }
    }
    if (!allSegmentsHaveSeats) continue;

    // Score: 45*(1 - walk/maxWalk) + 35*(1 - diff/flex) + 20*reliabilityOf(host)
    const walkPart =
      pref.maxWalkM <= 0 ? 45 : 45 * (1 - walkM / pref.maxWalkM);
    const flexPart =
      pref.flexMinutes <= 0 ? 35 : 35 * (1 - timeDiffMin / pref.flexMinutes);
    const reliability = Math.max(0, Math.min(1, ride.hostReliability ?? 0.8));
    const relPart = 20 * reliability;

    const score = Math.max(0, Math.min(100, Math.round(walkPart + flexPart + relPart)));

    candidates.push({
      rideId: ride.rideId,
      fromSeq: fromStop.seq,
      toSeq: toStop.seq,
      walkM,
      timeDiffMin,
      score,
      reasonBn: `${walkM} মিটার হাঁটা, ${timeDiffMin} মিনিট পার্থক্য`,
      reasonEn: `${walkM}m walk, ${timeDiffMin} min diff`,
    });
  }

  candidates.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if (a.timeDiffMin !== b.timeDiffMin) return a.timeDiffMin - b.timeDiffMin;
    return a.walkM - b.walkM;
  });

  return candidates.slice(0, 20);
}
