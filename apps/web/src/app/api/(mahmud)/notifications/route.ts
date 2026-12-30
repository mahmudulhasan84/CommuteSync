import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser(undefined, { requireVerified: false });
    const notifications = await prisma.notification.findMany({
      where: { userId: ctx.userId },
      orderBy: { createdAt: "desc" },
      take: 40,
    });
    return jsonOk({ notifications });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function PATCH(req: Request) {
  try {
    const ctx = await requireUser(undefined, { requireVerified: false });
    const body = (await req.json()) as { id?: string; markAll?: boolean };

    if (body.markAll) {
      await prisma.notification.updateMany({
        where: { userId: ctx.userId, readAt: null },
        data: { readAt: new Date() },
      });
      return jsonOk({ updated: true });
    }

    if (!body.id) {
      return jsonError(422, "ID_REQUIRED", "নোটিফিকেশন ID দাও।");
    }

    const updated = await prisma.notification.updateMany({
      where: { id: body.id, userId: ctx.userId },
      data: { readAt: new Date() },
    });
    if (updated.count === 0) {
      return jsonError(404, "NOT_FOUND", "নোটিফিকেশনটি পাওয়া যায়নি।");
    }

    return jsonOk({ updated: true });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
