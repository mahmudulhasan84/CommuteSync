import { prisma } from "@commutesync/db";
import {
  evaluateOtpAttempt,
  isValidPassword,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import {
  getAuthSecret,
  hashPassword,
  extractErrorResponse,
} from "@/features/mahmud/lib/server/session";

/**
 * H-01: Verify OTP and set a new password (scrypt hashed).
 * Invalidates the OTP and revokes all existing sessions for safety.
 */
export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      otp?: string;
      newPassword?: string;
    };

    const email = body.email?.trim().toLowerCase() ?? "";
    const otp = body.otp?.trim() ?? "";
    const newPassword = body.newPassword ?? "";

    if (!email || !otp) {
      return jsonError(422, "MISSING_FIELDS", "ইমেইল ও OTP উভয়ই দিতে হবে।");
    }
    if (!isValidPassword(newPassword)) {
      return jsonError(422, "WEAK_PASSWORD", "নতুন পাসওয়ার্ড অন্তত ৮ অক্ষরের হতে হবে।");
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
      domainMatched?: boolean;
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

    const passwordHash = hashPassword(newPassword);

    await prisma.$transaction(async (tx) => {
      await tx.verification.update({
        where: { id: record.id },
        data: { value: JSON.stringify({ ...payload, invalidated: true }) },
      });

      const updatedAccount = await tx.account.updateMany({
        where: { userId: user.id, providerId: "credential" },
        data: { password: passwordHash },
      });

      if (updatedAccount.count === 0) {
        await tx.account.create({
          data: {
            userId: user.id,
            providerId: "credential",
            accountId: email,
            password: passwordHash,
          },
        });
      }

      // Revoke existing sessions after password reset
      await tx.session.deleteMany({ where: { userId: user.id } });
    });

    return jsonOk({
      reset: true,
      message: "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে। এখন নতুন পাসওয়ার্ড দিয়ে লগইন করো।",
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
