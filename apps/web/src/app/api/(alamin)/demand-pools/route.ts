import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import {
  canJoinDemandPool,
  computePoolStatus,
  maskPoolContacts,
  splitCngFareEqual,
} from "@commutesync/core";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

const joinSchema = z.object({
  fromStopId: z.string().min(1),
  toStopId: z.string().min(1),
  dateStr: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeHHmm: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  womenOnly: z.boolean().default(false),
});

const patchSchema = z.object({
  action: z.enum(["ACCEPT", "LEAVE", "SPLIT_FARE"]),
  poolId: z.string().min(1),
  totalFarePoisha: z.number().int().min(100).optional(),
});

export async function GET(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const pools = await prisma.demandPool.findMany({
    where: { status: { in: ["COLLECTING", "PROPOSED", "ACTIVE"] } },
    include: {
      members: {
        include: {
          user: { select: { id: true, name: true, email: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  return NextResponse.json({
    pools: pools.map((p) => {
      const [dateStr, timeHHmm, womenFlag] = p.departureWindow.split("|");
      return {
        id: p.id,
        fromStopId: p.fromStopId,
        toStopId: p.toStopId,
        dateStr,
        timeHHmm,
        womenOnly: womenFlag === "1",
        status: p.status,
        memberCount: p.members.length,
        // Privacy rule: NEVER reveal name or phone unless status === "ACTIVE" (all confirmed)
        members: maskPoolContacts(
          p.status,
          p.members.map((m) => ({
            userId: m.userId,
            name: m.user.name,
            phone: m.user.email,
          }))
        ),
      };
    }),
  });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = joinSchema.safeParse(raw);
  if (!parsed.success || parsed.data.fromStopId === parsed.data.toStopId) {
    return apiError("INVALID_POOL_INPUT", "রুট, তারিখ ও সময় সঠিকভাবে দিন।", 400);
  }

  const { fromStopId, toStopId, dateStr, timeHHmm, womenOnly } = parsed.data;
  if (womenOnly && auth.user.gender !== "FEMALE") {
    return apiError("WOMEN_ONLY_RESTRICTED", "এই গ্রুপ শুধু নারীদের জন্য।", 403);
  }

  // Prevent user from joining two active pools at the same date/window
  const existingMembership = await prisma.demandMember.findFirst({
    where: {
      userId: auth.user.id,
      pool: {
        status: { in: ["COLLECTING", "PROPOSED", "ACTIVE"] },
        departureWindow: { startsWith: `${dateStr}|` },
      },
    },
  });
  if (existingMembership) {
    return apiError(
      "CONCURRENT_POOL",
      "একই তারিখে আপনার একটি সক্রিয় সিএনজি গ্রুপ ইতোমধ্যেই রয়েছে।",
      409
    );
  }

  const [blocks, openPools] = await Promise.all([
    prisma.block.findMany({
      where: { OR: [{ blockerId: auth.user.id }, { blockedId: auth.user.id }] },
    }),
    prisma.demandPool.findMany({
      where: { fromStopId, toStopId, status: { in: ["COLLECTING", "PROPOSED"] } },
      include: { members: true },
    }),
  ]);
  const blockedUserIds = blocks.map((b) =>
    b.blockerId === auth.user.id ? b.blockedId : b.blockerId
  );

  const matchingPool = openPools.find((p) => {
    const [pDate, pTime, pWomen] = p.departureWindow.split("|");
    return canJoinDemandPool(
      {
        userId: auth.user.id,
        fromStopId,
        toStopId,
        dateStr,
        timeHHmm,
        womenOnly,
        blockedUserIds,
      },
      {
        id: p.id,
        fromStopId: p.fromStopId,
        toStopId: p.toStopId,
        dateStr: pDate ?? "",
        timeHHmm: pTime ?? "08:00",
        womenOnly: pWomen === "1",
        status: p.status,
        memberUserIds: p.members.map((m) => m.userId),
      }
    );
  });

  if (matchingPool) {
    const nextCount = matchingPool.members.length + 1;
    const nextStatus = computePoolStatus(nextCount, false);
    await prisma.$transaction(async (tx) => {
      await tx.demandMember.create({
        data: { poolId: matchingPool.id, userId: auth.user.id },
      });
      await tx.demandPool.update({
        where: { id: matchingPool.id },
        data: { status: nextStatus },
      });
    });
    return NextResponse.json({ poolId: matchingPool.id, status: nextStatus }, { status: 201 });
  }

  const created = await prisma.demandPool.create({
    data: {
      fromStopId,
      toStopId,
      departureWindow: `${dateStr}|${timeHHmm}|${womenOnly ? "1" : "0"}`,
      status: "COLLECTING",
      members: { create: { userId: auth.user.id } },
    },
  });

  return NextResponse.json({ poolId: created.id, status: created.status }, { status: 201 });
}

export async function PATCH(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_POOL_ACTION", "সঠিক অ্যাকশন দিন।", 400);
  }

  const { action, poolId, totalFarePoisha } = parsed.data;
  const pool = await prisma.demandPool.findUnique({
    where: { id: poolId },
    include: { members: true },
  });
  if (!pool) return apiError("POOL_NOT_FOUND", "গ্রুপ পাওয়া যায়নি।", 404);

  if (action === "SPLIT_FARE") {
    const fare = totalFarePoisha ?? 0;
    const split = splitCngFareEqual(fare, pool.members.length);
    return NextResponse.json({ ...split, addedToMonthlyLedger: false });
  }

  if (action === "LEAVE") {
    await prisma.demandMember.deleteMany({
      where: { poolId, userId: auth.user.id },
    });
    const remaining = Math.max(0, pool.members.length - 1);
    const nextStatus = remaining < 2 ? "COLLECTING" : pool.status;
    await prisma.demandPool.update({
      where: { id: poolId },
      data: { status: nextStatus },
    });
    return NextResponse.json({ ok: true, status: nextStatus });
  }

  // ACCEPT
  await prisma.auditLog.create({
    data: {
      actorId: auth.user.id,
      action: "DEMAND_POOL_ACCEPT",
      entityType: "DEMAND_ACCEPT",
      entityId: `${poolId}:${auth.user.id}`,
    },
  });

  const acceptLogs = await prisma.auditLog.findMany({
    where: { entityType: "DEMAND_ACCEPT", entityId: { startsWith: `${poolId}:` } },
  });
  const acceptedSet = new Set(acceptLogs.map((l) => l.actorId));
  const allAccepted =
    pool.members.length >= 2 && pool.members.every((m) => acceptedSet.has(m.userId));

  const nextStatus = computePoolStatus(pool.members.length, allAccepted);
  await prisma.demandPool.update({
    where: { id: poolId },
    data: { status: nextStatus },
  });

  return NextResponse.json({ ok: true, status: nextStatus });
}
