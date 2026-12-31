import type { PrismaClient } from "@prisma/client";
import { DHAKA_UTC_OFFSET_MINUTES } from "@commutesync/core";

export function parsePoolDepartureWindow(raw: string): {
  dateStr: string;
  timeHHmm: string;
  womenOnly: boolean;
} {
  const [dateStr = "2026-01-01", timeHHmm = "08:00", womenFlag = "0"] = raw.split("|");
  return { dateStr, timeHHmm, womenOnly: womenFlag === "1" };
}

export async function closeExpiredDemandPools(
  prisma: PrismaClient,
  nowUtc: Date = new Date()
): Promise<{ closed: number }> {
  const openPools = await prisma.demandPool.findMany({
    where: { status: { in: ["COLLECTING", "PROPOSED"] } },
  });

  const offsetMs = DHAKA_UTC_OFFSET_MINUTES * 60 * 1000;
  let closed = 0;

  for (const pool of openPools) {
    const { dateStr, timeHHmm } = parsePoolDepartureWindow(pool.departureWindow);
    const [y, m, d] = dateStr.split("-").map(Number);
    const [hh, mm] = timeHHmm.split(":").map(Number);
    if (!y || !m || !d) continue;
    const departUtcMs = Date.UTC(y, m - 1, d, hh || 0, mm || 0, 0, 0) - offsetMs;
    if (departUtcMs < nowUtc.getTime()) {
      await prisma.demandPool.update({
        where: { id: pool.id },
        data: { status: "CLOSED" },
      });
      closed++;
    }
  }

  return { closed };
}
