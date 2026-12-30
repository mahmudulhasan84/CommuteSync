import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("HOST");
    const { id } = await context.params;

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { ride: true },
    });
    if (!booking) return jsonError(404, "NOT_FOUND", "বুকিংটি পাওয়া যায়নি।");
    if (booking.ride.hostId !== ctx.userId) {
      return jsonError(403, "FORBIDDEN", "অনুমতি নেই।");
    }

    const updated = await prisma.booking.updateMany({
      where: { id: booking.id, status: "PENDING" },
      data: { status: "REJECTED" },
    });
    if (updated.count === 0) {
      return jsonError(409, "INVALID_STATUS", "শুধুমাত্র অপেক্ষমাণ অনুরোধ বাতিল করা যাবে।");
    }

    await createNotificationDb({
      userId: booking.passengerId,
      type: "BOOKING_REJECTED",
      title: "তোমার সিট অনুরোধ বাতিল হয়েছে",
      body: "রাইড হোস্ট এই অনুরোধটি গ্রহণ করতে পারেননি। অন্য রাইড খুঁজে দেখো।",
      metaJson: { bookingId: booking.id, rideId: booking.rideId },
    });

    return jsonOk({ rejected: true, bookingId: booking.id });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
