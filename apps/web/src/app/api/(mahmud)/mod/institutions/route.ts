import { z } from "zod";
import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

const decisionSchema = z.object({
  id: z.string().min(1),
  decision: z.enum(["APPROVED", "REJECTED"]),
});

export async function GET() {
  try {
    await requireUser("MODERATOR");
    const requests = await prisma.institutionRequest.findMany({
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      take: 50,
    });
    return jsonOk({ requests });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function POST(req: Request) {
  try {
    const ctx = await requireUser("MODERATOR");
    const raw = await req.json().catch(() => null);
    const parsed = decisionSchema.safeParse(raw);
    if (!parsed.success) {
      return jsonError(400, "INVALID_INPUT", "সঠিক সিদ্ধান্ত নির্বাচন করো।");
    }

    const existing = await prisma.institutionRequest.findUnique({
      where: { id: parsed.data.id },
    });
    if (!existing) {
      return jsonError(404, "NOT_FOUND", "অনুরোধটি পাওয়া যায়নি।");
    }
    if (existing.status !== "PENDING") {
      return jsonError(409, "ALREADY_DECIDED", "এই অনুরোধে আগেই সিদ্ধান্ত নেওয়া হয়েছে।");
    }

    await prisma.$transaction(async (tx) => {
      await tx.institutionRequest.update({
        where: { id: existing.id },
        data: { status: parsed.data.decision },
      });

      if (parsed.data.decision === "APPROVED") {
        await tx.institution.upsert({
          where: { domain: existing.domain },
          update: { name: existing.name, type: existing.type, isActive: true },
          create: {
            name: existing.name,
            domain: existing.domain,
            type: existing.type,
            isActive: true,
          },
        });
      }

      await tx.auditLog.create({
        data: {
          actorId: ctx.userId,
          action:
            parsed.data.decision === "APPROVED"
              ? "INSTITUTION_APPROVE"
              : "INSTITUTION_REJECT",
          entityType: "InstitutionRequest",
          entityId: existing.id,
          metaJson: { name: existing.name, domain: existing.domain },
        },
      });
    });

    return jsonOk({ status: parsed.data.decision });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
