import { prisma } from "@commutesync/db";
import { jsonError } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("MODERATOR");
    const { id } = await context.params;
    const vehicle = await prisma.vehicle.findUnique({
      where: { id },
      include: { owner: { include: { memberships: true } } },
    });
    const sameInstitution = vehicle?.owner.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!vehicle || !sameInstitution || !vehicle.fitnessDocUrl) {
      return jsonError(404, "NOT_FOUND", "গাড়ির কাগজের ছবি পাওয়া যায়নি।");
    }

    const match = /^data:(image\/(?:jpeg|png));base64,(.+)$/.exec(vehicle.fitnessDocUrl);
    if (!match) {
      return jsonError(404, "INVALID_DOC", "ডকুমেন্ট ফরম্যাট সঠিক নয়।");
    }
    const bytes = Buffer.from(match[2], "base64");
    return new Response(bytes, {
      status: 200,
      headers: {
        "Content-Type": match[1],
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
