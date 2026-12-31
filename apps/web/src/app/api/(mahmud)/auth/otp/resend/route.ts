import { prisma } from "@commutesync/db";
import {
  checkOtpSendAllowed,
  generateOtpCode,
  hashSecretCode,
  isEmailDomainAllowed,
  OTP_TTL_MS,
  jsonError,
  jsonOk,
} from "@/features/mahmud/lib";
import { getAuthSecret, extractErrorResponse } from "@/features/mahmud/lib/server/session";
import { sendEmailSafe } from "@/features/mahmud/lib/server/email";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase() ?? "";
    if (!email) {
      return jsonError(422, "INVALID_EMAIL", "সঠিক ইমেইল ঠিকানা দাও।");
    }

    const user = await prisma.user.findUnique({ where: { email }, include: { memberships: { include: { institution: true } } } });
    // Prevent account enumeration: return generic OK if email does not exist
    if (!user || user.status === "SUSPENDED") {
      return jsonOk({ sent: true, message: "অ্যাকাউন্ট থাকলে নতুন OTP পাঠানো হয়েছে।" });
    }

    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    const recent = await prisma.verification.findMany({
      where: { identifier: `otp:${email}`, createdAt: { gte: oneHourAgo } },
      orderBy: { createdAt: "desc" },
    });

    const rate = checkOtpSendAllowed({
      lastSentAt: recent[0]?.createdAt ?? null,
      sentCountLastHour: recent.length,
    });
    if (!rate.allowed) {
      return jsonError(429, "OTP_RATE_LIMIT", rate.reasonBn);
    }

    const secret = getAuthSecret();
    if (!secret) {
      return jsonError(500, "MISSING_AUTH_SECRET", "সার্ভারের auth secret সেট করা নেই।");
    }

    const otp = generateOtpCode();
    const otpHash = hashSecretCode(otp, secret);
    const domain = user.memberships[0]?.institution?.domain ?? "";
    const domainMatched = Boolean(domain) && isEmailDomainAllowed(email, [domain]);

    const createdVerification = await prisma.verification.create({
      data: {
        identifier: `otp:${email}`,
        value: JSON.stringify({
          hash: otpHash,
          attempts: 0,
          invalidated: false,
          domainMatched,
        }),
        expiresAt: new Date(Date.now() + OTP_TTL_MS),
      },
    });

    const emailResult = await sendEmailSafe({
      to: email,
      subject: "CommuteSync — New Verification OTP",
      text: `তোমার নতুন CommuteSync যাচাইকরণ কোড: ${otp}\nমেয়াদ: ১০ মিনিট।`,
    });

    if (!emailResult.sent) {
      // Do not consume rate limit / cooldown if delivery failed
      await prisma.verification.delete({ where: { id: createdVerification.id } }).catch(() => {});
      return jsonError(502, "EMAIL_FAILED", "OTP ইমেইল পাঠানো যায়নি। আবার চেষ্টা করো।");
    }

    return jsonOk({ sent: true, message: "নতুন OTP পাঠানো হয়েছে।" });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
