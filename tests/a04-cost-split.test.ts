import { describe, expect, it } from "vitest";
import { quoteMaxShare, splitTrip } from "../packages/core/src";

describe("A-04: Segment Cost-Split Formula", () => {
  it("matches exact 300 BDT (4km, 6km) example -> 120, 120, 60", () => {
    const tripCost = 30000; // 300 BDT in poisha
    const segments = [
      { seq: 0, meters: 4000 },
      { seq: 1, meters: 6000 },
    ];
    const riders = [
      { userId: "full-rider", fromSeq: 0, toSeq: 2 },
      { userId: "second-seg-rider", fromSeq: 1, toSeq: 2 },
    ];

    const res = splitTrip(tripCost, segments, riders);
    expect(res.hostShare).toBe(12000);
    expect(res.shares).toEqual([
      { userId: "full-rider", amountPoisha: 12000 },
      { userId: "second-seg-rider", amountPoisha: 6000 },
    ]);
    const total = res.hostShare + res.shares.reduce((s, x) => s + x.amountPoisha, 0);
    expect(total).toBe(tripCost);
  });

  it("gives 100% to host when there are no riders or empty segments", () => {
    const segments = [
      { seq: 0, meters: 4000 },
      { seq: 1, meters: 6000 },
    ];
    const empty = splitTrip(30000, segments, []);
    expect(empty.hostShare).toBe(30000);
    expect(empty.shares).toEqual([]);
  });

  it("computes quoteMaxShare assuming only host + single rider", () => {
    const segments = [
      { seq: 0, meters: 4000 },
      { seq: 1, meters: 6000 },
    ];
    expect(quoteMaxShare(30000, segments, 0, 2)).toBe(15000);
    expect(quoteMaxShare(30000, segments, 1, 2)).toBe(9000);
  });

  it("always preserves hostShare + sum(shares) === tripCost across random inputs", () => {
    for (let trial = 0; trial < 100; trial++) {
      const tripCost = 5000 + trial * 373; // odd poisha values
      const segCount = 2 + (trial % 5);
      const segments = Array.from({ length: segCount }, (_, seq) => ({
        seq,
        meters: 500 + ((trial * 137 + seq * 293) % 4000),
      }));
      const riderCount = trial % 4;
      const riders = Array.from({ length: riderCount }, (_, idx) => {
        const fromSeq = idx % (segCount - 1);
        const toSeq = fromSeq + 1 + ((trial + idx) % (segCount - fromSeq));
        return { userId: `u-${idx}`, fromSeq, toSeq };
      });

      const res = splitTrip(tripCost, segments, riders);
      const sum = res.hostShare + res.shares.reduce((s, r) => s + r.amountPoisha, 0);
      expect(sum).toBe(tripCost);
    }
  });
});
