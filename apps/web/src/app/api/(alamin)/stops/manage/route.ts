import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import { haversineMeters } from "@commutesync/core";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

const proposeStopSchema = z.object({
  nameEn: z.string().trim().min(2).max(80),
  nameBn: z.string().trim().min(2).max(80),
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
});

const editStopSchema = z.object({
  id: z.string().min(1),
  nameEn: z.string().trim().min(2).max(80).optional(),
  nameBn: z.string().trim().min(2).max(80).optional(),
  lat: z.number().min(-90).max(90).optional(),
  lng: z.number().min(-180).max(180).optional(),
  isApproved: z.boolean().optional(),
});

/**
 * A-09: User proposes a pickup point -> saved as isApproved: false.
 * If an existing stop is within 50m, returns that stop instead of creating a duplicate.
 */
export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = proposeStopSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_STOP", "স্টপের নাম ও স্থানাঙ্ক সঠিকভাবে দিন।", 400);
  }

  const { nameEn, nameBn, lat, lng } = parsed.data;
  const allStops = await prisma.stop.findMany({
    where: { lat: { not: null }, lng: { not: null } },
  });

  const nearby = allStops.find(
    (s) => s.lat !== null && s.lng !== null && haversineMeters(lat, lng, s.lat, s.lng) <= 50
  );

  if (nearby) {
    return NextResponse.json({
      duplicateNearby: true,
      existingStop: nearby,
      messageBn: "৫০ মিটারের মধ্যে একটি নির্ধারিত স্টপ রয়েছে; সেটিই দেখানো হচ্ছে।",
    });
  }

  const slug = nameEn
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);
  const code = `prop-${slug || "stop"}-${Date.now().toString(36)}`;

  const stop = await prisma.stop.create({
    data: {
      code,
      nameEn,
      nameBn,
      lat,
      lng,
      isApproved: false,
    },
  });

  return NextResponse.json({ duplicateNearby: false, stop }, { status: 201 });
}

export async function PATCH(req: Request) {
  const auth = await requireUser(req, ["MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = editStopSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_STOP_UPDATE", "স্টপ আপডেটের তথ্য সঠিক নয়।", 400);
  }

  const { id, nameEn, nameBn, lat, lng, isApproved } = parsed.data;
  const updated = await prisma.stop.update({
    where: { id },
    data: {
      ...(nameEn !== undefined ? { nameEn } : {}),
      ...(nameBn !== undefined ? { nameBn } : {}),
      ...(lat !== undefined ? { lat } : {}),
      ...(lng !== undefined ? { lng } : {}),
      ...(isApproved !== undefined ? { isApproved } : {}),
      ...(lat !== undefined && lng !== undefined
        ? { landmarkEn: "Verified on map", landmarkBn: "ম্যাপে যাচাইকৃত" }
        : {}),
    },
  });

  return NextResponse.json({ stop: updated });
}

export async function DELETE(req: Request) {
  const auth = await requireUser(req, ["MODERATOR"]);
  if ("response" in auth) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return apiError("MISSING_STOP_ID", "স্টপ আইডি প্রয়োজন।", 400);
  }

  const usedInFutureRide = await prisma.ride.findFirst({
    where: {
      status: "SCHEDULED",
      departureAt: { gt: new Date() },
      route: { stops: { some: { stopId: id } } },
    },
    select: { id: true },
  });

  if (usedInFutureRide) {
    const disabled = await prisma.stop.update({
      where: { id },
      data: { isApproved: false },
    });
    return NextResponse.json({
      deleted: false,
      softDisabled: true,
      stop: disabled,
      messageBn: "ভবিষ্যতের রাইডে ব্যবহৃত হওয়ায় স্টপটি মোছা হয়নি; নতুন ব্যবহারে বন্ধ করা হয়েছে।",
    });
  }

  await prisma.stop.delete({ where: { id } });
  return NextResponse.json({ deleted: true, softDisabled: false });
}
