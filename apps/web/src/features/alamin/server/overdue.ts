import { prisma } from "@commutesync/db";
import { isOverdueItem } from "@commutesync/core";

/**
 * Shared contract (A-07): True if user has any unpaid statement/settlement past dueAt.
 * Note: Never blocks existing ACCEPTED bookings, Host rides, SOS, or cancellations.
 */
export async function hasOverdue(
  userId: string,
  nowUtc: Date = new Date()
): Promise<boolean> {
  const unpaidStatements = await prisma.monthlyStatement.findMany({
    where: {
      userId,
      paidAt: null,
      totalPoisha: { gt: 0 },
      dueAt: { lt: nowUtc },
    },
    select: { id: true, dueAt: true, paidAt: true, totalPoisha: true },
  });

  if (unpaidStatements.length > 0) {
    return true;
  }

  const settlementLogs = await prisma.auditLog.findMany({
    where: {
      entityType: "SETTLEMENT",
      entityId: { contains: `:${userId}:` },
    },
  });

  return settlementLogs.some((log) => {
    const meta = log.metaJson as {
      payerId?: string;
      paidAt?: string | null;
      dueAt?: string;
      amountPoisha?: number;
    } | null;
    if (!meta || meta.payerId !== userId || !meta.dueAt) return false;
    return isOverdueItem(
      {
        paidAt: meta.paidAt ?? null,
        dueAt: meta.dueAt,
        amountPoisha: meta.amountPoisha,
      },
      nowUtc
    );
  });
}

export const hasOverdueStatement = hasOverdue;
