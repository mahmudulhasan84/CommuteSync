import { prisma } from "@commutesync/db";
import {
  generateBoardingPin,
  hashBoardingPin,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import { getAuthSecret, requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { isBlockedDb } from "@/features/mahmud/lib/server/safety";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("HOST");
    const { id } = await context.params;
    const now = new Date();

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        ride: true,
        passenger: { select: { id: true, name: true, email: true, status: true } },
      },
    });

    if (!booking) {
      return jsonError(404, "NOT_FOUND", "বুকিংটি পাওয়া যায়নি।");
    }
    if (booking.ride.hostId !== ctx.userId) {
      return jsonError(403, "FORBIDDEN", "শুধুমাত্র এই রাইডের হোস্ট অনুমোদন করতে পারবেন।");
    }
    if (booking.ride.status !== "SCHEDULED" || booking.ride.departureAt.getTime() <= now.getTime()) {
      return jsonError(409, "RIDE_UNAVAILABLE", "রাইডটি আর সক্রিয় নেই।");
    }
    if (booking.passenger.status !== "VERIFIED") {
      return jsonError(409, "PASSENGER_NOT_VERIFIED", "যাত্রীর অ্যাকাউন্টটি বর্তমানে যাচাইকৃত নয়।");
    }
    if (await isBlockedDb(ctx.userId, booking.passenger.id)) {
      return jsonError(404, "NOT_FOUND", "বুকিংটি পাওয়া যায়নি।");
    }

    const secret = getAuthSecret();
    const boardingPin = generateBoardingPin();
    const pinHash = hashBoardingPin(boardingPin, secret);

    await prisma.$transaction(async (tx) => {
      // 1. Conditional atomic booking status flip
      const flipped = await tx.booking.updateMany({
        where: { id: booking.id, status: "PENDING" },
        data: { status: "ACCEPTED", pinHash, pinFailedAttempts: 0 },
      });
      if (flipped.count === 0) {
        throw new Error("BOOKING_STATE_CONFLICT");
      }

      // 2. Atomic segment decrement across overlapping RideSegments (seatsLeft > 0)
      const segments = await tx.rideSegment.findMany({
        where: {
          rideId: booking.rideId,
          fromSeq: { lt: booking.toSeq },
          toSeq: { gt: booking.fromSeq },
        },
        select: { id: true },
      });

      if (segments.length === 0) {
        throw new Error("NO_SEGMENTS");
      }

      const decremented = await tx.rideSegment.updateMany({
        where: {
          id: { in: segments.map((s) => s.id) },
          seatsLeft: { gt: 0 },
        },
        data: { seatsLeft: { decrement: 1 } },
      });
      if (decremented.count < segments.length) {
        throw new Error("NO_SEATS_LEFT");
      }
    });

    // Notify passenger WITH their Boarding PIN (NEVER returned to Host!)
    await createNotificationDb({
      userId: booking.passenger.id,
      recipientEmail: booking.passenger.email,
      type: "BOOKING_ACCEPTED",
      title: "তোমার সিট বুকিং অনুমোদিত হয়েছে",
      body: `তোমার বোর্ডিং PIN: ${boardingPin}। গাড়িতে ওঠার সময় হোস্টকে এই PIN দাও।`,
      metaJson: { bookingId: booking.id, rideId: booking.rideId, boardingPin },
    });

    return jsonOk({ accepted: true, bookingId: booking.id });
  } catch (err) {
    if (err instanceof Error && err.message === "BOOKING_STATE_CONFLICT") {
      return jsonError(409, "BOOKING_STATE_CONFLICT", "এই অনুরোধটি ইতিমধ্যে প্রক্রিয়াজাত হয়েছে।");
    }
    if (err instanceof Error && err.message === "NO_SEATS_LEFT") {
      return jsonError(409, "NO_SEATS_LEFT", "সিট আর নেই।");
    }
    if (err instanceof Error && err.message === "NO_SEGMENTS") {
      return jsonError(409, "NO_SEGMENTS", "এই রাইডের সেগমেন্ট তথ্য পাওয়া যায়নি।");
    }
    return extractErrorResponse(err);
  }
}
