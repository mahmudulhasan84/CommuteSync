import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import { computeRideSettlement } from "../packages/core/src";
import { settleRideInDb } from "../apps/worker/src/jobs/settle-ride";

describe("A-05: Trip End & Immutable Ledger", () => {
  it("produces zero entries when host cancels ride", () => {
    const res = computeRideSettlement({
      rideStatus: "CANCELLED",
      hostId: "host-1",
      tripCostPoisha: 30000,
      segments: [{ seq: 0, meters: 4000 }, { seq: 1, meters: 6000 }],
      bookings: [
        {
          userId: "r1",
          fromSeq: 0,
          toSeq: 2,
          status: "CANCELLED",
          maxSharePoisha: 15000,
          cancelType: "LATE",
          createdAt: new Date(),
        },
      ],
    });
    expect(res.entries).toEqual([]);
  });

  it("applies 50% late/no-show fee capped at hostShare without altering other riders' shares", () => {
    const res = computeRideSettlement({
      rideStatus: "COMPLETED",
      hostId: "host-1",
      tripCostPoisha: 30000,
      segments: [
        { seq: 0, meters: 4000 },
        { seq: 1, meters: 6000 },
      ],
      bookings: [
        {
          userId: "r-completed",
          fromSeq: 0,
          toSeq: 2,
          status: "COMPLETED",
          maxSharePoisha: 15000,
          createdAt: new Date("2026-12-20T01:00:00Z"),
        },
        {
          userId: "r-noshow-1",
          fromSeq: 0,
          toSeq: 2,
          status: "NO_SHOW",
          maxSharePoisha: 20000, // 50% = 10000
          createdAt: new Date("2026-12-20T01:01:00Z"),
        },
        {
          userId: "r-late-2",
          fromSeq: 0,
          toSeq: 2,
          status: "CANCELLED",
          cancelType: "LATE",
          maxSharePoisha: 20000, // 50% = 10000, but hostShare is 15000 -> capped at 5000!
          cancelledAt: new Date("2026-12-20T01:02:00Z"),
          createdAt: new Date("2026-12-20T01:00:00Z"),
        },
      ],
    });

    // Completed rider still pays 15000 (unchanged!)
    const completedShare = res.entries.find(
      (e) => e.userId === "r-completed" && e.type === "RIDE_SHARE"
    );
    expect(completedShare?.amountPoisha).toBe(-15000);

    // Late fees total capped at hostShare (15000): first gets 10000, second gets 5000
    const fee1 = res.entries.find((e) => e.userId === "r-noshow-1");
    const fee2 = res.entries.find((e) => e.userId === "r-late-2");
    expect(fee1?.amountPoisha).toBe(-10000);
    expect(fee2?.amountPoisha).toBe(-5000);
    expect(res.totalLateFeesPoisha).toBe(15000);
    expect(res.hostNetSharePoisha).toBe(0);
  });

  it("is idempotent in DB when ride.settle runs twice", async () => {
    const prisma = new PrismaClient();
    try {
      const host = await prisma.user.findUniqueOrThrow({
        where: { email: "tanvir@bracbank.com" },
      });
      const passenger = await prisma.user.findUniqueOrThrow({
        where: { email: "passenger@bracbank.com" },
      });
      const route = await prisma.route.findUniqueOrThrow({
        where: { code: "TO-KURIL-MALIBAG" },
      });
      const vehicle = await prisma.vehicle.upsert({
        where: { plateNumber: "DHAKA-TEST-A05" },
        update: {},
        create: {
          ownerId: host.id,
          model: "[CAR] Premio",
          color: "White",
          plateNumber: "DHAKA-TEST-A05",
          seatCount: 3,
        },
      });

      const ride = await prisma.ride.create({
        data: {
          hostId: host.id,
          vehicleId: vehicle.id,
          routeId: route.id,
          departureAt: new Date("2026-12-19T02:00:00Z"),
          totalSeats: 3,
          costPoisha: 30000,
          status: "COMPLETED",
        },
      });

      try {
        await prisma.booking.create({
          data: {
            rideId: ride.id,
            passengerId: passenger.id,
            fromSeq: 0,
            toSeq: 9,
            status: "COMPLETED",
            maxSharePoisha: 15000,
          },
        });

        await settleRideInDb(prisma, ride.id);
        await settleRideInDb(prisma, ride.id);

        const entries = await prisma.ledgerEntry.findMany({
          where: { rideId: ride.id },
        });
        expect(entries.length).toBe(2); // 1 passenger + 1 host credit, NO duplicates!
      } finally {
        await prisma.ride.delete({ where: { id: ride.id } });
      }
    } finally {
      await prisma.$disconnect();
    }
  });
});
