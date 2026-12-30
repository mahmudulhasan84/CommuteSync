/**
 * Spec-named shared contract stubs.
 * Alamin's real implementations (A-03, A-04, A-07, A-12) replace:
 * - quoteMaxShare (default: 0)
 * - hasOverdue (default: false)
 * - reliabilityOf (default: 0.8)
 */

export async function quoteMaxShare(
  _rideId: string,
  _fromSeq: number,
  _toSeq: number
): Promise<number> {
  return 0;
}

export async function hasOverdue(_userId: string): Promise<boolean> {
  return false;
}

export async function reliabilityOf(_userId: string): Promise<number> {
  return 0.8;
}

export async function isBlocked(
  _userA: string,
  _userB: string
): Promise<boolean> {
  return false;
}

export async function createNotification(
  userId: string,
  type: string,
  _data: Record<string, unknown>
): Promise<{ queued: boolean }> {
  if (process.env.NODE_ENV !== "production") {
    console.info("[stub:createNotification]", type, userId);
  }
  return { queued: true };
}
