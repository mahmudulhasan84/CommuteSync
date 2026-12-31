import { prisma } from "@commutesync/db";
import {
  isEmailDomainAllowed,
  isValidPassword,
  isValidBdPhone,
  generateOtpCode,
  hashSecretCode,
  OTP_TTL_MS,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import { getAuthSecret, hashPassword, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { sendEmailSafe } from "@/features/mahmud/lib/server/email";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      phone?: string;
      password?: string;
      institutionDomain?: string;
    };

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim().toLowerCase() ?? "";
    const phone = body.phone?.trim() ?? "";
    const password = body.password ?? "";
    const institutionDomain = body.institutionDomain?.trim().toLowerCase() ?? "";

    if (name.length < 2) {
      return jsonError(422, "INVALID_NAME", "পূর্ণ নাম লিখো।");
    }
    if (!email.includes("@")) {
      return jsonError(422, "INVALID_EMAIL", "সঠিক ইমেইল ঠিকানা দাও।");
    }
    if (phone && !isValidBdPhone(phone)) {
      return jsonError(422, "INVALID_PHONE", "013–019 দিয়ে শুরু ১১ সংখ্যার সঠিক মোবাইল নম্বর দাও।");
    }
    if (!isValidPassword(password)) {
      return jsonError(422, "WEAK_PASSWORD", "পাসওয়ার্ড অন্তত ৮ অক্ষরের হতে হবে।");
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return jsonError(409, "EMAIL_EXISTS", "এই ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট আছে। লগইন করো।");
    }

    const institution = await prisma.institution.findUnique({
      where: { domain: institutionDomain },
    });
    if (!institution || !institution.isActive) {
      return jsonError(422, "INVALID_INSTITUTION", "সঠিক বিশ্ববিদ্যালয় বা প্রতিষ্ঠান নির্বাচন করো।");
    }

    const domainMatched = isEmailDomainAllowed(email, [institution.domain]);
    const secret = getAuthSecret();
    if (!secret) {
      return jsonError(500, "MISSING_AUTH_SECRET", "সার্ভারের auth secret সেট করা নেই।");
    }

    const otp = generateOtpCode();
    const otpHash = hashSecretCode(otp, secret);
    const expiresAt = new Date(Date.now() + OTP_TTL_MS);

    const passwordHash = hashPassword(password);

    const user = await prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          name,
          email,
          emailVerified: false,
          status: "PENDING",
          language: "en",
        },
      });

      await tx.account.create({
        data: {
          userId: created.id,
          providerId: "credential",
          accountId: email,
          password: passwordHash,
        },
      });

      await tx.membership.create({
        data: {
          userId: created.id,
          institutionId: institution.id,
          role: "PASSENGER",
        },
      });

      await tx.verification.create({
        data: {
          identifier: `otp:${email}`,
          value: JSON.stringify({
            hash: otpHash,
            attempts: 0,
            invalidated: false,
            domainMatched,
            sentAt: new Date().toISOString(),
          }),
          expiresAt,
        },
      });

      return created;
    });

    const emailResult = await sendEmailSafe({
      to: email,
      subject: "CommuteSync — Email Verification OTP",
      text: `তোমার CommuteSync যাচাইকরণ কোড: ${otp}\nমেয়াদ: ১০ মিনিট। কাউকে এই কোড শেয়ার করো না।`,
    });

    if (!emailResult.sent) {
      // Roll back orphan unverified user & OTP so retry doesn't hit EMAIL_EXISTS (409)
      await prisma.verification.deleteMany({ where: { identifier: `otp:${email}` } });
      await prisma.user.delete({ where: { id: user.id } }).catch(() => {});
      return jsonError(502, "EMAIL_FAILED", "OTP ইমেইল পাঠানো যায়নি। আবার চেষ্টা করো।");
    }

    return jsonOk(
      {
        userId: user.id,
        email: user.email,
        domainMatched,
        nextStep: "OTP",
        message: "তোমার ইমেইলে ৬ সংখ্যার OTP পাঠানো হয়েছে।",
      },
      201
    );
  } catch (err) {
    return extractErrorResponse(err);
  }
}
