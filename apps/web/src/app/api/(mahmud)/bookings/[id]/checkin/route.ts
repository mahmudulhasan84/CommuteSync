import { prisma } from "@commutesync/db";
import {
  verifyBoardingPinAttempt,
  sanitizeBookingForHost,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import { getAuthSecret, requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("HOST");
    const { id } = await context.params;
    const body = (await req.json()) as { pin?: string };
    const pinInput = body.pin?.trim() ?? "";

    if (!/^\d{4}$/.test(pinInput)) {
      return jsonError(422, "INVALID_PIN", "৪ সংখ্যার সঠিক PIN দাও।");
    }

    const booking = await prisma.booking.findUnique({
      where: { id },
      include: { ride: true },
    });
    if (!booking) return jsonError(404, "NOT_FOUND", "বুকিংটি পাওয়া যায়নি।");
    if (!booking.pinHash) {
      return jsonError(409, "PIN_UNAVAILABLE", "এই বুকিংয়ের জন্য এখনো PIN তৈরি হয়নি।");
    }

    const check = verifyBoardingPinAttempt({
      bookingStatus: booking.status,
      rideDepartureAt: booking.ride.departureAt,
      hostId: booking.ride.hostId,
      actorUserId: ctx.userId,
      expectedHash: booking.pinHash,
      pinInput,
      attempts: booking.pinFailedAttempts,
      lockedUntil: null, // schema extension pending approval
      secret: getAuthSecret(),
    });

    if (!check.ok) {
      await prisma.booking.update({
        where: { id: booking.id },
        data: { pinFailedAttempts: check.nextAttempts },
      });
      return jsonError(check.code === "PIN_LOCKED" ? 429 : 422, check.code, check.messageBn);
    }

    const updated = await prisma.booking.update({
      where: { id: booking.id },
      data: { status: "CHECKED_IN", pinFailedAttempts: 0 },
    });

    return jsonOk({ booking: sanitizeBookingForHost(updated) });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
