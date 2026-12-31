import { prisma } from "@commutesync/db";
import { SOS_SENT_MESSAGE_BN, isTodayInDhaka, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");
    const alerts = await prisma.sosAlert.findMany({
      where: {
        user: { memberships: { some: { institutionId: ctx.institutionId } } },
      },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      include: {
        user: { select: { id: true, name: true, email: true } },
        ride: { select: { id: true, departureAt: true, route: { select: { code: true, nameEn: true } } } },
      },
    });
    return jsonOk({ alerts });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function POST(req: Request) {
  try {
    const ctx = await requireUser();
    const body = (await req.json()) as {
      rideId?: string;
      lat?: number;
      lng?: number;
    };

    if (!body.rideId) {
      return jsonError(422, "RIDE_REQUIRED", "রাইড ID দাও।");
    }

    const ride = await prisma.ride.findUnique({
      where: { id: body.rideId },
      include: {
        bookings: {
          where: { passengerId: ctx.userId, status: { in: ["ACCEPTED", "CHECKED_IN"] } },
        },
      },
    });

    if (!ride) return jsonError(404, "NOT_FOUND", "রাইডটি পাওয়া যায়নি।");
    const isHostOrAccepted = ride.hostId === ctx.userId || ride.bookings.length > 0;
    if (!isHostOrAccepted || !isTodayInDhaka(ride.departureAt)) {
      return jsonError(403, "FORBIDDEN", "শুধুমাত্র আজকের রাইডের হোস্ট ও অনুমোদিত যাত্রী SOS পাঠাতে পারবেন।");
    }

    const locationText =
      typeof body.lat === "number" &&
      typeof body.lng === "number" &&
      Number.isFinite(body.lat) &&
      Number.isFinite(body.lng)
        ? `${body.lat.toFixed(6)},${body.lng.toFixed(6)}`
        : null;

    // Deduplicate OPEN alert on the same ride
    const existingOpen = await prisma.sosAlert.findFirst({
      where: { rideId: ride.id, userId: ctx.userId, status: "OPEN" },
    });

    const alert = existingOpen
      ? await prisma.sosAlert.update({
          where: { id: existingOpen.id },
          data: { locationText: locationText ?? existingOpen.locationText },
        })
      : await prisma.sosAlert.create({
          data: {
            rideId: ride.id,
            userId: ctx.userId,
            locationText,
            status: "OPEN",
          },
        });

    // Notify active same-institution moderators (H-12)
    const moderators = await prisma.membership.findMany({
      where: {
        institutionId: ctx.institutionId,
        role: "MODERATOR",
        user: { status: { not: "SUSPENDED" } },
      },
      include: { user: { select: { id: true, email: true } } },
    });

    const uniqueMods = new Map<string, string>();
    for (const m of moderators) {
      uniqueMods.set(m.user.id, m.user.email);
    }

    for (const [modId, modEmail] of uniqueMods.entries()) {
      await createNotificationDb({
        userId: modId,
        recipientEmail: modEmail,
        type: "SOS_ALERT",
        title: "জরুরি SOS সতর্কবার্তা",
        body: `${ctx.name} একটি সক্রিয় রাইড থেকে SOS পাঠিয়েছেন।${locationText ? ` লোকেশন: ${locationText}` : ""}`,
        metaJson: { alertId: alert.id, rideId: ride.id, senderId: ctx.userId },
      });
    }

    return jsonOk({ alert, message: SOS_SENT_MESSAGE_BN, emergencyNumber: "999" }, 201);
  } catch (err) {
    return extractErrorResponse(err);
  }
}
