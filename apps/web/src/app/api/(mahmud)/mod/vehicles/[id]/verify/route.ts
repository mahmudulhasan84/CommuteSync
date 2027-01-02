import { z } from "zod";
import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

const verifySchema = z.object({
  decision: z.enum(["APPROVED", "REJECTED"]),
  note: z.string().trim().max(300).optional(),
});

/**
 * Moderator-only review of host driving license & vehicle papers.
 * Always wipes `fitnessDocUrl` after a decision is recorded.
 */
export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("MODERATOR");
    const { id } = await context.params;
    const raw = await req.json().catch(() => null);
    const parsed = verifySchema.safeParse(raw);
    if (!parsed.success) {
      return jsonError(400, "INVALID_INPUT", "সঠিক সিদ্ধান্ত (APPROVED বা REJECTED) দাও।");
    }

    const vehicle = await prisma.vehicle.findUnique({
      where: { id },
      include: { owner: { include: { memberships: true } } },
    });
    const sameInstitution = vehicle?.owner.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!vehicle || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "গাড়িটি পাওয়া যায়নি।");
    }

    const approved = parsed.data.decision === "APPROVED";
    const updated = await prisma.$transaction(async (tx) => {
      const v = await tx.vehicle.update({
        where: { id: vehicle.id },
        data: {
          docsVerified: approved,
          docsVerifiedAt: approved ? new Date() : null,
          docsReviewNote: parsed.data.note ?? null,
          fitnessDocUrl: null, // Wipe document image after decision
        },
        select: {
          id: true,
          plateNumber: true,
          docsVerified: true,
          docsVerifiedAt: true,
          docsReviewNote: true,
        },
      });
      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action: approved ? "VEHICLE_DOCS_APPROVE" : "VEHICLE_DOCS_REJECT",
          entityType: "Vehicle",
          entityId: vehicle.id,
          metaJson: { note: parsed.data.note ?? null },
        },
      });
      return v;
    });

    await createNotificationDb({
      userId: vehicle.ownerId,
      type: approved ? "VEHICLE_APPROVED" : "VEHICLE_REJECTED",
      title: approved
        ? "গাড়ির কাগজ ও লাইসেন্স অনুমোদিত হয়েছে"
        : "গাড়ির কাগজ যাচাই বাতিল হয়েছে",
      body: approved
        ? `তোমার গাড়ি (${vehicle.plateNumber}) অনুমোদিত হয়েছে। এখন রাইড চালু করতে পারবে।`
        : `কারণ: ${parsed.data.note ?? "কাগজপত্র অসম্পূর্ণ"}। আবার আপডেট করে জমা দাও।`,
    });

    return jsonOk({ vehicle: updated, docDeleted: true });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
