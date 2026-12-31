import nodemailer from "nodemailer";

/**
 * Transactional email helper (H-01, H-07).
 * Delivery priority:
 * 1. Gmail / SMTP via nodemailer (when SMTP_USER and SMTP_PASS are set)
 *    — sends real OTP emails to ANY recipient with zero custom domain needed.
 * 2. Resend HTTPS API (when RESEND_API_KEY is set)
 *    — best once a custom domain is verified.
 * 3. Safe local development fallback (NODE_ENV !== "production" only).
 *
 * NEVER logs OTP codes or credentials in production, and NEVER reports success if delivery failed.
 */
export async function sendEmailSafe(input: {
  to: string;
  subject: string;
  text: string;
}): Promise<{ sent: boolean; provider?: "smtp" | "resend" | "dev" }> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || 465);

  // 1. SMTP (Gmail App Password or any standard SMTP server)
  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const fromAddress =
        process.env.EMAIL_FROM && !process.env.EMAIL_FROM.includes("resend.dev")
          ? process.env.EMAIL_FROM
          : `CommuteSync <${smtpUser}>`;

      await transporter.sendMail({
        from: fromAddress,
        to: input.to,
        subject: input.subject,
        text: input.text,
      });

      return { sent: true, provider: "smtp" };
    } catch (err) {
      console.warn(
        "[email:smtp_failed]",
        err instanceof Error ? err.message : "unknown_error"
      );
      return { sent: false };
    }
  }

  // 2. Resend HTTPS API
  const resendKey = process.env.RESEND_API_KEY?.trim();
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
      if (!res.ok) {
        console.warn("[email:resend_failed]", res.status);
        return { sent: false };
      }
      return { sent: true, provider: "resend" };
    } catch {
      return { sent: false };
    }
  }

  // 3. Local development fallback ONLY (never in production)
  if (process.env.NODE_ENV !== "production") {
    console.info("[dev:email]", input.to, "|", input.subject);
    return { sent: true, provider: "dev" };
  }

  return { sent: false };
}
