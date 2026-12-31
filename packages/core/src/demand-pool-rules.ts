import { parseDhakaHHmm } from "./ride-rules.js";

export interface DemandPoolCandidate {
  userId: string;
  fromStopId: string;
  toStopId: string;
  dateStr: string; // YYYY-MM-DD
  timeHHmm: string; // HH:mm
  womenOnly: boolean;
  blockedUserIds: string[];
}

export interface ExistingDemandPool {
  id: string;
  fromStopId: string;
  toStopId: string;
  dateStr: string;
  timeHHmm: string;
  womenOnly: boolean;
  status: string;
  memberUserIds: string[];
}

export function canJoinDemandPool(
  candidate: DemandPoolCandidate,
  pool: ExistingDemandPool
): boolean {
  if (pool.status === "CLOSED" || pool.status === "ACTIVE") return false;
  if (pool.memberUserIds.length >= 3) return false;
  if (pool.fromStopId !== candidate.fromStopId) return false;
  if (pool.toStopId !== candidate.toStopId) return false;
  if (pool.dateStr !== candidate.dateStr) return false;
  if (pool.womenOnly !== candidate.womenOnly) return false;

  const candMin = parseDhakaHHmm(candidate.timeHHmm);
  const poolMin = parseDhakaHHmm(pool.timeHHmm);
  if (Math.abs(candMin - poolMin) > 15) return false;

  const blockedSet = new Set(candidate.blockedUserIds);
  if (pool.memberUserIds.some((id) => blockedSet.has(id))) return false;

  return true;
}

export function computePoolStatus(
  memberCount: number,
  allAccepted: boolean
): "COLLECTING" | "PROPOSED" | "ACTIVE" {
  if (memberCount < 2) return "COLLECTING";
  return allAccepted ? "ACTIVE" : "PROPOSED";
}

export function splitCngFareEqual(
  totalFarePoisha: number,
  memberCount: number
): { perRiderPoisha: number; payerPoisha: number } {
  if (memberCount <= 1 || totalFarePoisha <= 0) {
    return { perRiderPoisha: 0, payerPoisha: Math.max(0, totalFarePoisha) };
  }
  const perRiderPoisha = Math.floor(totalFarePoisha / memberCount);
  const payerPoisha = totalFarePoisha - perRiderPoisha * (memberCount - 1);
  return { perRiderPoisha, payerPoisha };
}

export function maskPoolContacts<T extends { userId: string; name: string; phone: string | null }>(
  poolStatus: string,
  members: T[]
): Array<{ userId: string; name: string | null; phone: string | null }> {
  const revealed = poolStatus === "ACTIVE";
  return members.map((m) => ({
    userId: m.userId,
    name: revealed ? m.name : null,
    phone: revealed ? m.phone : null,
  }));
}
