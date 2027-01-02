import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");
    const institutionFilter = {
      memberships: { some: { institutionId: ctx.institutionId } },
    };

    const [reviews, vehicleCount, pendingVehicleDocs, pendingOrgReqs, openReportsCount] =
      await Promise.all([
        prisma.idReview.findMany({
          where: { user: institutionFilter },
          orderBy: [{ status: "asc" }, { createdAt: "asc" }],
          select: {
            id: true,
            idNumber: true,
            status: true,
            reason: true,
            createdAt: true,
            reviewedAt: true,
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                status: true,
              },
            },
          },
        }),
        prisma.vehicle.count({ where: { owner: institutionFilter } }),
        prisma.vehicle.count({
          where: { owner: institutionFilter, docsVerified: false },
        }),
        prisma.institutionRequest.count({ where: { status: "PENDING" } }),
        prisma.report.count({
          where: { reporter: institutionFilter, status: "OPEN" },
        }),
      ]);

    return jsonOk({
      reviews,
      counts: {
        vehicleCount,
        pendingVehicleDocs,
        pendingOrgReqs,
        docsPending: pendingVehicleDocs + pendingOrgReqs,
        openReportsCount,
      },
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
