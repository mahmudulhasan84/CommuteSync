import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import {
  getTransitFallbackSuggestion,
  hasFullPathSeats,
  matchRidesPure,
  pickNextWaitlistCandidate,
} from "@commutesync/core";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";
import { hasOverdue } from "@/features/alamin/server/overdue";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

const joinWaitlistSchema = z.object({
  rideId: z.string().min(1),
  fromSeq: z.number().int().min(0),
  toSeq: z.number().int().min(1),
});

const triggerWaitlistSchema = z.object({
  action: z.enum(["SEAT_OPENED", "HOST_CANCELLED", "PASS"]),
  rideId: z.string().min(1),
  fromStopId: z.string().optional(),
  toStopId: z.string().optional(),
});

export async function GET(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const entries = await prisma.waitlistEntry.findMany({
    where: { userId: auth.user.id },
    include: { ride: { include: { route: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({
    entries,
    noHoldNoticeBn: "ওয়েটলিস্টে সিট ধরে রাখা হয় না; নোটিশ পাওয়ার ১৫ মিনিটের মধ্যে বুক করতে হবে।",
    transitFallback: getTransitFallbackSuggestion(),
  });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  if (await hasOverdue(auth.user.id)) {
    return apiError(
      "OVERDUE_BLOCKED",
      "বকেয়া থাকায় ওয়েটলিস্টে যোগ দেওয়া বন্ধ আছে।",
      403
    );
  }

  const raw = await req.json().catch(() => null);
  const parsed = joinWaitlistSchema.safeParse(raw);
  if (!parsed.success || parsed.data.fromSeq >= parsed.data.toSeq) {
    return apiError("INVALID_WAITLIST", "রাইড ও স্টপ ক্রম সঠিকভাবে দিন।", 400);
  }

  const { rideId, fromSeq, toSeq } = parsed.data;
  const ride = await prisma.ride.findUnique({
    where: { id: rideId },
    include: { segments: true },
  });
  if (!ride) {
    return apiError("RIDE_NOT_FOUND", "রাইড পাওয়া যায়নি।", 404);
  }

  if (new Date() >= ride.departureAt) {
    return apiError("RIDE_DEPARTED", "যাত্রার সময় পার হওয়ায় ওয়েটলিস্ট বন্ধ হয়েছে।", 400);
  }

  if (hasFullPathSeats(ride.segments, fromSeq, toSeq)) {
    return apiError("SEATS_AVAILABLE", "এই রাইডে এখনো সিট খালি আছে — সরাসরি বুক করুন।", 400);
  }

  const entry = await prisma.waitlistEntry.upsert({
    where: { rideId_userId: { rideId, userId: auth.user.id } },
    update: { fromSeq, toSeq, status: "WAITING" },
    create: { rideId, userId: auth.user.id, fromSeq, toSeq, status: "WAITING" },
  });

  return NextResponse.json({ entry }, { status: 201 });
}

export async function PATCH(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = triggerWaitlistSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_ACTION", "সঠিক অ্যাকশন দিন।", 400);
  }

  const { action, rideId, fromStopId, toStopId } = parsed.data;
  const ride = await prisma.ride.findUnique({
    where: { id: rideId },
    include: {
      segments: true,
      waitlistEntries: { orderBy: { createdAt: "asc" } },
    },
  });
  if (!ride) return apiError("RIDE_NOT_FOUND", "রাইড পাওয়া যায়নি।", 404);

  if (action === "PASS") {
    await prisma.waitlistEntry.updateMany({
      where: { rideId, userId: auth.user.id, status: "NOTIFIED" },
      data: { status: "CANCELLED" },
    });
  }

  if (action === "SEAT_OPENED" || action === "PASS") {
    if (new Date() >= ride.departureAt) {
      await prisma.waitlistEntry.updateMany({
        where: { rideId, status: { in: ["WAITING", "NOTIFIED"] } },
        data: { status: "CANCELLED" },
      });
      return NextResponse.json({ notifiedUserId: null, closed: true });
    }

    const refreshedEntries =
      action === "PASS"
        ? await prisma.waitlistEntry.findMany({
            where: { rideId },
            orderBy: { createdAt: "asc" },
          })
        : ride.waitlistEntries;

    const notifyLogs = await prisma.auditLog.findMany({
      where: { entityType: "WAITLIST_NOTIFY", entityId: { startsWith: `${rideId}:` } },
    });
    const notifiedMap = new Map(
      notifyLogs.map((l) => [l.entityId, l.createdAt])
    );

    const { expiredNotifiedIds, nextCandidate } = pickNextWaitlistCandidate(
      refreshedEntries.map((e) => ({
        ...e,
        notifiedAt: notifiedMap.get(`${rideId}:${e.userId}`) ?? null,
      })),
      ride.segments
    );

    if (expiredNotifiedIds.length > 0) {
      await prisma.waitlistEntry.updateMany({
        where: { id: { in: expiredNotifiedIds } },
        data: { status: "CANCELLED" },
      });
    }

    if (nextCandidate) {
      await prisma.waitlistEntry.update({
        where: { id: nextCandidate.id },
        data: { status: "NOTIFIED" },
      });
      await prisma.auditLog.create({
        data: {
          actorId: nextCandidate.userId,
          action: "WAITLIST_NOTIFIED",
          entityType: "WAITLIST_NOTIFY",
          entityId: `${rideId}:${nextCandidate.userId}`,
        },
      });
      await createNotificationDb({
        userId: nextCandidate.userId,
        type: "WAITLIST_SEAT_OPEN",
        title: "ওয়েটলিস্ট সিট খালি হয়েছে",
        body: "একটি সিট খালি হয়েছে — ১৫ মিনিটের মধ্যে বুক করুন (সিট ধরে রাখা হবে না)।",
        metaJson: { rideId },
      });
    }

    return NextResponse.json({
      notifiedUserId: nextCandidate?.userId ?? null,
      expiredCount: expiredNotifiedIds.length,
    });
  }

  // HOST_CANCELLED -> find alternative rides via matchRidesPure or transit fallback
  if (fromStopId && toStopId) {
    const now = new Date();
    const altRides = await prisma.ride.findMany({
      where: {
        id: { not: rideId },
        status: "SCHEDULED",
        departureAt: { gt: now },
        host: { memberships: { some: { institutionId: auth.user.institutionId } } },
      },
      include: {
        host: { include: { memberships: true } },
        route: { include: { stops: { orderBy: { seq: "asc" }, include: { stop: true } } } },
        segments: true,
      },
    });

    const matches = matchRidesPure(
      {
        userId: auth.user.id,
        institutionId: auth.user.institutionId,
        gender: auth.user.gender,
        fromStopId,
        toStopId,
        days: [],
        preferredTime: "08:00",
        flexMinutes: 60,
        maxWalkM: 1000,
      },
      altRides.map((r) => ({
        rideId: r.id,
        hostId: r.hostId,
        institutionId: r.host.memberships[0]?.institutionId ?? auth.user.institutionId,
        status: r.status,
        departureAt: r.departureAt,
        isWomenOnly: r.isWomenOnly,
        routeStops: r.route.stops.map((rs) => ({
          stopId: rs.stopId,
          seq: rs.seq,
          distanceMeters: rs.distanceMeters,
          lat: rs.stop.lat,
          lng: rs.stop.lng,
        })),
        segments: r.segments,
      })),
      now
    );

    if (matches.length > 0) {
      return NextResponse.json({ alternatives: matches, transitFallback: null });
    }
  }

  return NextResponse.json({
    alternatives: [],
    transitFallback: getTransitFallbackSuggestion(),
  });
}
