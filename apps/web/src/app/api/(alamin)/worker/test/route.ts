import { NextResponse } from "next/server";
import { prisma } from "@commutesync/db";
import { apiError, enqueueWorkerJob, requireUser } from "@/features/alamin/server/api-helpers";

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

  let recentJobs: Array<{
    id: string;
    name: string;
    state: string;
    created_on: Date;
    completed_on: Date | null;
    retry_count: number;
  }> = [];

  try {
    recentJobs = await prisma.$queryRaw`
      SELECT id::text, name, state::text, created_on, completed_on, retry_count
      FROM pgboss.job
      ORDER BY created_on DESC
      LIMIT 10
    `;
  } catch {
    // pgboss schema may not exist before first job or worker start
    recentJobs = [];
  }

  return NextResponse.json({
    workerHealthy,
    recentJobs,
  });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["MODERATOR"]);
  if ("response" in auth) return auth.response;

  try {
    const body = (await req.json().catch(() => ({}))) as { simulateFail?: boolean };
    const result = await enqueueWorkerJob("test.ping", {
      source: "web-ui",
      simulateFail: Boolean(body.simulateFail),
      requestedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      {
        ok: true,
        ...result,
      },
      { status: 202 }
    );
  } catch (err) {
    console.error("[api/worker/test] error:", err);
    return apiError("JOB_ENQUEUE_FAILED", "টেস্ট জব পাঠানো যায়নি।", 500);
  }
}
