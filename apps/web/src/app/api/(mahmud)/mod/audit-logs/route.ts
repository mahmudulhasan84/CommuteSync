import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

/**
 * H-06: Read-only audit log endpoint.
 * Intentionally provides NO edit or delete API.
 */
export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");
    const logs = await prisma.auditLog.findMany({
      where: {
        actor: {
          memberships: { some: { institutionId: ctx.institutionId } },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
      include: {
        actor: { select: { id: true, name: true, email: true } },
      },
    });
    return jsonOk({ logs });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
