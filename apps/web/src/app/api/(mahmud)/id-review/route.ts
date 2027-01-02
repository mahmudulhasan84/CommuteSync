import { prisma } from "@commutesync/db";
import { validateIdUpload, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser(undefined, { requireVerified: false });
    const reviews = await prisma.idReview.findMany({
      where: { userId: ctx.userId },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        idNumber: true,
        status: true,
        reason: true,
        reviewedAt: true,
        createdAt: true,
      },
    });
    return jsonOk({ reviews });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function POST(req: Request) {
  try {
    const ctx = await requireUser(undefined, { requireVerified: false });
    const form = await req.formData();

    const consentGiven = form.get("consent") === "true";
    const idNumber = String(form.get("idNumber") ?? "").trim();
    const file = form.get("file");

    if (idNumber.length < 3) {
      return jsonError(422, "INVALID_ID_NUMBER", "Please enter a valid student or employee ID number.");
    }
    if (!(file instanceof File)) {
      return jsonError(422, "FILE_REQUIRED", "Please upload a JPG or PNG photo of your ID card.");
    }

    const existingPending = await prisma.idReview.findFirst({
      where: { userId: ctx.userId, status: "PENDING" },
      select: { id: true },
    });

    const bytes = new Uint8Array(await file.arrayBuffer());
    const { mime } = validateIdUpload({
      consentGiven,
      bytes,
      hasExistingPending: Boolean(existingPending),
    });

    // Stored privately as data URI inside DB and wiped to null on moderator decision.
    // Never exposed via any public link or non-moderator API response.
    const privateDataUri = `data:${mime};base64,${Buffer.from(bytes).toString("base64")}`;

    const review = await prisma.idReview.create({
      data: {
        userId: ctx.userId,
        idNumber,
        imageUrl: privateDataUri,
        status: "PENDING",
      },
      select: {
        id: true,
        idNumber: true,
        status: true,
        createdAt: true,
      },
    });

    return jsonOk({ review }, 201);
  } catch (err) {
    return extractErrorResponse(err);
  }
}
