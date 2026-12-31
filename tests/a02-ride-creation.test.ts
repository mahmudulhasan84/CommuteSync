import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import {
  build7DayDepartureSlots,
  computeMaxTripCostPoisha,
  hasTemplateTimeConflict,
  updateSegmentSeatsTx,
  validateSeatsForVehicle,
} from "../packages/core/src";
import { generateRidesForTemplate } from "../apps/worker/src/jobs/generate-rides";

describe("A-02: Ride Creation & 7-Day Generation", () => {
  it("validates passenger seats strictly between 1 and vehicle.seatCount", () => {
    expect(validateSeatsForVehicle(0, 3)).toBe(false);
    expect(validateSeatsForVehicle(4, 3)).toBe(false);
    expect(validateSeatsForVehicle(3, 3)).toBe(true);
    expect(validateSeatsForVehicle(1, 3)).toBe(true);
  });

  it("enforces max trip cost per km by vehicle type", () => {
    const maxCar = computeMaxTripCostPoisha(9300, "CAR"); // 9.3 * 3500 = 32550 poisha
    const maxCng = computeMaxTripCostPoisha(9300, "CNG"); // 9.3 * 2500 = 23250 poisha
    expect(maxCar).toBe(32550);
    expect(maxCng).toBe(23250);
  });

  it("rejects two active templates within 60 minutes on overlapping days", () => {
    const existing = [
      { id: "t1", departureTime: "08:00", activeDays: [0, 1, 2, 3, 4], isActive: true },
    ];
    expect(hasTemplateTimeConflict("08:45", [1], existing)).toBe(true);
    expect(hasTemplateTimeConflict("07:15", [0], existing)).toBe(true);
    expect(hasTemplateTimeConflict("09:00", [0], existing)).toBe(false); // exactly 60m ok
    expect(hasTemplateTimeConflict("08:30", [5], existing)).toBe(false); // Friday not overlapping
    expect(hasTemplateTimeConflict("08:30", [0], existing, "t1")).toBe(false); // self edit ok
  });

  it("skips holidays and past today departure times in Asia/Dhaka", () => {
    // 2026-12-16 is Victory Day holiday; now = 2026-12-15 09:00 Dhaka (03:00 UTC)
    const nowUtc = new Date("2026-12-15T03:00:00.000Z");
    const slots = build7DayDepartureSlots({
      nowUtc,
      departureTime: "08:00", // already passed on 2026-12-15
      activeDays: [0, 1, 2, 3, 4],
      holidays: ["2026-12-16"],
    });

    const dates = slots.map((s) => s.dateStr);
    expect(dates).not.toContain("2026-12-15"); // past time today skipped
    expect(dates).not.toContain("2026-12-16"); // holiday skipped
    expect(dates).toContain("2026-12-17"); // Thursday included
  });

  it("generates rides idempotently with segment seatsLeft = seats and updates seats atomically", async () => {
    const prisma = new PrismaClient();
    try {
      const host = await prisma.user.findUniqueOrThrow({
        where: { email: "tanvir@bracbank.com" },
      });
      const route = await prisma.route.findUniqueOrThrow({
        where: { code: "TO-KURIL-MALIBAG" },
      });

      const vehicle = await prisma.vehicle.upsert({
        where: { plateNumber: "DHAKA-TEST-A02" },
        update: {},
        create: {
          ownerId: host.id,
          model: "[CAR] Toyota Axio",
          color: "Silver",
          plateNumber: "DHAKA-TEST-A02",
          seatCount: 3,
        },
      });

      const tpl = await prisma.rideTemplate.create({
        data: {
          hostId: host.id,
          vehicleId: vehicle.id,
          routeId: route.id,
          departureTime: "23:55",
          activeDays: [0, 1, 2, 3, 4, 5, 6],
          totalSeats: 3,
          costPoisha: 25000,
          isWomenOnly: false,
          isActive: true,
        },
      });

      try {
        const first = await generateRidesForTemplate(prisma, tpl.id);
        expect(first.created).toBeGreaterThan(0);

        const second = await generateRidesForTemplate(prisma, tpl.id);
        expect(second.created).toBe(0);
        expect(second.skipped).toBe(first.created);

        const oneRide = await prisma.ride.findFirstOrThrow({
          where: { templateId: tpl.id },
          include: { segments: true },
        });
        expect(oneRide.segments.length).toBe(9);
        expect(oneRide.segments.every((s) => s.seatsLeft === 3)).toBe(true);

        // Atomic seat decrement via shared contract
        await prisma.$transaction(async (tx) => {
          await updateSegmentSeatsTx(tx, {
            rideId: oneRide.id,
            fromSeq: 0,
            toSeq: 3,
            delta: -2,
          });
        });

        const updatedSegs = await prisma.rideSegment.findMany({
          where: { rideId: oneRide.id },
          orderBy: { fromSeq: "asc" },
        });
        expect(updatedSegs[0].seatsLeft).toBe(1);
        expect(updatedSegs[2].seatsLeft).toBe(1);
        expect(updatedSegs[3].seatsLeft).toBe(3); // segment 3->4 untouched
      } finally {
        await prisma.ride.deleteMany({ where: { templateId: tpl.id } });
        await prisma.rideTemplate.delete({ where: { id: tpl.id } });
      }
    } finally {
      await prisma.$disconnect();
    }
  });
});
