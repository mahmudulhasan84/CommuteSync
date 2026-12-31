import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import { settleRideInDb } from "../apps/worker/src/jobs/settle-ride";
import { generateMonthlyStatementsInDb } from "../apps/worker/src/jobs/monthly-statement";
import { hasOverdue } from "../apps/web/src/features/alamin/server/overdue";

describe("A-07: Overdue Check & Booking Lock E2E", () => {
  it("blocks when statement is overdue and unlocks immediately when paid", async () => {
    const prisma = new PrismaClient();
    const testMonth = "2026-10";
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
        where: { plateNumber: "DHAKA-TEST-A07" },
        update: {},
        create: {
          ownerId: host.id,
          model: "[CAR] Corolla",
          color: "Black",
          plateNumber: "DHAKA-TEST-A07",
          seatCount: 3,
        },
      });

      const ride = await prisma.ride.create({
        data: {
          hostId: host.id,
          vehicleId: vehicle.id,
          routeId: route.id,
          departureAt: new Date("2026-10-15T02:00:00Z"),
          totalSeats: 3,
          costPoisha: 20000,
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
            maxSharePoisha: 10000,
          },
        });

        await settleRideInDb(prisma, ride.id);

        // Issue statement backdated so dueAt < now
        const issuedAt = new Date("2026-11-01T00:00:00Z");
        await generateMonthlyStatementsInDb(prisma, testMonth, issuedAt);

        expect(await hasOverdue(passenger.id, new Date("2026-11-15T00:00:00Z"))).toBe(true);

        // Passenger clicks "দিয়েছি" (marks paidAt)
        const entityId = `${testMonth}:${passenger.id}:${host.id}`;
        const log = await prisma.auditLog.findFirstOrThrow({
          where: { entityType: "SETTLEMENT", entityId },
        });
        const meta = log.metaJson as Record<string, unknown>;
        await prisma.auditLog.update({
          where: { id: log.id },
          data: { metaJson: { ...meta, paidAt: new Date().toISOString() } },
        });
        await prisma.monthlyStatement.updateMany({
          where: { userId: passenger.id, month: testMonth },
          data: { status: "PAID", paidAt: new Date() },
        });

        expect(await hasOverdue(passenger.id, new Date("2026-11-15T00:00:00Z"))).toBe(false);
      } finally {
        await prisma.monthlyStatement.deleteMany({ where: { month: testMonth } });
        await prisma.auditLog.deleteMany({
          where: { entityType: "SETTLEMENT", entityId: { startsWith: `${testMonth}:` } },
        });
        await prisma.ride.delete({ where: { id: ride.id } });
      }
    } finally {
      await prisma.$disconnect();
    }
  });
});
