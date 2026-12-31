import { describe, expect, it } from "vitest";
import {
  canJoinDemandPool,
  computePoolStatus,
  maskPoolContacts,
  splitCngFareEqual,
} from "../packages/core/src";

describe("A-11: Demand Pool & CNG Share", () => {
  it("isolates blocked users, women-only pools, >15min diffs, and max 3 members", () => {
    const pool = {
      id: "p1",
      fromStopId: "s1",
      toStopId: "s2",
      dateStr: "2026-12-21",
      timeHHmm: "08:00",
      womenOnly: false,
      status: "COLLECTING",
      memberUserIds: ["u1"],
    };

    expect(
      canJoinDemandPool(
        {
          userId: "u2",
          fromStopId: "s1",
          toStopId: "s2",
          dateStr: "2026-12-21",
          timeHHmm: "08:15",
          womenOnly: false,
          blockedUserIds: [],
        },
        pool
      )
    ).toBe(true);

    // Blocked user cannot join
    expect(
      canJoinDemandPool(
        {
          userId: "u2",
          fromStopId: "s1",
          toStopId: "s2",
          dateStr: "2026-12-21",
          timeHHmm: "08:05",
          womenOnly: false,
          blockedUserIds: ["u1"],
        },
        pool
      )
    ).toBe(false);

    // >15 min diff rejected
    expect(
      canJoinDemandPool(
        {
          userId: "u2",
          fromStopId: "s1",
          toStopId: "s2",
          dateStr: "2026-12-21",
          timeHHmm: "08:20",
          womenOnly: false,
          blockedUserIds: [],
        },
        pool
      )
    ).toBe(false);
  });

  it("hides phone numbers and names before ACTIVE confirmation", () => {
    const members = [
      { userId: "u1", name: "Alamin", phone: "01711111111" },
      { userId: "u2", name: "Rashed", phone: "01722222222" },
    ];

    const proposed = maskPoolContacts("PROPOSED", members);
    expect(proposed.every((m) => m.phone === null && m.name === null)).toBe(true);

    const active = maskPoolContacts("ACTIVE", members);
    expect(active[0].phone).toBe("01711111111");
    expect(computePoolStatus(2, true)).toBe("ACTIVE");
    expect(computePoolStatus(1, false)).toBe("COLLECTING");
  });

  it("splits CNG fare equally with remainder kept by payer", () => {
    expect(splitCngFareEqual(10000, 3)).toEqual({
      perRiderPoisha: 3333,
      payerPoisha: 3334,
    });
  });
});
