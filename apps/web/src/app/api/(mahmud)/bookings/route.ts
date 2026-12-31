import { prisma } from "@commutesync/db";
import {
  validateBookingRequest,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import { quoteMaxShare as coreQuoteMaxShare } from "@commutesync/core";
import { hasOverdue as realHasOverdue } from "@/features/alamin/server/overdue";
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

    const [blocked, overdue, existingBooking, acceptedAroundWindow] = await Promise.all([
      isBlockedDb(ctx.userId, ride.hostId),
      realHasOverdue(ctx.userId),
      prisma.booking.findUnique({
        where: {
          rideId_passengerId: {
            rideId: ride.id,
            passengerId: ctx.userId,
          },
        },
        select: { id: true, status: true },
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

    const hasActiveBookingSameRide =
      existingBooking !== null &&
      (existingBooking.status === "PENDING" ||
        existingBooking.status === "ACCEPTED" ||
        existingBooking.status === "CHECKED_IN");

    const perHopSeatsLeft: number[] = [];
    if (Number.isInteger(fromSeq) && Number.isInteger(toSeq) && fromSeq >= 0 && fromSeq < toSeq) {
      for (let hop = fromSeq; hop < toSeq; hop++) {
        const covering = ride.segments.filter((s) => s.fromSeq <= hop && s.toSeq > hop);
        if (covering.length === 0) {
          perHopSeatsLeft.push(ride.totalSeats);
        } else {
          perHopSeatsLeft.push(Math.min(...covering.map((s) => s.seatsLeft)));
        }
      }
    }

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
      hasActiveBookingSameRide,
      hasAcceptedBookingWithin60Min: Boolean(acceptedAroundWindow),
      segmentSeatsLeft: perHopSeatsLeft,
    });

    // Server-side share calculation using @commutesync/core quoteMaxShare (never trusts client value)
    const orderedStops = [...ride.route.stops].sort((a, b) => a.seq - b.seq);
    const segmentInputs =
      orderedStops.length > 1
        ? orderedStops.slice(0, -1).map((st, idx) => ({
            seq: st.seq,
            meters: Math.max(100, (orderedStops[idx + 1]?.distanceMeters ?? 0) - st.distanceMeters),
          }))
        : [...ride.segments]
            .sort((a, b) => a.fromSeq - b.fromSeq)
            .map((s) => ({ seq: s.fromSeq, meters: 1000 }));
    const maxSharePoisha =
      segmentInputs.length > 0
        ? coreQuoteMaxShare(ride.costPoisha, segmentInputs, fromSeq, toSeq)
        : Math.floor(ride.costPoisha / 2);

    // Handle re-booking after CANCELLED / REJECTED without hitting @@unique([rideId, passengerId])
    const booking =
      existingBooking &&
      (existingBooking.status === "CANCELLED" || existingBooking.status === "REJECTED")
        ? await prisma.booking.update({
            where: { id: existingBooking.id },
            data: {
              fromSeq,
              toSeq,
              status: "PENDING",
              maxSharePoisha,
              cancelledAt: null,
              cancelType: null,
              pinHash: null,
              pinFailedAttempts: 0,
            },
          })
        : await prisma.booking.create({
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
