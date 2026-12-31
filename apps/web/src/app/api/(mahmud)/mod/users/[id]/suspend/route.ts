import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("MODERATOR");
    const { id } = await context.params;
    const body = (await req.json()) as {
      action?: "SUSPEND" | "UNSUSPEND";
      reason?: string;
    };

    if (body.action !== "SUSPEND" && body.action !== "UNSUSPEND") {
      return jsonError(422, "INVALID_ACTION", "সঠিক অ্যাকশন (SUSPEND বা UNSUSPEND) দাও।");
    }
    const cleanReason = body.reason?.trim() ?? "";
    if (body.action === "SUSPEND" && cleanReason.length < 3) {
      return jsonError(422, "REASON_REQUIRED", "স্থগিত করতে কারণ লেখা বাধ্যতামূলক।");
    }

    const target = await prisma.user.findUnique({
      where: { id },
      include: { memberships: true },
    });
    const sameInstitution = target?.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!target || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "ব্যবহারকারী পাওয়া যায়নি।");
    }
    if (body.action === "SUSPEND" && target.id === ctx.userId) {
      return jsonError(422, "CANNOT_SELF_SUSPEND", "নিজের অ্যাকাউন্ট নিজে স্থগিত করা যাবে না।");
    }

    const now = new Date();
    const affectedPassengers: Array<{ id: string; email: string; rideId: string; bookingId: string }> = [];
    let nextStatus: "SUSPENDED" | "VERIFIED" | "PENDING" = "SUSPENDED";

    await prisma.$transaction(async (tx) => {
      if (body.action === "SUSPEND") {
        nextStatus = "SUSPENDED";
        await tx.user.update({
          where: { id: target.id },
          data: { status: "SUSPENDED" },
        });

        // Revoke all active sessions so suspended user is logged out immediately
        await tx.session.deleteMany({
          where: { userId: target.id },
        });

        // Cancel future bookings as passenger & restore segments without late fee
        const futureBookings = await tx.booking.findMany({
          where: {
            passengerId: target.id,
            status: { in: ["PENDING", "ACCEPTED"] },
            ride: { departureAt: { gt: now } },
          },
        });
        for (const b of futureBookings) {
          await tx.booking.update({
            where: { id: b.id },
            data: { status: "CANCELLED", cancelledAt: now, cancelType: "EARLY" },
          });
          if (b.status === "ACCEPTED") {
            await tx.rideSegment.updateMany({
              where: {
                rideId: b.rideId,
                fromSeq: { lt: b.toSeq },
                toSeq: { gt: b.fromSeq },
              },
              data: { seatsLeft: { increment: 1 } },
            });
          }
        }

        // Cancel future rides as host (no late fee) & collect affected passengers
        const futureRides = await tx.ride.findMany({
          where: {
            hostId: target.id,
            status: "SCHEDULED",
            departureAt: { gt: now },
          },
          select: {
            id: true,
            bookings: {
              where: { status: { in: ["PENDING", "ACCEPTED"] } },
              include: { passenger: { select: { id: true, email: true } } },
            },
          },
        });
        if (futureRides.length > 0) {
          const rideIds = futureRides.map((r) => r.id);
          for (const r of futureRides) {
            for (const b of r.bookings) {
              affectedPassengers.push({
                id: b.passenger.id,
                email: b.passenger.email,
                rideId: r.id,
                bookingId: b.id,
              });
            }
          }
          await tx.ride.updateMany({
            where: { id: { in: rideIds } },
            data: { status: "CANCELLED" },
          });
          await tx.booking.updateMany({
            where: { rideId: { in: rideIds }, status: { in: ["PENDING", "ACCEPTED"] } },
            data: { status: "CANCELLED", cancelledAt: now, cancelType: "EARLY" },
          });
        }
      } else {
        const approvedReview = await tx.idReview.findFirst({
          where: { userId: target.id, status: "APPROVED" },
          select: { id: true },
        });
        nextStatus = target.emailVerified && approvedReview ? "VERIFIED" : "PENDING";
        await tx.user.update({
          where: { id: target.id },
          data: { status: nextStatus },
        });
      }

      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action: body.action === "SUSPEND" ? "USER_SUSPEND" : "USER_UNSUSPEND",
          entityType: "User",
          entityId: target.id,
          metaJson: { reason: cleanReason || null, restoredStatus: nextStatus },
        },
      });
    });

    for (const p of affectedPassengers) {
      await createNotificationDb({
        userId: p.id,
        recipientEmail: p.email,
        type: "RIDE_CANCELLED",
        title: "রাইডটি বাতিল হয়েছে",
        body: "হোস্টের অ্যাকাউন্ট স্থগিত হওয়ায় তোমার আসন্ন রাইডটি বাতিল করা হয়েছে। কোনো চার্জ কাটা হবে না।",
        metaJson: { rideId: p.rideId, bookingId: p.bookingId },
      });
    }

    return jsonOk({
      userId: target.id,
      status: nextStatus,
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
