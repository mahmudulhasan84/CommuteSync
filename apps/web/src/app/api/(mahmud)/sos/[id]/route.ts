import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

/**
 * H-12: Moderator status update for an SOS alert (ACKNOWLEDGED / RESOLVED).
 * Strictly scoped to moderator's institution and recorded in AuditLog.
 */
export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("MODERATOR");
    const { id } = await context.params;
    const body = (await req.json()) as {
      status?: "ACKNOWLEDGED" | "RESOLVED";
      note?: string;
    };

    if (body.status !== "ACKNOWLEDGED" && body.status !== "RESOLVED") {
      return jsonError(422, "INVALID_STATUS", "সঠিক অবস্থা (ACKNOWLEDGED বা RESOLVED) দাও।");
    }

    const alert = await prisma.sosAlert.findUnique({
      where: { id },
      include: {
        user: { include: { memberships: true } },
      },
    });

    const sameInstitution = alert?.user.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!alert || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "SOS সতর্কবার্তা পাওয়া যায়নি।");
    }

    const updated = await prisma.$transaction(async (tx) => {
      const next = await tx.sosAlert.update({
        where: { id: alert.id },
        data: {
          status: body.status,
          resolvedAt: body.status === "RESOLVED" ? new Date() : null,
        },
      });

      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action: body.status === "RESOLVED" ? "SOS_RESOLVE" : "SOS_ACKNOWLEDGE",
          entityType: "SosAlert",
          entityId: alert.id,
          metaJson: { note: body.note?.trim() || null },
        },
      });

      return next;
    });

    return jsonOk({ alert: updated });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
