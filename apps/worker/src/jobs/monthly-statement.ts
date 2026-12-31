import type { PrismaClient } from "@prisma/client";
import {
  computeMonthlyStatementsPure,
  computeStatementDueAt,
  getPreviousDhakaMonth,
  toDhakaMonth,
} from "@commutesync/core";

export async function generateMonthlyStatementsInDb(
  prisma: PrismaClient,
  targetMonth?: string,
  nowUtc: Date = new Date()
): Promise<{ month: string; statementsCreated: number; settlementsCreated: number }> {
  const month = targetMonth ?? getPreviousDhakaMonth(nowUtc);
  const currentMonth = toDhakaMonth(nowUtc);
  if (month >= currentMonth && !targetMonth) {
    return { month, statementsCreated: 0, settlementsCreated: 0 };
  }

  const allEntries = await prisma.ledgerEntry.findMany({
    include: {
      ride: { select: { hostId: true, departureAt: true } },
    },
  });

  const monthEntries = allEntries.filter(
    (e) => toDhakaMonth(e.ride.departureAt) === month
  );

  const { settlements, statements } = computeMonthlyStatementsPure(
    month,
    monthEntries.map((e) => ({
      userId: e.userId,
      hostId: e.ride.hostId,
      amountPoisha: e.amountPoisha,
      type: e.type,
    }))
  );

  const issuedAt = nowUtc;
  const dueAt = computeStatementDueAt(issuedAt);

  let statementsCreated = 0;
  let settlementsCreated = 0;

  for (const st of statements) {
    const existing = await prisma.monthlyStatement.findUnique({
      where: { userId_month: { userId: st.userId, month } },
      select: { id: true },
    });
    if (existing) continue;

    await prisma.monthlyStatement.create({
      data: {
        userId: st.userId,
        month,
        totalPoisha: st.totalPayablePoisha,
        status: st.totalPayablePoisha > 0 ? "UNPAID" : "PAID",
        dueAt,
      },
    });
    statementsCreated++;
  }

  for (const s of settlements) {
    const entityId = `${month}:${s.payerId}:${s.hostId}`;
    const existingAudit = await prisma.auditLog.findFirst({
      where: { entityType: "SETTLEMENT", entityId },
      select: { id: true },
    });
    if (existingAudit) continue;

    await prisma.auditLog.create({
      data: {
        actorId: s.payerId,
        action: "SETTLEMENT_ISSUED",
        entityType: "SETTLEMENT",
        entityId,
        metaJson: {
          month,
          payerId: s.payerId,
          hostId: s.hostId,
          amountPoisha: s.amountPoisha,
          dueAt: dueAt.toISOString(),
          paidAt: null,
          confirmedAt: null,
          txnRef: null,
        },
      },
    });
    settlementsCreated++;
  }

  return { month, statementsCreated, settlementsCreated };
}
