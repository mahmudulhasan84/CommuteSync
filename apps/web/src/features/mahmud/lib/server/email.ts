/**
 * Transactional email helper (H-01, H-07).
 * - Uses Resend HTTPS API when RESEND_API_KEY is configured.
 * - In local dev (NODE_ENV !== "production") without email keys, logs a safe notice.
 * - NEVER logs OTP codes in production and NEVER claims success if delivery failed.
 */
export async function sendEmailSafe(input: {
  to: string;
  subject: string;
  text: string;
}): Promise<{ sent: boolean }> {
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "CommuteSync <onboarding@resend.dev>";

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [input.to],
          subject: input.subject,
          text: input.text,
        }),
      });
      return { sent: res.ok };
    } catch {
      return { sent: false };
    }
  }

  // Local development fallback ONLY (never in production)
  if (process.env.NODE_ENV !== "production") {
    console.info("[dev:email]", input.to, "|", input.subject);
    return { sent: true };
  }

  return { sent: false };
}
