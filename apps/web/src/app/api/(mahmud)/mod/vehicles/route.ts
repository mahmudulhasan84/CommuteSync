import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");
    const scopeWhere = {
      owner: {
        memberships: { some: { institutionId: ctx.institutionId } },
      },
    };

    const [vehicles, withDoc] = await Promise.all([
      prisma.vehicle.findMany({
        where: scopeWhere,
        select: {
          id: true,
          model: true,
          color: true,
          plateNumber: true,
          seatCount: true,
          licenseNumber: true,
          docsVerified: true,
          docsVerifiedAt: true,
          docsReviewNote: true,
          createdAt: true,
          owner: { select: { id: true, name: true, email: true } },
        },
        orderBy: [{ docsVerified: "asc" }, { createdAt: "desc" }],
      }),
      prisma.vehicle.findMany({
        where: { ...scopeWhere, fitnessDocUrl: { not: null } },
        select: { id: true },
      }),
    ]);

    const docIds = new Set(withDoc.map((d) => d.id));

    return jsonOk({
      vehicles: vehicles.map((v) => ({
        id: v.id,
        model: v.model,
        color: v.color,
        plateNumber: v.plateNumber,
        seatCount: v.seatCount,
        licenseNumber: v.licenseNumber,
        docsVerified: v.docsVerified,
        docsVerifiedAt: v.docsVerifiedAt,
        docsReviewNote: v.docsReviewNote,
        hasDoc: docIds.has(v.id),
        createdAt: v.createdAt,
        owner: v.owner,
      })),
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
