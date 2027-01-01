import { PgBoss } from "pg-boss";
import { prisma } from "@commutesync/db";
import {
  generateAllActiveRides,
  generateRidesForTemplate,
} from "./jobs/generate-rides.js";
import { computeMatchesForPreference } from "./jobs/match-rides.js";
import { settleRideInDb } from "./jobs/settle-ride.js";
import { generateMonthlyStatementsInDb } from "./jobs/monthly-statement.js";
import { closeExpiredDemandPools } from "./jobs/demand-pool.js";

export const DEFAULT_JOB_OPTIONS = {
  retryLimit: 3,
  retryBackoff: true,
  retryDelay: 5,
} as const;

export const SUPPORTED_QUEUES = [
  "test.ping",
  "rides.generate7d",
  "match.compute",
  "ride.settle",
  "cost.monthly",
  "demand.aggregate",
] as const;

export type SupportedQueue = (typeof SUPPORTED_QUEUES)[number];

let bossInstance: PgBoss | null = null;

export function getWorkerConnectionString(): string {
  const conn = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
  if (!conn) {
    throw new Error("DIRECT_URL or DATABASE_URL must be configured for pg-boss worker.");
  }
  return conn;
}

export async function createAndStartBoss(): Promise<PgBoss> {
  if (bossInstance) return bossInstance;

  const boss = new PgBoss({
    connectionString: getWorkerConnectionString(),
    application_name: "commutesync-worker",
  });

  boss.on("error", (err) => {
    console.error("[worker:pg-boss] error:", err);
  });

  await boss.start();

  for (const queue of SUPPORTED_QUEUES) {
    await boss.createQueue(queue);
  }

  await boss.work("test.ping", async (jobs) => {
    for (const job of jobs) {
      const data = (job.data ?? {}) as Record<string, unknown>;
      if (data.simulateFail === true) {
        throw new Error("Simulated test.ping failure for retry verification");
      }
      console.info(`[worker:test.ping] processed job ${job.id}`, data);
    }
  });

  await boss.work("rides.generate7d", async (jobs) => {
    for (const job of jobs) {
      const data = (job.data ?? {}) as { templateId?: string };
      if (data.templateId) {
        const res = await generateRidesForTemplate(prisma, data.templateId);
        console.info(`[worker:rides.generate7d] template=${data.templateId}`, res);
      } else {
        const res = await generateAllActiveRides(prisma);
        console.info("[worker:rides.generate7d] all templates", res);
      }
    }
  });

  // Daily 7-day ride generation at 00:05 Asia/Dhaka (18:05 UTC)
  await boss.schedule("rides.generate7d", "5 18 * * *", {}, DEFAULT_JOB_OPTIONS);

  await boss.work("match.compute", async (jobs) => {
    for (const job of jobs) {
      const data = (job.data ?? {}) as { preferenceId?: string };
      if (data.preferenceId) {
        const res = await computeMatchesForPreference(prisma, data.preferenceId);
        console.info(`[worker:match.compute] pref=${data.preferenceId}`, res);
      }
    }
  });

  await boss.work("ride.settle", async (jobs) => {
    for (const job of jobs) {
      const data = (job.data ?? {}) as { rideId?: string };
      if (data.rideId) {
        const res = await settleRideInDb(prisma, data.rideId);
        console.info(`[worker:ride.settle] ride=${data.rideId}`, res);
      }
    }
  });

  await boss.work("cost.monthly", async (jobs) => {
    for (const job of jobs) {
      const data = (job.data ?? {}) as { month?: string };
      const res = await generateMonthlyStatementsInDb(prisma, data.month);
      console.info("[worker:cost.monthly]", res);
    }
  });

  // Monthly statement cron on 1st of month at 00:15 Asia/Dhaka (18:15 UTC on last day)
  await boss.schedule("cost.monthly", "15 18 1 * *", {}, DEFAULT_JOB_OPTIONS);

  await boss.work("demand.aggregate", async () => {
    const res = await closeExpiredDemandPools(prisma);
    console.info("[worker:demand.aggregate]", res);
  });

  bossInstance = boss;
  return boss;
}

export async function enqueueJob(
  boss: PgBoss,
  queue: string,
  data: Record<string, unknown>
): Promise<string | null> {
  await boss.createQueue(queue);
  return boss.send(queue, data, DEFAULT_JOB_OPTIONS);
}

export async function stopBoss(): Promise<void> {
  if (!bossInstance) return;
  await bossInstance.stop({ graceful: true, timeout: 10_000 });
  bossInstance = null;
}
