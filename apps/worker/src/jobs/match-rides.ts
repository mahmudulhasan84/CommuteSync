import type { PrismaClient } from "@prisma/client";
import {
  DEFAULT_ACTIVE_WEEKDAYS,
  loadHostReliabilityMap,
  matchRidesPure,
  type MatchRideInput,
} from "@commutesync/core";

export function parsePreferenceWindow(raw: string): {
  preferredTime: string;
  flexMinutes: number;
  maxWalkM: number;
  days: number[];
} {
  const [timePart, flexPart, walkPart, daysPart] = raw.split("|");
  const preferredTime = /^\d{2}:\d{2}$/.test(timePart ?? "") ? timePart! : "08:00";
  const flexMinutes = flexPart ? Math.max(0, Number(flexPart) || 0) : 15;
  const maxWalkM = walkPart ? Math.max(0, Number(walkPart) || 0) : 500;
  const days = daysPart
    ? daysPart
        .split(",")
        .map(Number)
        .filter((n) => Number.isInteger(n) && n >= 0 && n <= 6)
    : [...DEFAULT_ACTIVE_WEEKDAYS];

  return { preferredTime, flexMinutes, maxWalkM, days };
}

export async function computeMatchesForPreference(
  prisma: PrismaClient,
  preferenceId: string
): Promise<{ matched: number }> {
  const pref = await prisma.commutePreference.findUnique({
    where: { id: preferenceId },
    include: {
      user: {
        include: {
          memberships: true,
        },
      },
    },
  });

  if (!pref || !pref.user.memberships[0]) {
    return { matched: 0 };
  }

  const institutionId = pref.user.memberships[0].institutionId;
  const blocks = await prisma.block.findMany({
    where: { OR: [{ blockerId: pref.userId }, { blockedId: pref.userId }] },
  });
  const blockedUserIds = blocks.map((b) =>
    b.blockerId === pref.userId ? b.blockedId : b.blockerId
  );

  const { preferredTime, flexMinutes, maxWalkM, days } = parsePreferenceWindow(
    pref.departureWindow
  );

  const now = new Date();
  const futureRides = await prisma.ride.findMany({
    where: {
      status: "SCHEDULED",
      departureAt: { gt: now },
      host: {
        memberships: { some: { institutionId } },
      },
    },
    include: {
      host: { include: { memberships: true } },
      route: {
        include: {
          stops: {
            orderBy: { seq: "asc" },
            include: { stop: true },
          },
        },
      },
      segments: true,
    },
  });

  const reliabilityMap = await loadHostReliabilityMap(
    prisma,
    futureRides.map((r) => r.hostId)
  );

  const rideInputs: MatchRideInput[] = futureRides.map((r) => ({
    rideId: r.id,
    hostId: r.hostId,
    institutionId: r.host.memberships[0]?.institutionId ?? institutionId,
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
      userId: pref.userId,
      institutionId,
      gender: pref.user.gender,
      fromStopId: pref.fromStopId,
      toStopId: pref.toStopId,
      days,
      preferredTime,
      flexMinutes,
      maxWalkM,
      blockedUserIds,
    },
    rideInputs,
    now
  );

  await prisma.$transaction(async (tx) => {
    await tx.matchResult.deleteMany({ where: { preferenceId: pref.id } });
    if (matches.length > 0) {
      await tx.matchResult.createMany({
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
  });

  return { matched: matches.length };
}
