import { prisma } from "@commutesync/db";
import {
  validateBookingRequest,
  quoteMaxShare,
  hasOverdue,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { isBlockedDb } from "@/features/mahmud/lib/server/safety";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(req: Request) {
  try {
    const ctx = await requireUser("PASSENGER");
    const body = (await req.json()) as {
      rideId?: string;
      fromSeq?: number;
      toSeq?: number;
    };

    const rideId = body.rideId?.trim() ?? "";
    const fromSeq = Number(body.fromSeq);
    const toSeq = Number(body.toSeq);

    if (!rideId) {
      return jsonError(422, "RIDE_REQUIRED", "রাইড নির্বাচন করো।");
    }

    const ride = await prisma.ride.findUnique({
      where: { id: rideId },
      include: {
        host: { include: { memberships: true } },
        route: { include: { stops: true } },
        segments: true,
      },
    });

    const sameInstitution = ride?.host.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!ride || !sameInstitution) {
      return jsonError(404, "RIDE_NOT_FOUND", "রাইডটি পাওয়া যায়নি।");
    }

    const [blocked, overdue, existingSameRide, acceptedAroundWindow] = await Promise.all([
      isBlockedDb(ctx.userId, ride.hostId),
      hasOverdue(ctx.userId),
      prisma.booking.findFirst({
        where: {
          rideId: ride.id,
          passengerId: ctx.userId,
          status: { in: ["PENDING", "ACCEPTED", "CHECKED_IN"] },
        },
        select: { id: true },
      }),
      prisma.booking.findFirst({
        where: {
          passengerId: ctx.userId,
          status: "ACCEPTED",
          ride: {
            departureAt: {
              gte: new Date(ride.departureAt.getTime() - 60 * 60 * 1000),
              lte: new Date(ride.departureAt.getTime() + 60 * 60 * 1000),
            },
          },
        },
        select: { id: true },
      }),
    ]);

    const overlappingSeats = ride.segments
      .filter((s) => s.fromSeq < toSeq && s.toSeq > fromSeq)
      .map((s) => s.seatsLeft);

    validateBookingRequest({
      userId: ctx.userId,
      userStatus: ctx.status,
      userGender: ctx.gender,
      rideHostId: ride.hostId,
      rideStatus: ride.status === "IN_PROGRESS" ? "STARTED" : ride.status,
      rideDepartureAt: ride.departureAt,
      rideWomenOnly: ride.isWomenOnly,
      totalStops: ride.route.stops.length,
      fromSeq,
      toSeq,
      isBlockedEitherWay: blocked,
      hasOverdue: overdue,
      hasActiveBookingSameRide: Boolean(existingSameRide),
      hasAcceptedBookingWithin60Min: Boolean(acceptedAroundWindow),
      segmentSeatsLeft: overlappingSeats.length > 0 ? overlappingSeats : new Array(Math.max(1, toSeq - fromSeq)).fill(ride.totalSeats),
    });

    // Server-side share calculation (never trusts client value)
    const maxSharePoisha = await quoteMaxShare(ride.id, fromSeq, toSeq);

    const booking = await prisma.booking.create({
      data: {
        rideId: ride.id,
        passengerId: ctx.userId,
        fromSeq,
        toSeq,
        status: "PENDING", // Represents REQUESTED in existing frozen schema
        maxSharePoisha,
      },
    });

    await createNotificationDb({
      userId: ride.hostId,
      type: "BOOKING_REQUESTED",
      title: "নতুন সিট বুকিং অনুরোধ",
      body: `${ctx.name} তোমার রাইডে আসনের অনুরোধ পাঠিয়েছেন।`,
      metaJson: { bookingId: booking.id, rideId: ride.id },
    });

    return jsonOk({ booking }, 201);
  } catch (err) {
    return extractErrorResponse(err);
  }
}
