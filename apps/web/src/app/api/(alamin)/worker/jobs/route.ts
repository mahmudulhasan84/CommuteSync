import { NextResponse } from "next/server";
import { prisma } from "@commutesync/db";
import { sanitizeJobError } from "@commutesync/core";
import { requireUser } from "@/features/alamin/server/api-helpers";

export async function GET(req: Request) {
  const auth = await requireUser(req, ["MODERATOR"]);
  if ("response" in auth) return auth.response;

  let workerHealthy = false;
  const wakeUrl = process.env.WORKER_WAKE_URL ?? "http://localhost:4000/wake";
  const healthUrl = wakeUrl.replace(/\/wake$/, "/health");

  try {
    const res = await fetch(healthUrl, { signal: AbortSignal.timeout(1500) });
    workerHealthy = res.ok;
  } catch {
    workerHealthy = false;
  }

  let jobs: Array<{
    id: string;
    name: string;
    state: string;
    retry_count: number;
    created_on: Date;
    started_on: Date | null;
    completed_on: Date | null;
    output: unknown;
  }> = [];

  try {
    jobs = await prisma.$queryRaw`
      SELECT id::text, name, state::text, retry_count, created_on, started_on, completed_on, output
      FROM pgboss.job
      ORDER BY created_on DESC
      LIMIT 20
    `;
  } catch {
    jobs = [];
  }

  return NextResponse.json({
    workerHealthy,
    jobs: jobs.slice(0, 20).map((j) => ({
      id: j.id,
      name: j.name,
      state: j.state,
      retryCount: j.retry_count,
      createdAt: j.created_on,
      startedAt: j.started_on,
      completedAt: j.completed_on,
      errorReason: j.state === "failed" ? sanitizeJobError(j.output) : null,
    })),
  });
}
