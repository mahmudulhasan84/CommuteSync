import {
  DHAKA_UTC_OFFSET_MINUTES,
  OVERDUE_STATEMENT_DAYS,
} from "./constants.js";

export function toDhakaMonth(utcDate: Date): string {
  const dhaka = new Date(utcDate.getTime() + DHAKA_UTC_OFFSET_MINUTES * 60 * 1000);
  const y = dhaka.getUTCFullYear();
  const m = String(dhaka.getUTCMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

export function getPreviousDhakaMonth(nowUtc: Date = new Date()): string {
  const dhaka = new Date(nowUtc.getTime() + DHAKA_UTC_OFFSET_MINUTES * 60 * 1000);
  const prev = new Date(Date.UTC(dhaka.getUTCFullYear(), dhaka.getUTCMonth() - 1, 1));
  const y = prev.getUTCFullYear();
  const m = String(prev.getUTCMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

export function computeStatementDueAt(issuedAt: Date): Date {
  return new Date(issuedAt.getTime() + OVERDUE_STATEMENT_DAYS * 24 * 60 * 60 * 1000);
}

export function isAuthorizedCronRequest(
  providedSecret: string | null,
  expectedSecret: string | undefined
): boolean {
  if (!expectedSecret) return false;
  return providedSecret === expectedSecret;
}

export function isOverdueItem(
  item: { paidAt: Date | string | null; dueAt: Date | string; amountPoisha?: number },
  nowUtc: Date = new Date()
): boolean {
  if (item.paidAt !== null && item.paidAt !== undefined) return false;
  if (item.amountPoisha !== undefined && item.amountPoisha <= 0) return false;
  const due = item.dueAt instanceof Date ? item.dueAt : new Date(item.dueAt);
  return due.getTime() < nowUtc.getTime();
}

export interface MonthlyLedgerInput {
  userId: string;
  hostId: string;
  amountPoisha: number; // negative = rider owes
  type: string;
}

export interface PlannedSettlementPair {
  month: string;
  payerId: string;
  hostId: string;
  amountPoisha: number;
}

export interface PlannedUserStatement {
  userId: string;
  month: string;
  totalPayablePoisha: number;
  totalReceivablePoisha: number;
  netPoisha: number; // positive = owes, negative/zero = receivable or settled
}

export function computeMonthlyStatementsPure(
  month: string,
  entries: MonthlyLedgerInput[]
): {
  settlements: PlannedSettlementPair[];
  statements: PlannedUserStatement[];
} {
  const pairTotals = new Map<string, number>();
  const userPayable = new Map<string, number>();
  const userReceivable = new Map<string, number>();

  for (const e of entries) {
    // Only rider-side charges (userId !== hostId) form payer->host settlement pairs
    if (e.userId === e.hostId) continue;
    const owed = -e.amountPoisha; // negative amountPoisha => positive owed
    const key = `${e.userId}::${e.hostId}`;
    pairTotals.set(key, (pairTotals.get(key) ?? 0) + owed);
  }

  const settlements: PlannedSettlementPair[] = [];
  for (const [key, amount] of pairTotals.entries()) {
    if (amount <= 0) continue;
    const [payerId, hostId] = key.split("::");
    settlements.push({ month, payerId, hostId, amountPoisha: amount });
    userPayable.set(payerId, (userPayable.get(payerId) ?? 0) + amount);
    userReceivable.set(hostId, (userReceivable.get(hostId) ?? 0) + amount);
  }

  const allUserIds = new Set([...userPayable.keys(), ...userReceivable.keys()]);
  const statements: PlannedUserStatement[] = [];
  for (const userId of allUserIds) {
    const payable = userPayable.get(userId) ?? 0;
    const receivable = userReceivable.get(userId) ?? 0;
    statements.push({
      userId,
      month,
      totalPayablePoisha: payable,
      totalReceivablePoisha: receivable,
      netPoisha: payable,
    });
  }

  return { settlements, statements };
}
