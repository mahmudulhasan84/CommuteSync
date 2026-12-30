import { prisma } from "@commutesync/db";
import { assertCanResolveReport, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("MODERATOR");
    const { id } = await context.params;
    const body = (await req.json()) as {
      status?: "RESOLVED" | "DISMISSED";
      resolution?: string;
    };

    if (body.status !== "RESOLVED" && body.status !== "DISMISSED") {
      return jsonError(422, "INVALID_STATUS", "সঠিক অবস্থা (RESOLVED বা DISMISSED) দাও।");
    }

    const report = await prisma.report.findUnique({
      where: { id },
      include: {
        reporter: { include: { memberships: true } },
      },
    });

    const sameInstitution = report?.reporter.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!report || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "রিপোর্টটি পাওয়া যায়নি।");
    }

    assertCanResolveReport({
      moderatorId: ctx.userId,
      reporterId: report.reporterId,
      targetUserId: report.targetUserId,
    });

    const updated = await prisma.$transaction(async (tx) => {
      const next = await tx.report.update({
        where: { id: report.id },
        data: {
          status: body.status,
          resolution: body.resolution?.trim() || null,
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action: body.status === "RESOLVED" ? "REPORT_RESOLVE" : "REPORT_DISMISS",
          entityType: "Report",
          entityId: report.id,
          metaJson: { resolution: body.resolution?.trim() || null },
        },
      });
      return next;
    });

    return jsonOk({ report: updated });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
