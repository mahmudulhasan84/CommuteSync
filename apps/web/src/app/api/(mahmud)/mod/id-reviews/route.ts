import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");

    const reviews = await prisma.idReview.findMany({
      where: {
        user: {
          memberships: {
            some: { institutionId: ctx.institutionId },
          },
        },
      },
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
    });

    return jsonOk({ reviews });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
