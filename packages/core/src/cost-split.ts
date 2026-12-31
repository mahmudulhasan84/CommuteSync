/**
 * Reference proportional segment cost-split contract (Alamin — A-04).
 * Pure function: accepts integer poisha and returns integer poisha per rider
 * whose sum strictly equals totalCostPoisha (largest-remainder distribution).
 *
 * Example (300 BDT = 30000 poisha across riders with weights 2, 2, 1):
 * => [12000, 12000, 6000]  (৳120, ৳120, ৳60)
 */
export interface SegmentShareInput {
  userId: string;
  weight: number; // e.g., shared distance in meters or segment count
}

export interface SegmentShareResult {
  userId: string;
  amountPoisha: number;
}

export function splitCostByWeightPoisha(
  totalCostPoisha: number,
  participants: SegmentShareInput[]
): SegmentShareResult[] {
  const totalWeight = participants.reduce((sum, p) => sum + Math.max(0, p.weight), 0);
  if (participants.length === 0 || totalWeight <= 0 || totalCostPoisha <= 0) {
    return participants.map((p) => ({ userId: p.userId, amountPoisha: 0 }));
  }

  const raw = participants.map((p) => {
    const exact = (totalCostPoisha * Math.max(0, p.weight)) / totalWeight;
    const floor = Math.floor(exact);
    return { userId: p.userId, floor, remainder: exact - floor };
  });

  const floorSum = raw.reduce((sum, r) => sum + r.floor, 0);
  let leftover = totalCostPoisha - floorSum;

  const sortedByRemainder = [...raw].sort((a, b) => b.remainder - a.remainder);
  const bonusMap = new Map<string, number>();
  for (let i = 0; i < leftover; i++) {
    const target = sortedByRemainder[i % sortedByRemainder.length];
    bonusMap.set(target.userId, (bonusMap.get(target.userId) ?? 0) + 1);
  }

  return raw.map((r) => ({
    userId: r.userId,
    amountPoisha: r.floor + (bonusMap.get(r.userId) ?? 0),
  }));
}

export interface TripSegmentInput {
  seq: number;
  meters: number;
}

export interface TripRiderInput {
  userId: string;
  fromSeq: number;
  toSeq: number;
}

export interface TripSplitResult {
  hostShare: number;
  shares: Array<{ userId: string; amountPoisha: number }>;
}

/**
 * A-04 exact segment-based cost split in integer poisha.
 * - Segment cost = floor(tripCost * meters / totalMeters), remainder on last segment.
 * - Riders covering segment + Host split equally; rider share floored, remainder to Host.
 * - Invariant: hostShare + sum(shares) === tripCost.
 */
export function splitTrip(
  tripCost: number,
  segments: TripSegmentInput[],
  riders: TripRiderInput[]
): TripSplitResult {
  const cost = Math.max(0, Math.round(tripCost));
  const riderTotals = new Map<string, number>();
  for (const r of riders) {
    if (!riderTotals.has(r.userId)) riderTotals.set(r.userId, 0);
  }

  if (cost === 0 || segments.length === 0) {
    return {
      hostShare: cost,
      shares: riders.map((r) => ({ userId: r.userId, amountPoisha: 0 })),
    };
  }

  if (riders.length === 0) {
    return { hostShare: cost, shares: [] };
  }

  const ordered = [...segments].sort((a, b) => a.seq - b.seq);
  const totalMeters = ordered.reduce((sum, s) => sum + Math.max(0, s.meters), 0);

  if (totalMeters <= 0) {
    return {
      hostShare: cost,
      shares: riders.map((r) => ({ userId: r.userId, amountPoisha: 0 })),
    };
  }

  const segCosts = ordered.map((s) => Math.floor((cost * Math.max(0, s.meters)) / totalMeters));
  const allocated = segCosts.reduce((sum, c) => sum + c, 0);
  segCosts[segCosts.length - 1] += cost - allocated;

  let hostShare = 0;

  for (let i = 0; i < ordered.length; i++) {
    const seg = ordered[i];
    const segCost = segCosts[i];
    const activeRiders = riders.filter((r) => r.fromSeq <= seg.seq && seg.seq < r.toSeq);

    if (activeRiders.length === 0) {
      hostShare += segCost;
      continue;
    }

    const headCount = activeRiders.length + 1; // riders + Host
    const perRider = Math.floor(segCost / headCount);
    const segRiderTotal = perRider * activeRiders.length;
    hostShare += segCost - segRiderTotal;

    for (const r of activeRiders) {
      riderTotals.set(r.userId, (riderTotals.get(r.userId) ?? 0) + perRider);
    }
  }

  return {
    hostShare,
    shares: riders.map((r) => ({
      userId: r.userId,
      amountPoisha: riderTotals.get(r.userId) ?? 0,
    })),
  };
}

/**
 * Shared contract (A-04): Max share a rider could pay (assuming only Host + this rider).
 */
export function quoteMaxShare(
  tripCost: number,
  segments: TripSegmentInput[],
  fromSeq: number,
  toSeq: number
): number {
  const result = splitTrip(tripCost, segments, [{ userId: "__quote__", fromSeq, toSeq }]);
  return result.shares[0]?.amountPoisha ?? 0;
}
