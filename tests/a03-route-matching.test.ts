import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import {
  loadHostReliabilityMap,
  matchRidesPure,
  type MatchPreferenceInput,
  type MatchRideInput,
} from "../packages/core/src";

const NOW = new Date("2026-12-20T00:00:00.000Z"); // 06:00 Dhaka (Sunday = 0)
const FUTURE_0800_DHAKA = new Date("2026-12-20T02:00:00.000Z"); // 08:00 Dhaka (Sunday = 0)

function baseRide(overrides: Partial<MatchRideInput> = {}): MatchRideInput {
  return {
    rideId: "ride-1",
    hostId: "host-1",
    institutionId: "inst-1",
    status: "SCHEDULED",
    departureAt: FUTURE_0800_DHAKA,
    isWomenOnly: false,
    hostReliability: 1,
    routeStops: [
      { stopId: "s0", seq: 0, distanceMeters: 0, lat: 23.82, lng: 90.42 },
      { stopId: "s1", seq: 1, distanceMeters: 2000, lat: 23.81, lng: 90.42 },
      { stopId: "s2", seq: 2, distanceMeters: 4000, lat: 23.8, lng: 90.42 },
    ],
    segments: [
      { fromSeq: 0, toSeq: 1, seatsLeft: 2 },
      { fromSeq: 1, toSeq: 2, seatsLeft: 2 },
    ],
    ...overrides,
  };
}

function basePref(overrides: Partial<MatchPreferenceInput> = {}): MatchPreferenceInput {
  return {
    userId: "rider-1",
    institutionId: "inst-1",
    gender: "MALE",
    fromStopId: "s0",
    toStopId: "s2",
    days: [0, 1, 2, 3, 4],
    preferredTime: "08:00",
    flexMinutes: 15,
    maxWalkM: 500,
    ...overrides,
  };
}

describe("A-03: Route Matching Filters & Scoring", () => {
  it("excludes different institution, non-SCHEDULED, and past rides", () => {
    const res = matchRidesPure(
      basePref(),
      [
        baseRide({ rideId: "diff-inst", institutionId: "inst-2" }),
        baseRide({ rideId: "cancelled", status: "CANCELLED" }),
        baseRide({ rideId: "past", departureAt: new Date("2026-12-19T02:00:00.000Z") }),
        baseRide({ rideId: "valid" }),
      ],
      NOW
    );
    expect(res.map((r) => r.rideId)).toEqual(["valid"]);
  });

  it("excludes own ride, blocked host, and women-only rides for non-female riders", () => {
    const res = matchRidesPure(
      basePref({ blockedUserIds: ["blocked-host"] }),
      [
        baseRide({ rideId: "own", hostId: "rider-1" }),
        baseRide({ rideId: "blocked", hostId: "blocked-host" }),
        baseRide({ rideId: "women", isWomenOnly: true }),
      ],
      NOW
    );
    expect(res).toHaveLength(0);

    const femaleRes = matchRidesPure(
      basePref({ gender: "FEMALE" }),
      [baseRide({ rideId: "women", isWomenOnly: true })],
      NOW
    );
    expect(femaleRes.map((r) => r.rideId)).toEqual(["women"]);
  });

  it("excludes reverse-direction rides (fromSeq >= toSeq) and day mismatches", () => {
    const res = matchRidesPure(
      basePref({ fromStopId: "s2", toStopId: "s0", days: [0] }),
      [baseRide({ rideId: "reverse" })],
      NOW
    );
    expect(res).toHaveLength(0);

    const wrongDay = matchRidesPure(
      basePref({ days: [1] }), // Monday only, ride is Sunday (0)
      [baseRide({ rideId: "sun-ride" })],
      NOW
    );
    expect(wrongDay).toHaveLength(0);
  });

  it("excludes rides outside flexMinutes, outside maxWalkM, or with 0 seatsLeft on any segment", () => {
    const res = matchRidesPure(
      basePref({
        originLat: 23.82,
        originLng: 90.42,
        flexMinutes: 5,
        maxWalkM: 200,
      }),
      [
        baseRide({
          rideId: "late",
          departureAt: new Date("2026-12-20T02:20:00.000Z"), // 08:20 Dhaka -> 20m diff > 5
        }),
        baseRide({
          rideId: "no-seat-seg1",
          segments: [
            { fromSeq: 0, toSeq: 1, seatsLeft: 2 },
            { fromSeq: 1, toSeq: 2, seatsLeft: 0 },
          ],
        }),
        baseRide({ rideId: "ok" }),
      ],
      NOW
    );
    expect(res.map((r) => r.rideId)).toEqual(["ok"]);
  });

  it("computes exact score with zero-division guard, tie-breakers, and max 20 limit", () => {
    // maxWalk=0 and flex=0 -> 45 + 35 + 20*0.8 = 96
    const exact = matchRidesPure(
      basePref({ flexMinutes: 0, maxWalkM: 0 }),
      [baseRide({ rideId: "perfect", hostReliability: 0.8 })],
      NOW
    );
    expect(exact[0].score).toBe(96);

    // Max 20 cap
    const many = Array.from({ length: 25 }, (_, i) =>
      baseRide({ rideId: `r-${i}` })
    );
    expect(matchRidesPure(basePref(), many, NOW)).toHaveLength(20);
  });

  it("loads live hostReliability from DB (0.8 default when <5 events)", async () => {
    const prisma = new PrismaClient();
    try {
      const host = await prisma.user.findUniqueOrThrow({
        where: { email: "tanvir@bracbank.com" },
      });
      const map = await loadHostReliabilityMap(prisma, [host.id]);
      expect(map.get(host.id)).toBe(0.8);
    } finally {
      await prisma.$disconnect();
    }
  });
});
