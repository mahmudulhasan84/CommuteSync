import { NextResponse } from "next/server";
import { prisma } from "@commutesync/db";
import {
  apiError,
  enqueueWorkerJob,
  requireUser,
} from "@/features/alamin/server/api-helpers";
import { getPreviousDhakaMonth, isAuthorizedCronRequest } from "@commutesync/core";

export async function POST(req: Request) {
  const cronSecret = process.env.CRON_SECRET;
  const provided = req.headers.get("x-cron-secret");
  const hasExplicitUserHeader = Boolean(
    req.headers.get("x-user-email") || req.headers.get("x-user-id")
  );

  let authorized = isAuthorizedCronRequest(provided, cronSecret);

  if (!authorized && hasExplicitUserHeader) {
    const auth = await requireUser(req, ["MODERATOR"]);
    if ("response" in auth) return auth.response;
    authorized = true;
  }

  if (!authorized) {
    return apiError("UNAUTHORIZED_CRON", "অননুমোদিত ক্রন অনুরোধ (CRON_SECRET ভুল)।", 401);
  }

  const body = (await req.json().catch(() => ({}))) as { month?: string };
  const targetMonth = body.month ?? getPreviousDhakaMonth();

  await enqueueWorkerJob("cost.monthly", { month: targetMonth });

  // Also check current ledger count for quick response
  const statementCount = await prisma.monthlyStatement.count({
    where: { month: targetMonth },
  });

  return NextResponse.json(
    {
      ok: true,
      queuedMonth: targetMonth,
      existingStatements: statementCount,
    },
    { status: 202 }
  );
}
