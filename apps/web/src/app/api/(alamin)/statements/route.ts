import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import {
  computeMonthlyStatementsPure,
  toDhakaMonth,
} from "@commutesync/core";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

export interface SettlementMeta {
  month: string;
  payerId: string;
  hostId: string;
  amountPoisha: number;
  dueAt: string;
  paidAt: string | null;
  confirmedAt: string | null;
  txnRef: string | null;
}

const actionSchema = z.object({
  action: z.enum(["MARK_PAID", "CONFIRM_RECEIVED", "DISPUTE_NOT_RECEIVED"]),
  month: z.string().regex(/^\d{4}-\d{2}$/),
  payerId: z.string().min(1),
  hostId: z.string().min(1),
  txnRef: z.string().max(100).optional(),
});

export async function GET(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const currentMonth = toDhakaMonth(new Date());

  const [statements, settlementLogs, ledgerEntries] = await Promise.all([
    prisma.monthlyStatement.findMany({
      where: { userId: auth.user.id },
      orderBy: { month: "desc" },
    }),
    prisma.auditLog.findMany({
      where: {
        entityType: "SETTLEMENT",
        OR: [
          { entityId: { contains: `:${auth.user.id}:` } },
          { entityId: { endsWith: `:${auth.user.id}` } },
        ],
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.ledgerEntry.findMany({
      include: { ride: { select: { hostId: true, departureAt: true } } },
    }),
  ]);

  const currentMonthEntries = ledgerEntries.filter(
    (e) =>
      toDhakaMonth(e.ride.departureAt) === currentMonth &&
      (e.userId === auth.user.id || e.ride.hostId === auth.user.id)
  );

  const estimated = computeMonthlyStatementsPure(
    currentMonth,
    currentMonthEntries.map((e) => ({
      userId: e.userId,
      hostId: e.ride.hostId,
      amountPoisha: e.amountPoisha,
      type: e.type,
    }))
  );

  const myEstimate = estimated.statements.find((s) => s.userId === auth.user.id) ?? {
    userId: auth.user.id,
    month: currentMonth,
    totalPayablePoisha: 0,
    totalReceivablePoisha: 0,
    netPoisha: 0,
  };

  const settlements = settlementLogs.map((l) => l.metaJson as unknown as SettlementMeta);

  return NextResponse.json({
    currentMonth,
    estimatedCurrentMonth: myEstimate,
    statements,
    settlements,
  });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = actionSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_SETTLEMENT_ACTION", "পরিশোধের তথ্য সঠিক নয়।", 400);
  }

  const { action, month, payerId, hostId, txnRef } = parsed.data;
  const entityId = `${month}:${payerId}:${hostId}`;

  const log = await prisma.auditLog.findFirst({
    where: { entityType: "SETTLEMENT", entityId },
  });
  if (!log || !log.metaJson) {
    return apiError("SETTLEMENT_NOT_FOUND", "সংশ্লিষ্ট মাসিক হিসাব পাওয়া যায়নি।", 404);
  }

  const meta = log.metaJson as unknown as SettlementMeta;

  if (action === "MARK_PAID") {
    if (auth.user.id !== payerId) {
      return apiError("FORBIDDEN", "শুধু যাত্রী নিজের সারিতে 'দিয়েছি' চিহ্নিত করতে পারবেন।", 403);
    }
    const updatedMeta: SettlementMeta = {
      ...meta,
      paidAt: new Date().toISOString(),
      txnRef: txnRef ?? meta.txnRef ?? null,
    };
    await prisma.$transaction(async (tx) => {
      await tx.auditLog.update({
        where: { id: log.id },
        data: { metaJson: updatedMeta as object },
      });
      await tx.monthlyStatement.updateMany({
        where: { userId: payerId, month },
        data: { status: "PAID", paidAt: new Date() },
      });
    });
    return NextResponse.json({ ok: true, settlement: updatedMeta });
  }

  if (auth.user.id !== hostId) {
    return apiError("FORBIDDEN", "শুধু সংশ্লিষ্ট Host এটি নিশ্চিত বা বিরোধ করতে পারবেন।", 403);
  }

  if (action === "CONFIRM_RECEIVED") {
    const updatedMeta: SettlementMeta = {
      ...meta,
      confirmedAt: new Date().toISOString(),
    };
    await prisma.auditLog.update({
      where: { id: log.id },
      data: { metaJson: updatedMeta as object },
    });
    return NextResponse.json({ ok: true, settlement: updatedMeta });
  }

  // DISPUTE_NOT_RECEIVED -> clears paidAt and creates Report
  const disputedMeta: SettlementMeta = {
    ...meta,
    paidAt: null,
  };
  await prisma.$transaction(async (tx) => {
    await tx.auditLog.update({
      where: { id: log.id },
      data: { metaJson: disputedMeta as object },
    });
    await tx.monthlyStatement.updateMany({
      where: { userId: payerId, month },
      data: { status: "DISPUTED", paidAt: null },
    });
    await tx.report.create({
      data: {
        reporterId: hostId,
        targetUserId: payerId,
        reason: "PAYMENT_DISPUTE",
        details: `${month} মাসের পরিশোধ Host পাননি বলে বিরোধ করেছেন।`,
      },
    });
  });

  return NextResponse.json({ ok: true, settlement: disputedMeta });
}
