export interface ReliabilityEventInput {
  id: string;
  rideId?: string | null;
  type: "ON_TIME" | "LATE_CANCEL" | "NO_SHOW" | "EARLY_CANCEL" | string;
  excluded?: boolean;
  createdAt: Date;
  note?: string | null;
}

export interface ReliabilitySummary {
  score: number; // 0..1
  isNewMember: boolean;
  badgeBn: string | null;
  countableTotal: number;
  completedCount: number;
  lateCancelCount: number;
  noShowCount: number;
  excludedCount: number;
}

/**
 * A-12 pure reliability calculation:
 * - Excludes events marked `excluded: true` and `EARLY_CANCEL` (>2h before departure).
 * - Uses last 20 countable events; score = ON_TIME / total.
 * - If fewer than 5 countable events -> 0.8 and "নতুন সদস্য" badge.
 */
export function computeReliabilitySummary(
  events: ReliabilityEventInput[]
): ReliabilitySummary {
  const ordered = [...events].sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );

  const excludedCount = ordered.filter((e) => e.excluded).length;
  const countable = ordered
    .filter((e) => !e.excluded && e.type !== "EARLY_CANCEL")
    .slice(0, 20);

  const completedCount = countable.filter(
    (e) => e.type === "ON_TIME" || e.type === "COMPLETED"
  ).length;
  const lateCancelCount = countable.filter(
    (e) => e.type === "LATE_CANCEL" || e.type === "HOST_LATE_CANCEL"
  ).length;
  const noShowCount = countable.filter((e) => e.type === "NO_SHOW").length;
  const countableTotal = countable.length;

  if (countableTotal < 5) {
    return {
      score: 0.8,
      isNewMember: true,
      badgeBn: "নতুন সদস্য",
      countableTotal,
      completedCount,
      lateCancelCount,
      noShowCount,
      excludedCount,
    };
  }

  return {
    score: Number((completedCount / countableTotal).toFixed(4)),
    isNewMember: false,
    badgeBn: null,
    countableTotal,
    completedCount,
    lateCancelCount,
    noShowCount,
    excludedCount,
  };
}

/**
 * Shared contract (A-12): Returns 0..1 reliability score for route matching.
 */
export function reliabilityOf(events: ReliabilityEventInput[]): number {
  return computeReliabilitySummary(events).score;
}

interface ReliabilityPrismaReader {
  reliabilityEvent: {
    findMany: (args: {
      where: { userId: { in: string[] } };
      orderBy: { createdAt: "desc" };
    }) => Promise<Array<{ id: string; userId: string; rideId: string | null; type: string; createdAt: Date; note: string | null }>>;
  };
  auditLog: {
    findMany: (args: {
      where: { entityType: string };
      select: { entityId: true };
    }) => Promise<Array<{ entityId: string }>>;
  };
}

/**
 * Loads live reliabilityOf(host) (0..1) for a batch of hostIds using
 * ReliabilityEvent + RELIABILITY_EXCLUSION audit logs.
 */
export async function loadHostReliabilityMap(
  db: unknown,
  hostIds: string[]
): Promise<Map<string, number>> {
  const uniqueIds = [...new Set(hostIds)];
  const map = new Map<string, number>();
  if (uniqueIds.length === 0) return map;

  const client = db as ReliabilityPrismaReader;
  const [events, exclusions] = await Promise.all([
    client.reliabilityEvent.findMany({
      where: { userId: { in: uniqueIds } },
      orderBy: { createdAt: "desc" },
    }),
    client.auditLog.findMany({
      where: { entityType: "RELIABILITY_EXCLUSION" },
      select: { entityId: true },
    }),
  ]);

  const excludedSet = new Set(exclusions.map((e) => e.entityId));
  const grouped = new Map<string, ReliabilityEventInput[]>();

  for (const ev of events) {
    const list = grouped.get(ev.userId) ?? [];
    list.push({
      id: ev.id,
      rideId: ev.rideId,
      type: ev.type,
      excluded: excludedSet.has(ev.id),
      createdAt: ev.createdAt,
      note: ev.note,
    });
    grouped.set(ev.userId, list);
  }

  for (const hostId of uniqueIds) {
    map.set(hostId, reliabilityOf(grouped.get(hostId) ?? []));
  }

  return map;
}
