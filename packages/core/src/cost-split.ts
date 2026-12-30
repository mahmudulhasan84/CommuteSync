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
