import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import {
  DEFAULT_JOB_OPTIONS,
  getWorkerConnectionString,
} from "../apps/worker/src/boss";
import { isAuthorizedWakeRequest } from "../apps/worker/src/index";

describe("A-01: Worker, pg-boss & Pilot Stops", () => {
  it("uses DIRECT_URL for pg-boss connection", () => {
    const prevDirect = process.env.DIRECT_URL;
    const prevDb = process.env.DATABASE_URL;
    process.env.DIRECT_URL = "postgresql://user:pass@direct-host:5432/db";
    process.env.DATABASE_URL = "postgresql://user:pass@pooler-host:5432/db";

    expect(getWorkerConnectionString()).toBe(
      "postgresql://user:pass@direct-host:5432/db"
    );

    if (prevDirect === undefined) delete process.env.DIRECT_URL;
    else process.env.DIRECT_URL = prevDirect;
    if (prevDb === undefined) delete process.env.DATABASE_URL;
    else process.env.DATABASE_URL = prevDb;
  });

  it("configures 3 retries with backoff on pg-boss jobs", () => {
    expect(DEFAULT_JOB_OPTIONS.retryLimit).toBe(3);
    expect(DEFAULT_JOB_OPTIONS.retryBackoff).toBe(true);
  });

  it("rejects /wake requests with missing or invalid secret (401 guard)", () => {
    expect(isAuthorizedWakeRequest(undefined, "secret-123")).toBe(false);
    expect(isAuthorizedWakeRequest("wrong-secret", "secret-123")).toBe(false);
    expect(isAuthorizedWakeRequest("secret-123", "")).toBe(false);
    expect(isAuthorizedWakeRequest("secret-123", "secret-123")).toBe(true);
  });

  it("seeded pilot routes TO-KURIL-MALIBAG and FROM-MALIBAG-KURIL separately with needsCheck", async () => {
    const prisma = new PrismaClient();
    try {
      const toRoute = await prisma.route.findUnique({
        where: { code: "TO-KURIL-MALIBAG" },
        include: { stops: { orderBy: { seq: "asc" }, include: { stop: true } } },
      });
      const fromRoute = await prisma.route.findUnique({
        where: { code: "FROM-MALIBAG-KURIL" },
        include: { stops: { orderBy: { seq: "asc" }, include: { stop: true } } },
      });

      expect(toRoute).not.toBeNull();
      expect(fromRoute).not.toBeNull();
      expect(toRoute!.stops.length).toBe(10);
      expect(fromRoute!.stops.length).toBe(10);

      expect(toRoute!.stops[0].stop.code).toBe("kuril");
      expect(toRoute!.stops[9].stop.code).toBe("malibag");
      expect(fromRoute!.stops[0].stop.code).toBe("malibag");
      expect(fromRoute!.stops[9].stop.code).toBe("kuril");

      const needsCheckStops = toRoute!.stops.filter((s) =>
        s.stop.landmarkEn?.includes("[needsCheck]")
      );
      expect(needsCheckStops.length).toBe(10);
    } finally {
      await prisma.$disconnect();
    }
  });
});
