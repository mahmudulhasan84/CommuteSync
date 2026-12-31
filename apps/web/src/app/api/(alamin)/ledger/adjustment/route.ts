import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

const adjustmentSchema = z.object({
  rideId: z.string().min(1),
  userId: z.string().min(1),
  amountPoisha: z.number().int().refine((v) => v !== 0),
  reason: z.string().trim().min(5).max(300),
});

export async function POST(req: Request) {
  const auth = await requireUser(req, ["MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = adjustmentSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError(
      "INVALID_ADJUSTMENT",
      "সমন্বয়ের জন্য সঠিক রাইড, ব্যবহারকারী, পরিমাণ ও কারণ দিন।",
      400
    );
  }

  const { rideId, userId, amountPoisha, reason } = parsed.data;

  const entry = await prisma.ledgerEntry.upsert({
    where: {
      rideId_userId_type: {
        rideId,
        userId,
        type: "ADJUSTMENT",
      },
    },
    update: {}, // Immutable: never overwrite existing adjustment
    create: {
      rideId,
      userId,
      type: "ADJUSTMENT",
      amountPoisha,
      note: `[সমন্বয়] ${reason}`,
    },
  });

  return NextResponse.json({ entry }, { status: 201 });
}
