import { describe, expect, it } from "vitest";
import {
  getTransitFallbackSuggestion,
  pickNextWaitlistCandidate,
} from "../packages/core/src";

describe("A-10: Waitlist & Alternatives", () => {
  it("notifies the first FIFO waiting rider whose full [fromSeq, toSeq) path has seats", () => {
    const t0 = new Date("2026-12-20T01:00:00Z");
    const segments = [
      { fromSeq: 0, toSeq: 1, seatsLeft: 0 }, // seg 0 full
      { fromSeq: 1, toSeq: 2, seatsLeft: 1 }, // seg 1 open
    ];
    const entries = [
      { id: "w1", userId: "u1", fromSeq: 0, toSeq: 2, status: "WAITING", createdAt: t0 },
      { id: "w2", userId: "u2", fromSeq: 1, toSeq: 2, status: "WAITING", createdAt: new Date(t0.getTime() + 1000) },
    ];

    const res = pickNextWaitlistCandidate(entries, segments, new Date(t0.getTime() + 5000));
    expect(res.nextCandidate?.userId).toBe("u2"); // u1 needs seg 0 which is full!
  });

  it("expires NOTIFIED candidate after 15 minutes and moves to next waiting rider", () => {
    const t0 = new Date("2026-12-20T01:00:00Z");
    const after16Min = new Date(t0.getTime() + 16 * 60 * 1000);
    const segments = [{ fromSeq: 0, toSeq: 1, seatsLeft: 1 }];
    const entries = [
      { id: "w1", userId: "u1", fromSeq: 0, toSeq: 1, status: "NOTIFIED", createdAt: t0, notifiedAt: t0 },
      { id: "w2", userId: "u2", fromSeq: 0, toSeq: 1, status: "WAITING", createdAt: new Date(t0.getTime() + 1000) },
    ];

    const res = pickNextWaitlistCandidate(entries, segments, after16Min);
    expect(res.expiredNotifiedIds).toEqual(["w1"]);
    expect(res.nextCandidate?.userId).toBe("u2");
  });

  it("provides non-guaranteed bus/metro fallback suggestion", () => {
    const fb = getTransitFallbackSuggestion();
    expect(fb.guaranteed).toBe(false);
    expect(fb.messageBn).toContain("বাস বা মেট্রোরেল");
  });
});
