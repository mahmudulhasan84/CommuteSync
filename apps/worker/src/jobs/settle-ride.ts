import type { PrismaClient } from "@prisma/client";
import { computeRideSettlement } from "@commutesync/core";

export async function settleRideInDb(
  prisma: PrismaClient,
  rideId: string
): Promise<{ createdOrKept: number; skipped: boolean }> {
  const ride = await prisma.ride.findUnique({
    where: { id: rideId },
    include: {
      route: { include: { stops: { orderBy: { seq: "asc" } } } },
      bookings: true,
    },
  });

  if (!ride || ride.status === "CANCELLED") {
    return { createdOrKept: 0, skipped: true };
  }

  const segments = [];
  for (let i = 0; i < ride.route.stops.length - 1; i++) {
    const meters = Math.max(
      100,
      ride.route.stops[i + 1].distanceMeters - ride.route.stops[i].distanceMeters
    );
    segments.push({ seq: i, meters });
  }

  const plan = computeRideSettlement({
    rideStatus: ride.status,
    hostId: ride.hostId,
    tripCostPoisha: ride.costPoisha,
    segments,
    bookings: ride.bookings.map((b) => ({
      userId: b.passengerId,
      fromSeq: b.fromSeq,
      toSeq: b.toSeq,
      status: b.status,
      maxSharePoisha: b.maxSharePoisha,
      cancelType: b.cancelType,
      cancelledAt: b.cancelledAt,
      createdAt: b.createdAt,
    })),
  });

  // Idempotent upsert: unique(rideId, userId, type) ensures running twice creates no duplicates
  await prisma.$transaction(async (tx) => {
    for (const entry of plan.entries) {
      await tx.ledgerEntry.upsert({
        where: {
          rideId_userId_type: {
            rideId: ride.id,
            userId: entry.userId,
            type: entry.type,
          },
        },
        update: {},
        create: {
          rideId: ride.id,
          userId: entry.userId,
          type: entry.type,
          amountPoisha: entry.amountPoisha,
          note: entry.note,
        },
      });
    }

    if (!ride.settledAt) {
      await tx.ride.update({
        where: { id: ride.id },
        data: { settledAt: new Date() },
      });
    }
  });

  return { createdOrKept: plan.entries.length, skipped: false };
}

/**
 * Reminds hosts if a ride has not been completed 12 hours after departureAt (no auto-charge).
 */
export async function remindUncompletedRides(
  prisma: PrismaClient,
  now: Date = new Date()
): Promise<number> {
  const twelveHoursAgo = new Date(now.getTime() - 12 * 60 * 60 * 1000);
  const overdueRides = await prisma.ride.findMany({
    where: {
      status: "SCHEDULED",
      departureAt: { lte: twelveHoursAgo },
    },
    select: { id: true, hostId: true },
  });

  for (const r of overdueRides) {
    await prisma.notification.create({
      data: {
        userId: r.hostId,
        type: "STATEMENT_READY",
        title: "রাইড শেষ করার রিমাইন্ডার",
        body: "১২ ঘণ্টা পেরিয়ে গেছে — অনুগ্রহ করে রাইডটি শেষ করে যাত্রী উপস্থিতি নিশ্চিত করুন।",
        metaJson: { rideId: r.id },
      },
    });
  }

  return overdueRides.length;
}
