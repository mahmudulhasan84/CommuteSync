import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import { computeRideSettlement } from "@commutesync/core";
import {
  apiError,
  enqueueWorkerJob,
  requireUser,
} from "@/features/alamin/server/api-helpers";

const completeSchema = z.object({
  attendance: z.record(z.string(), z.enum(["BOARDED", "NO_SHOW"])).default({}),
});

export async function POST(
  req: Request,
  context: { params: Promise<{ rideId: string }> }
) {
  const auth = await requireUser(req, ["HOST"]);
  if ("response" in auth) return auth.response;

  const { rideId } = await context.params;
  const raw = await req.json().catch(() => ({}));
  const parsed = completeSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_ATTENDANCE", "উপস্থিতির তথ্য সঠিক নয়।", 400);
  }

  const ride = await prisma.ride.findUnique({
    where: { id: rideId },
    include: {
      route: { include: { stops: { orderBy: { seq: "asc" } } } },
      bookings: true,
    },
  });

  if (!ride || ride.hostId !== auth.user.id) {
    return apiError("FORBIDDEN", "এই রাইড শেষ করার অনুমতি আপনার নেই।", 403);
  }

  if (new Date() < ride.departureAt) {
    return apiError("RIDE_NOT_STARTED", "যাত্রার সময়ের আগে রাইড শেষ করা যাবে না।", 400);
  }

  const acceptedUnmarked = ride.bookings.filter(
    (b) => b.status === "ACCEPTED" && !parsed.data.attendance[b.id]
  );
  if (acceptedUnmarked.length > 0) {
    return apiError(
      "ATTENDANCE_REQUIRED",
      "অনুগ্রহ করে সব অনুমোদিত যাত্রীর উপস্থিতি (উঠেছেন বা আসেননি) বাছাই করুন।",
      400
    );
  }

  await prisma.$transaction(async (tx) => {
    for (const b of ride.bookings) {
      if (b.status === "CHECKED_IN") {
        await tx.booking.update({ where: { id: b.id }, data: { status: "COMPLETED" } });
      } else if (b.status === "ACCEPTED") {
        const mark = parsed.data.attendance[b.id];
        await tx.booking.update({
          where: { id: b.id },
          data: { status: mark === "BOARDED" ? "COMPLETED" : "NO_SHOW" },
        });
      } else if (b.status === "PENDING") {
        await tx.booking.update({ where: { id: b.id }, data: { status: "REJECTED" } });
      }
    }

    await tx.ride.update({
      where: { id: ride.id },
      data: { status: "COMPLETED" },
    });
  });

  await enqueueWorkerJob("ride.settle", { rideId: ride.id });

  const updatedBookings = await prisma.booking.findMany({ where: { rideId: ride.id } });
  const segments = [];
  for (let i = 0; i < ride.route.stops.length - 1; i++) {
    segments.push({
      seq: i,
      meters: Math.max(
        100,
        ride.route.stops[i + 1].distanceMeters - ride.route.stops[i].distanceMeters
      ),
    });
  }

  const settlementPreview = computeRideSettlement({
    rideStatus: "COMPLETED",
    hostId: ride.hostId,
    tripCostPoisha: ride.costPoisha,
    segments,
    bookings: updatedBookings.map((b) => ({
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

  return NextResponse.json({
    ok: true,
    rideId: ride.id,
    settlementPreview,
  });
}
