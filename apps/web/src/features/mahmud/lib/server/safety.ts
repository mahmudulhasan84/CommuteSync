import { prisma } from "@commutesync/db";

/**
 * H-13 bidirectional block check.
 * If either user has blocked the other, match & booking must be denied silently.
 */
export async function isBlockedDb(userA: string, userB: string): Promise<boolean> {
  const existing = await prisma.block.findFirst({
    where: {
      OR: [
        { blockerId: userA, blockedId: userB },
        { blockerId: userB, blockedId: userA },
      ],
    },
    select: { id: true },
  });
  return Boolean(existing);
}

/**
 * Shared contract implementation for Alamin's matcher (A-03).
 */
export async function getSafetyExclusionsDb(userId: string): Promise<{
  blockedUserIds: string[];
  onlyWomenOnly: boolean;
}> {
  const [blocks, user] = await Promise.all([
    prisma.block.findMany({
      where: {
        OR: [{ blockerId: userId }, { blockedId: userId }],
      },
      select: { blockerId: true, blockedId: true },
    }),
    prisma.user.findUnique({
      where: { id: userId },
      select: { gender: true },
    }),
  ]);

  const ids = new Set<string>();
  for (const row of blocks) {
    ids.add(row.blockerId === userId ? row.blockedId : row.blockerId);
  }

  return {
    blockedUserIds: [...ids],
    onlyWomenOnly: user?.gender === "FEMALE",
  };
}
