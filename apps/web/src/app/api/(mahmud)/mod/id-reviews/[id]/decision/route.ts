import { prisma } from "@commutesync/db";
import { validateIdDecision, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { createNotificationDb } from "@/features/mahmud/lib/server/notifications";

export async function POST(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const ctx = await requireUser("MODERATOR");
    const { id } = await context.params;
    const body = (await req.json()) as {
      decision?: "APPROVED" | "REJECTED";
      reason?: string;
      genderVerified?: boolean;
    };

    if (body.decision !== "APPROVED" && body.decision !== "REJECTED") {
      return jsonError(422, "INVALID_DECISION", "সঠিক সিদ্ধান্ত (APPROVED বা REJECTED) দাও।");
    }

    const review = await prisma.idReview.findUnique({
      where: { id },
      include: {
        user: {
          include: { memberships: true },
        },
      },
    });

    const sameInstitution = review?.user.memberships.some(
      (m) => m.institutionId === ctx.institutionId
    );
    if (!review || !sameInstitution) {
      return jsonError(404, "NOT_FOUND", "আবেদনটি পাওয়া যায়নি।");
    }

    const validated = validateIdDecision({
      currentStatus: review.status,
      decision: body.decision,
      reason: body.reason,
    });

    await prisma.$transaction(async (tx) => {
      const updated = await tx.idReview.updateMany({
        where: { id: review.id, status: "PENDING" },
        data: {
          status: validated.nextStatus,
          reason: validated.cleanReason,
          imageUrl: null, // H-02: permanently delete image after decision
          reviewedById: ctx.userId,
          reviewedAt: new Date(),
        },
      });
      if (updated.count === 0) {
        throw new Error("ALREADY_DECIDED");
      }

      if (validated.nextStatus === "APPROVED") {
        await tx.user.update({
          where: { id: review.userId },
          data: {
            status: "VERIFIED",
            ...(body.genderVerified === true ? { genderVerified: true } : {}),
          },
        });
      }

      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action: validated.nextStatus === "APPROVED" ? "ID_APPROVE" : "ID_REJECT",
          entityType: "IdReview",
          entityId: review.id,
          metaJson: { reason: validated.cleanReason },
        },
      });
    });

    await createNotificationDb({
      userId: review.userId,
      recipientEmail: review.user.email,
      type: validated.nextStatus === "APPROVED" ? "ID_APPROVED" : "ID_REJECTED",
      title:
        validated.nextStatus === "APPROVED"
          ? "তোমার প্রাতিষ্ঠানিক পরিচয় যাচাই হয়েছে"
          : "তোমার আইডি যাচাই আবেদন বাতিল হয়েছে",
      body:
        validated.nextStatus === "APPROVED"
          ? "এখন তুমি রাইড খুঁজতে ও আসন বুক করতে পারবে।"
          : `কারণ: ${validated.cleanReason ?? "তথ্য অসম্পূর্ণ"}। আবার জমা দাও।`,
    });

    return jsonOk({ status: validated.nextStatus, imageDeleted: true });
  } catch (err) {
    if (err instanceof Error && err.message === "ALREADY_DECIDED") {
      return jsonError(409, "ALREADY_DECIDED", "এই আবেদনে ইতিমধ্যে সিদ্ধান্ত নেওয়া হয়েছে।");
    }
    return extractErrorResponse(err);
  }
}
