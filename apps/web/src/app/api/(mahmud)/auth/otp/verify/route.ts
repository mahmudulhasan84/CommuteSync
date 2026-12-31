import { prisma } from "@commutesync/db";
import { evaluateOtpAttempt, jsonError, jsonOk } from "@/features/mahmud/lib";
import {
  getAuthSecret,
  createDbSession,
  setSessionCookie,
  extractErrorResponse,
} from "@/features/mahmud/lib/server/session";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; otp?: string };
    const email = body.email?.trim().toLowerCase() ?? "";
    const otp = body.otp?.trim() ?? "";

    if (!email || !otp) {
      return jsonError(422, "MISSING_FIELDS", "ইমেইল ও OTP উভয়ই দিতে হবে।");
    }

    const secret = getAuthSecret();
    if (!secret) {
      return jsonError(500, "MISSING_AUTH_SECRET", "সার্ভারের auth secret সেট করা নেই।");
    }

    const record = await prisma.verification.findFirst({
      where: { identifier: `otp:${email}` },
      orderBy: { createdAt: "desc" },
    });

    if (!record) {
      return jsonError(404, "OTP_NOT_FOUND", "কোনো সক্রিয় OTP পাওয়া যায়নি। নতুন OTP চাও।");
    }

    const payload = JSON.parse(record.value) as {
      hash: string;
      attempts: number;
      invalidated: boolean;
      domainMatched: boolean;
    };

    const result = evaluateOtpAttempt(
      {
        hash: payload.hash,
        expiresAt: record.expiresAt,
        attempts: payload.attempts,
        invalidated: payload.invalidated,
      },
      otp,
      secret
    );

    if (!result.ok) {
      await prisma.verification.update({
        where: { id: record.id },
        data: {
          value: JSON.stringify({
            ...payload,
            attempts: payload.attempts + 1,
            invalidated: result.invalidate,
          }),
        },
      });
      return jsonError(422, result.code, result.messageBn);
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return jsonError(404, "USER_NOT_FOUND", "ব্যবহারকারী পাওয়া যায়নি।");
    }
    if (user.status === "SUSPENDED") {
      return jsonError(403, "ACCOUNT_SUSPENDED", "তোমার অ্যাকাউন্টটি স্থগিত করা হয়েছে।");
    }

    await prisma.$transaction(async (tx) => {
      await tx.verification.update({
        where: { id: record.id },
        data: {
          value: JSON.stringify({ ...payload, invalidated: true }),
        },
      });

      await tx.user.update({
        where: { id: user.id },
        data: {
          emailVerified: true,
          status: payload.domainMatched ? "VERIFIED" : "PENDING",
        },
      });
    });

    const session = await createDbSession(user.id);
    await setSessionCookie(session.rawToken, session.expiresAt);

    return jsonOk({
      verified: payload.domainMatched,
      status: payload.domainMatched ? "VERIFIED" : "PENDING",
      nextStep: payload.domainMatched ? "DASHBOARD" : "ID_REVIEW",
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
