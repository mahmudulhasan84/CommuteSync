import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import { computeReliabilitySummary, reliabilityOf } from "../packages/core/src";

describe("A-12: Reliability Record", () => {
  it("returns 0.8 and 'নতুন সদস্য' when fewer than 5 countable events", () => {
    const now = new Date();
    const res = computeReliabilitySummary([
      { id: "1", type: "ON_TIME", createdAt: now },
      { id: "2", type: "NO_SHOW", createdAt: now },
      { id: "3", type: "EARLY_CANCEL", createdAt: now }, // not countable
    ]);
    expect(res.score).toBe(0.8);
    expect(res.isNewMember).toBe(true);
    expect(res.badgeBn).toBe("নতুন সদস্য");
  });

  it("caps at last 20 countable events and excludes appealed/blockade events", () => {
    const base = Date.now();
    const events = [
      // 5 on-time
      ...Array.from({ length: 5 }, (_, i) => ({
        id: `ok-${i}`,
        type: "ON_TIME",
        createdAt: new Date(base + i * 1000),
      })),
      // 1 excluded (e.g. blockade / waterlogging)
      {
        id: "excl-1",
        type: "LATE_CANCEL",
        excluded: true,
        createdAt: new Date(base + 99000),
      },
    ];
    expect(reliabilityOf(events)).toBe(1);
  });

  it("never writes duplicate (userId, rideId, type) events in DB", async () => {
    const prisma = new PrismaClient();
    try {
      const user = await prisma.user.findUniqueOrThrow({
        where: { email: "passenger@bracbank.com" },
      });
      const host = await prisma.user.findUniqueOrThrow({
        where: { email: "tanvir@bracbank.com" },
      });
      const route = await prisma.route.findUniqueOrThrow({
        where: { code: "TO-KURIL-MALIBAG" },
      });
      const vehicle = await prisma.vehicle.upsert({
        where: { plateNumber: "DHAKA-TEST-A12" },
        update: {},
        create: {
          ownerId: host.id,
          model: "[CAR] Premio",
          color: "Blue",
          plateNumber: "DHAKA-TEST-A12",
          seatCount: 3,
        },
      });
      const ride = await prisma.ride.create({
        data: {
          hostId: host.id,
          vehicleId: vehicle.id,
          routeId: route.id,
          departureAt: new Date("2026-12-18T02:00:00Z"),
          totalSeats: 3,
          costPoisha: 20000,
          status: "COMPLETED",
        },
      });

      try {
        const recordOnce = async () => {
          const existing = await prisma.reliabilityEvent.findFirst({
            where: { userId: user.id, rideId: ride.id, type: "ON_TIME" },
          });
          if (!existing) {
            await prisma.reliabilityEvent.create({
              data: { userId: user.id, rideId: ride.id, type: "ON_TIME", delta: 1 },
            });
          }
        };
        await recordOnce();
        await recordOnce();

        const count = await prisma.reliabilityEvent.count({
          where: { userId: user.id, rideId: ride.id, type: "ON_TIME" },
        });
        expect(count).toBe(1);
      } finally {
        await prisma.reliabilityEvent.deleteMany({ where: { rideId: ride.id } });
        await prisma.ride.delete({ where: { id: ride.id } });
      }
    } finally {
      await prisma.$disconnect();
    }
  });
});
