import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");
    const vehicles = await prisma.vehicle.findMany({
      where: {
        owner: {
          memberships: { some: { institutionId: ctx.institutionId } },
        },
      },
      include: {
        owner: { select: { id: true, name: true, email: true } },
      },
      orderBy: [{ docsVerified: "asc" }, { createdAt: "desc" }],
    });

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
        hasDoc: Boolean(v.fitnessDocUrl),
        createdAt: v.createdAt,
        owner: v.owner,
      })),
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
