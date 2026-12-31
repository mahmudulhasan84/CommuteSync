import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import {
  DEFAULT_ACTIVE_WEEKDAYS,
  loadHostReliabilityMap,
  matchRidesPure,
  type MatchRideInput,
} from "@commutesync/core";
import {
  apiError,
  enqueueWorkerJob,
  requireUser,
} from "@/features/alamin/server/api-helpers";

const preferenceSchema = z.object({
  fromStopId: z.string().min(1),
  toStopId: z.string().min(1),
  preferredTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  flexMinutes: z.number().int().min(0).max(120).default(15),
  maxWalkM: z.number().int().min(0).max(3000).default(500),
  days: z.array(z.number().int().min(0).max(6)).min(1).default([...DEFAULT_ACTIVE_WEEKDAYS]),
  womenOnly: z.boolean().default(false),
});

export async function GET(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const preferences = await prisma.commutePreference.findMany({
    where: { userId: auth.user.id },
    include: {
      matchResults: {
        orderBy: { score: "desc" },
        include: {
          ride: {
            include: {
              host: { select: { id: true, name: true } },
              route: true,
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  return NextResponse.json({ preferences });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = preferenceSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError(
      "INVALID_PREFERENCE",
      "চাহিদার স্টপ, সময় ও দিন সঠিকভাবে নির্বাচন করুন।",
      400
    );
  }

  const data = parsed.data;
  if (data.fromStopId === data.toStopId) {
    return apiError("SAME_STOP", "ওঠার ও নামার স্টপ এক হতে পারবে না।", 400);
  }

  const encodedWindow = `${data.preferredTime}|${data.flexMinutes}|${data.maxWalkM}|${data.days.join(",")}`;

  const pref = await prisma.commutePreference.create({
    data: {
      userId: auth.user.id,
      fromStopId: data.fromStopId,
      toStopId: data.toStopId,
      departureWindow: encodedWindow,
      womenOnly: data.womenOnly,
    },
  });

  // Compute immediate matches & also enqueue background worker recompute
  const now = new Date();
  const [blocks, futureRides] = await Promise.all([
    prisma.block.findMany({
      where: { OR: [{ blockerId: auth.user.id }, { blockedId: auth.user.id }] },
    }),
    prisma.ride.findMany({
      where: {
        status: "SCHEDULED",
        departureAt: { gt: now },
        host: { memberships: { some: { institutionId: auth.user.institutionId } } },
      },
      include: {
        host: { select: { id: true, name: true, memberships: true } },
        route: {
          include: {
            stops: { orderBy: { seq: "asc" }, include: { stop: true } },
          },
        },
        segments: true,
      },
    }),
  ]);

  const blockedUserIds = blocks.map((b) =>
    b.blockerId === auth.user.id ? b.blockedId : b.blockerId
  );

  const reliabilityMap = await loadHostReliabilityMap(
    prisma,
    futureRides.map((r) => r.hostId)
  );

  const rideInputs: MatchRideInput[] = futureRides.map((r) => ({
    rideId: r.id,
    hostId: r.hostId,
    institutionId: r.host.memberships[0]?.institutionId ?? auth.user.institutionId,
    status: r.status,
    departureAt: r.departureAt,
    isWomenOnly: r.isWomenOnly,
    hostReliability: reliabilityMap.get(r.hostId) ?? 0.8,
    routeStops: r.route.stops.map((rs) => ({
      stopId: rs.stopId,
      seq: rs.seq,
      distanceMeters: rs.distanceMeters,
      lat: rs.stop.lat,
      lng: rs.stop.lng,
    })),
    segments: r.segments.map((seg) => ({
      fromSeq: seg.fromSeq,
      toSeq: seg.toSeq,
      seatsLeft: seg.seatsLeft,
    })),
  }));

  const matches = matchRidesPure(
    {
      userId: auth.user.id,
      institutionId: auth.user.institutionId,
      gender: auth.user.gender,
      fromStopId: data.fromStopId,
      toStopId: data.toStopId,
      days: data.days,
      preferredTime: data.preferredTime,
      flexMinutes: data.flexMinutes,
      maxWalkM: data.maxWalkM,
      blockedUserIds,
    },
    rideInputs,
    now
  );

  if (matches.length > 0) {
    await prisma.matchResult.createMany({
      data: matches.map((m) => ({
        preferenceId: pref.id,
        rideId: m.rideId,
        score: m.score,
        reasonJson: {
          fromSeq: m.fromSeq,
          toSeq: m.toSeq,
          walkM: m.walkM,
          timeDiffMin: m.timeDiffMin,
          reasonBn: m.reasonBn,
          reasonEn: m.reasonEn,
        },
      })),
    });
  }

  await enqueueWorkerJob("match.compute", { preferenceId: pref.id });

  const rideMap = new Map(futureRides.map((r) => [r.id, r]));
  const enrichedMatches = matches.map((m) => {
    const r = rideMap.get(m.rideId);
    return {
      ...m,
      hostName: r?.host.name ?? "Host",
      routeNameBn: r?.route.nameBn ?? "",
      routeNameEn: r?.route.nameEn ?? "",
      departureAt: r?.departureAt ?? null,
      costPoisha: r?.costPoisha ?? 0,
    };
  });

  return NextResponse.json({
    preference: pref,
    matches: enrichedMatches,
  });
}
