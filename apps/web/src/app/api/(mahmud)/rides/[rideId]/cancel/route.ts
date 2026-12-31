import { prisma } from "@commutesync/db";
import { validateHostRideCancel, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(
  req: Request,
  context: { params: Promise<{ rideId: string }> }
) {
  try {
    const ctx = await requireUser("HOST");
    const { rideId: id } = await context.params;
    const body = (await req.json()) as { reason?: string };
    const reason = validateHostRideCancel(body.reason);

    const ride = await prisma.ride.findUnique({
      where: { id },
      include: {
        bookings: {
          where: { status: { in: ["PENDING", "ACCEPTED"] } },
          include: { passenger: { select: { id: true, email: true } } },
        },
      },
    });
    if (!ride) return jsonError(404, "NOT_FOUND", "রাইডটি পাওয়া যায়নি।");
    if (ride.hostId !== ctx.userId) {
      return jsonError(403, "FORBIDDEN", "শুধুমাত্র এই রাইডের হোস্ট এটি বাতিল করতে পারবেন।");
    }
    if (ride.status === "CANCELLED" || ride.status === "COMPLETED") {
      return jsonError(409, "INVALID_STATUS", "এই রাইডটি আর বাতিল করা যাবে না।");
    }

    await prisma.$transaction(async (tx) => {
      await tx.ride.update({
        where: { id: ride.id },
        data: { status: "CANCELLED" },
      });
      await tx.booking.updateMany({
        where: {
          rideId: ride.id,
          status: { in: ["PENDING", "ACCEPTED"] },
        },
        data: {
          status: "CANCELLED",
          cancelledAt: new Date(),
          cancelType: "EARLY", // Host cancel: never charges late fee
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action: "RIDE_CANCEL",
          entityType: "Ride",
          entityId: ride.id,
          metaJson: { reason, cancelledBookings: ride.bookings.length },
        },
      });
    });

    for (const b of ride.bookings) {
      await createNotificationDb({
        userId: b.passenger.id,
        recipientEmail: b.passenger.email,
        type: "RIDE_CANCELLED",
        title: "হোস্ট রাইড বাতিল করেছেন",
        body: `কারণ: ${reason}। কোনো বাতিল চার্জ কাটা হবে না।`,
        metaJson: { rideId: ride.id, bookingId: b.id },
      });
    }

    return jsonOk({ cancelled: true, notifiedPassengers: ride.bookings.length });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
