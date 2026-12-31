import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import { computeReliabilitySummary } from "@commutesync/core";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

const appealSchema = z.object({
  eventId: z.string().min(1),
  appealText: z.string().trim().min(5).max(300),
});

const excludeSchema = z.object({
  eventId: z.string().min(1),
  reason: z.string().trim().min(3).max(200),
});

async function recordUniqueReliabilityEvent(params: {
  userId: string;
  rideId: string;
  type: "ON_TIME" | "LATE_CANCEL" | "NO_SHOW";
  delta: number;
  note?: string;
}) {
  const existing = await prisma.reliabilityEvent.findFirst({
    where: {
      userId: params.userId,
      rideId: params.rideId,
      type: params.type,
    },
  });
  if (existing) return existing;

  return prisma.reliabilityEvent.create({
    data: {
      userId: params.userId,
      rideId: params.rideId,
      type: params.type,
      delta: params.delta,
      note: params.note,
    },
  });
}

export async function GET(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const [events, exclusions, appeals] = await Promise.all([
    prisma.reliabilityEvent.findMany({
      where: { userId: auth.user.id },
      include: { ride: { include: { route: true } } },
      orderBy: { createdAt: "desc" },
    }),
    prisma.auditLog.findMany({
      where: { entityType: "RELIABILITY_EXCLUSION" },
    }),
    prisma.auditLog.findMany({
      where: { entityType: "RELIABILITY_APPEAL", actorId: auth.user.id },
    }),
  ]);

  const excludedSet = new Set(exclusions.map((e) => e.entityId));
  const appealMap = new Map(
    appeals.map((a) => [a.entityId, (a.metaJson as { appealText?: string } | null)?.appealText ?? null])
  );

  const enriched = events.map((ev) => ({
    id: ev.id,
    rideId: ev.rideId,
    routeNameBn: ev.ride?.route.nameBn ?? "অনির্ধারিত রুট",
    routeNameEn: ev.ride?.route.nameEn ?? "Unknown route",
    type: ev.type,
    excluded: excludedSet.has(ev.id),
    appealText: appealMap.get(ev.id) ?? null,
    note: ev.note,
    createdAt: ev.createdAt,
  }));

  const summary = computeReliabilitySummary(enriched);

  return NextResponse.json({
    summary,
    events: enriched,
  });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = appealSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_APPEAL", "আপিলের কারণ কমপক্ষে ৫ অক্ষরে লিখুন।", 400);
  }

  const ev = await prisma.reliabilityEvent.findUnique({
    where: { id: parsed.data.eventId },
  });
  if (!ev || ev.userId !== auth.user.id) {
    return apiError("FORBIDDEN", "এই রেকর্ডে আপিল করার অনুমতি নেই।", 403);
  }

  await prisma.auditLog.create({
    data: {
      actorId: auth.user.id,
      action: "RELIABILITY_APPEAL_SUBMITTED",
      entityType: "RELIABILITY_APPEAL",
      entityId: ev.id,
      metaJson: { appealText: parsed.data.appealText },
    },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}

export async function PATCH(req: Request) {
  const auth = await requireUser(req, ["MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = excludeSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_EXCLUDE", "বাদ দেওয়ার কারণ উল্লেখ করুন।", 400);
  }

  await prisma.auditLog.create({
    data: {
      actorId: auth.user.id,
      action: "RELIABILITY_EVENT_EXCLUDED",
      entityType: "RELIABILITY_EXCLUSION",
      entityId: parsed.data.eventId,
      metaJson: { reason: parsed.data.reason },
    },
  });

  return NextResponse.json({ ok: true, excluded: true });
}
