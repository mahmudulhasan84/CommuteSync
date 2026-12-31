import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser();
    const blocks = await prisma.block.findMany({
      where: { blockerId: ctx.userId },
      include: { blocked: { select: { id: true, name: true } } },
    });
    return jsonOk({ blocks });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function POST(req: Request) {
  try {
    const ctx = await requireUser();
    const body = (await req.json()) as { blockedUserId?: string };
    const blockedId = body.blockedUserId?.trim() ?? "";

    if (!blockedId || blockedId === ctx.userId) {
      return jsonError(422, "INVALID_USER", "সঠিক ব্যবহারকারী নির্বাচন করো।");
    }

    const target = await prisma.user.findUnique({
      where: { id: blockedId },
      include: { memberships: true },
    });
    const sameInstitution = target?.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!target || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "ব্যবহারকারী পাওয়া যায়নি।");
    }

    const now = new Date();
    // H-13: Never notify the blocked user. Cancel future shared bookings with no late fee.
    await prisma.$transaction(async (tx) => {
      await tx.block.upsert({
        where: { blockerId_blockedId: { blockerId: ctx.userId, blockedId } },
        update: {},
        create: { blockerId: ctx.userId, blockedId },
      });

      const sharedBookings = await tx.booking.findMany({
        where: {
          status: { in: ["PENDING", "ACCEPTED"] },
          ride: { departureAt: { gt: now } },
          OR: [
            { passengerId: ctx.userId, ride: { hostId: blockedId } },
            { passengerId: blockedId, ride: { hostId: ctx.userId } },
          ],
        },
      });

      for (const b of sharedBookings) {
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
    });

    return jsonOk({ blocked: true });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function DELETE(req: Request) {
  try {
    const ctx = await requireUser();
    const url = new URL(req.url);
    const blockedId = url.searchParams.get("blockedUserId") ?? "";
    if (!blockedId) {
      return jsonError(422, "INVALID_USER", "ব্যবহারকারীর ID দাও।");
    }
    await prisma.block.deleteMany({
      where: { blockerId: ctx.userId, blockedId },
    });
    return jsonOk({ unblocked: true });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
