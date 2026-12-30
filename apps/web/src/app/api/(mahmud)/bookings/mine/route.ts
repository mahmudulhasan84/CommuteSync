import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser("PASSENGER");
    const now = new Date();

    const bookings = await prisma.booking.findMany({
      where: { passengerId: ctx.userId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        rideId: true,
        fromSeq: true,
        toSeq: true,
        status: true,
        maxSharePoisha: true,
        cancelledAt: true,
        cancelType: true,
        pinHash: true,
        createdAt: true,
        ride: {
          select: {
            id: true,
            departureAt: true,
            status: true,
            isWomenOnly: true,
            route: { select: { nameEn: true, nameBn: true, code: true } },
            host: { select: { id: true, name: true } },
          },
        },
      },
    });

    // Reflect expired PENDING requests on read without needing a cron job
    const enriched = bookings.map(({ pinHash, ...b }) => ({
      ...b,
      hasBoardingPin: Boolean(pinHash),
      isExpired: b.status === "PENDING" && b.ride.departureAt.getTime() <= now.getTime(),
    }));

    return jsonOk({ bookings: enriched });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
