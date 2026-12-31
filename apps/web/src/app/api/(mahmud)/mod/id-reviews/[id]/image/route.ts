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

    const review = await prisma.idReview.findUnique({
      where: { id },
      select: {
        imageUrl: true,
        user: {
          select: {
            memberships: { select: { institutionId: true } },
          },
        },
      },
    });

    const sameInstitution = review?.user.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!review || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "আবেদনটি পাওয়া যায়নি।");
    }
    if (!review.imageUrl) {
      return jsonError(404, "IMAGE_DELETED", "সিদ্ধান্তের পর ছবিটি স্থায়ীভাবে মুছে ফেলা হয়েছে।");
    }

    const match = /^data:(image\/(?:jpeg|png));base64,(.+)$/.exec(review.imageUrl);
    if (!match) {
      return jsonError(404, "IMAGE_UNAVAILABLE", "ছবিটি পাওয়া যায়নি।");
    }

    const buffer = Buffer.from(match[2], "base64");
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": match[1],
        "Cache-Control": "no-store, private",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
