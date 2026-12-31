import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

/**
 * H-06: Moderator-only user list strictly scoped to their own institution.
 * Never returns credentials or session tokens.
 */
export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");

    const users = await prisma.user.findMany({
      where: {
        memberships: {
          some: { institutionId: ctx.institutionId },
        },
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
        gender: true,
        language: true,
        createdAt: true,
        memberships: {
          where: { institutionId: ctx.institutionId },
          select: { role: true, idNumber: true },
        },
      },
    });

    return jsonOk({
      users: users.map((u) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        status: u.status,
        gender: u.gender,
        language: u.language,
        createdAt: u.createdAt,
        roles: u.memberships.map((m) => m.role),
        idNumber: u.memberships[0]?.idNumber ?? null,
      })),
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
