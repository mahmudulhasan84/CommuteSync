import { describe, expect, it } from "vitest";
import {
  computeMonthlyStatementsPure,
  computeStatementDueAt,
  isAuthorizedCronRequest,
} from "../packages/core/src";

describe("A-06: Monthly Statement & Settlements", () => {
  it("computes payer-host settlements whose sum equals ledger rider charges and skips 0 amounts", () => {
    const { settlements, statements } = computeMonthlyStatementsPure("2026-11", [
      { userId: "p1", hostId: "h1", amountPoisha: -12000, type: "RIDE_SHARE" },
      { userId: "p1", hostId: "h1", amountPoisha: -6000, type: "LATE_CANCEL_FEE" },
      { userId: "p2", hostId: "h1", amountPoisha: 0, type: "RIDE_SHARE" }, // 0 -> skipped
      { userId: "h1", hostId: "h1", amountPoisha: 18000, type: "RIDE_SHARE" }, // host credit row
    ]);

    expect(settlements).toEqual([
      { month: "2026-11", payerId: "p1", hostId: "h1", amountPoisha: 18000 },
    ]);
    const settlementSum = settlements.reduce((s, x) => s + x.amountPoisha, 0);
    expect(settlementSum).toBe(18000);
    expect(statements.find((s) => s.userId === "p1")?.totalPayablePoisha).toBe(18000);
    expect(statements.find((s) => s.userId === "h1")?.totalReceivablePoisha).toBe(18000);
  });

  it("sets dueAt to issuedAt + 7 days", () => {
    const issued = new Date("2026-12-01T00:15:00Z");
    const due = computeStatementDueAt(issued);
    expect(due.toISOString()).toBe("2026-12-08T00:15:00.000Z");
  });

  it("rejects cron requests without valid CRON_SECRET (401 guard)", () => {
    expect(isAuthorizedCronRequest(null, "cron-secret")).toBe(false);
    expect(isAuthorizedCronRequest("wrong", "cron-secret")).toBe(false);
    expect(isAuthorizedCronRequest("cron-secret", undefined)).toBe(false);
    expect(isAuthorizedCronRequest("cron-secret", "cron-secret")).toBe(true);
  });
});
