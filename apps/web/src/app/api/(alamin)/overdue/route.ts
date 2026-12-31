import { NextResponse } from "next/server";
import { prisma } from "@commutesync/db";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";
import { hasOverdue } from "@/features/alamin/server/overdue";

export async function GET(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const overdue = await hasOverdue(auth.user.id);
  const unpaid = overdue
    ? await prisma.monthlyStatement.findFirst({
        where: { userId: auth.user.id, paidAt: null, dueAt: { lt: new Date() } },
        orderBy: { dueAt: "asc" },
      })
    : null;

  return NextResponse.json({
    overdue,
    overdueAmountPoisha: unpaid?.totalPoisha ?? 0,
    dueAt: unpaid?.dueAt ?? null,
  });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["PASSENGER", "HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const overdue = await hasOverdue(auth.user.id);
  if (overdue) {
    return apiError(
      "OVERDUE_BLOCKED",
      "আপনার বকেয়া পরিশোধের সময় পার হয়েছে। নতুন বুকিং ও ওয়েটলিস্ট বন্ধ আছে; পরিশোধ করে 'দিয়েছি' চাপুন।",
      403
    );
  }

  return NextResponse.json({ ok: true, canBook: true });
}
