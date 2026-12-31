import { prisma } from "@commutesync/db";
import { sanitizeBookingForHost, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

/**
 * H-05: Host view of incoming and accepted bookings on their own rides.
 * NEVER exposes passenger Boarding PIN or pinHash.
 */
export async function GET() {
  try {
    const ctx = await requireUser("HOST");

    const bookings = await prisma.booking.findMany({
      where: {
        ride: { hostId: ctx.userId },
      },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      include: {
        passenger: {
          select: { id: true, name: true, email: true, status: true },
        },
        ride: {
          select: {
            id: true,
            departureAt: true,
            status: true,
            isWomenOnly: true,
            route: { select: { code: true, nameEn: true, nameBn: true } },
          },
        },
      },
    });

    const sanitized = bookings.map((b) => sanitizeBookingForHost(b));
    return jsonOk({ bookings: sanitized });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
