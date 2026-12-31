import { prisma } from "@commutesync/db";
import { getPassengerCancelOutcome, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("PASSENGER");
    const { id } = await context.params;
    const body = (await req.json().catch(() => ({}))) as {
      reason?: "USER_CANCEL" | "SKIP_TODAY";
    };

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { ride: true },
    });
    if (!booking || booking.passengerId !== ctx.userId) {
      return jsonError(404, "NOT_FOUND", "বুকিংটি পাওয়া যায়নি।");
    }
    if (booking.ride.status !== "SCHEDULED") {
      return jsonError(409, "RIDE_NOT_SCHEDULED", "রাইডটি ইতিমধ্যে শুরু বা বাতিল হওয়ায় বুকিং বাতিল করা যাবে না।");
    }

    const mappedStatus = booking.status === "PENDING" ? "REQUESTED" : booking.status;
    const outcome = getPassengerCancelOutcome({
      status: mappedStatus,
      departureAt: booking.ride.departureAt,
      cancelReason: body.reason,
    });

    const cancelType =
      body.reason === "SKIP_TODAY"
        ? "SKIP_TODAY"
        : outcome.lateCancel
        ? "LATE"
        : "EARLY";

    await prisma.$transaction(async (tx) => {
      const updated = await tx.booking.updateMany({
        where: {
          id: booking.id,
          status: booking.status, // prevents double-release race condition
        },
        data: {
          status: "CANCELLED",
          cancelledAt: new Date(),
          cancelType,
        },
      });
      if (updated.count === 0) {
        throw new Error("ALREADY_CANCELLED");
      }

      if (outcome.releaseSeats && booking.ride.status === "SCHEDULED") {
        await tx.rideSegment.updateMany({
          where: {
            rideId: booking.rideId,
            fromSeq: { lt: booking.toSeq },
            toSeq: { gt: booking.fromSeq },
          },
          data: { seatsLeft: { increment: 1 } },
        });
      }
    });

    await createNotificationDb({
      userId: booking.ride.hostId,
      type: "BOOKING_CANCELLED",
      title: body.reason === "SKIP_TODAY" ? "যাত্রী আজ আসছেন না (Skip Today)" : "যাত্রী বুকিং বাতিল করেছেন",
      body: `${ctx.name} তার আসনটি বাতিল করেছেন। আসনটি এখন খালি হয়েছে।`,
      metaJson: { bookingId: booking.id, rideId: booking.rideId, cancelType },
    });

    return jsonOk({
      cancelled: true,
      releaseSeats: outcome.releaseSeats,
      lateCancel: outcome.lateCancel,
      cancelType,
    });
  } catch (err) {
    if (err instanceof Error && err.message === "ALREADY_CANCELLED") {
      return jsonError(409, "ALREADY_CANCELLED", "বুকিংটি ইতিমধ্যে বাতিল হয়ে গেছে।");
    }
    return extractErrorResponse(err);
  }
}
