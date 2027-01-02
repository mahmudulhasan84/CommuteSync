"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";
import { localizeApiError } from "@/lib/localize-api-error";

export default function LoginPage() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needsOtp, setNeedsOtp] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpNotice, setOtpNotice] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || redirecting) return;
    setLoading(true);
    setError(null);
    setOtpNotice(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data?.error?.code === "EMAIL_NOT_VERIFIED") {
          setNeedsOtp(true);
        }
        setError(
          localizeApiError(data?.error, locale, "Login failed.", "লগইন ব্যর্থ হয়েছে।")
        );
        setLoading(false);
        return;
      }
      setRedirecting(true);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("cs-auth-changed"));
      }
      const status = data?.user?.status;
      const roles: string[] = Array.isArray(data?.user?.roles) ? data.user.roles : [];
      if (status === "PENDING") {
        router.push("/pending-verification");
      } else if (roles.includes("HOST")) {
        router.push("/dashboard/host");
      } else {
        router.push("/dashboard/rider");
      }
    } catch {
      setError(locale === "en" ? "Network error. Please retry." : "ইন্টারনেট সমস্যা। আবার চেষ্টা করো।");
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setResending(true);
    setError(null);
    setOtpNotice(null);
    try {
      const res = await fetch("/api/auth/otp/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          localizeApiError(
            data?.error,
            locale,
            "Could not send OTP.",
            "OTP পাঠানো যায়নি।"
          )
        );
        return;
      }
      setOtpNotice(
        locale === "en"
          ? "A new 6-digit OTP has been sent to your email."
          : "তোমার ইমেইলে নতুন ৬ সংখ্যার OTP পাঠানো হয়েছে।"
      );
    } catch {
      setError(locale === "en" ? "Network error." : "ইন্টারনেট সমস্যা।");
    } finally {
      setResending(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp.trim()) {
      setError(locale === "en" ? "Enter the 6-digit OTP." : "৬ সংখ্যার OTP লেখো।");
      return;
    }
    setVerifying(true);
    setError(null);
    setOtpNotice(null);
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp: otp.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          localizeApiError(data?.error, locale, "Invalid OTP.", "ভুল OTP কোড।")
        );
        return;
      }
      if (data?.nextStep === "ID_REVIEW") {
        router.push("/verify");
      } else {
        router.push("/dashboard/rider");
      }
    } catch {
      setError(locale === "en" ? "Network error." : "ইন্টারনেট সমস্যা।");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-14">
        <div className="w-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <h1 className="text-2xl font-bold text-ink">
            {locale === "en" ? "Sign in to CommuteSync" : "CommuteSync-এ লগইন করো"}
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {locale === "en"
              ? "Use your verified institutional email and password."
              : "তোমার ভেরিফায়েড প্রাতিষ্ঠানিক ইমেইল ও পাসওয়ার্ড দাও।"}
          </p>

          <form onSubmit={onSubmit} className="mt-6 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                {locale === "en" ? "Institutional email" : "প্রাতিষ্ঠানিক ইমেইল"}
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                {locale === "en" ? "Password" : "পাসওয়ার্ড"}
              </span>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
              />
            </label>

            {error && (
              <p className="rounded-lg bg-amber-soft px-3 py-2 text-xs font-medium text-amber-brand">
                {error}
              </p>
            )}

            {otpNotice && (
              <p className="rounded-lg bg-emerald-soft px-3 py-2 text-xs font-medium text-emerald-dark">
                {otpNotice}
              </p>
            )}

            {needsOtp && (
              <div className="space-y-2.5 rounded-xl border border-emerald-brand/30 bg-emerald-soft/40 p-3.5">
                <span className="block text-xs font-semibold text-emerald-dark">
                  {locale === "en"
                    ? "Enter 6-digit OTP to verify your email"
                    : "ইমেইল যাচাই করতে ৬ সংখ্যার OTP লেখো"}
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="h-10 w-full rounded-lg border border-line-strong bg-white px-3 text-center text-base font-bold tracking-[0.25em] text-ink"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={verifying}
                    onClick={() => void handleVerifyOtp()}
                    className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-emerald-brand text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-60 cursor-pointer"
                  >
                    {verifying
                      ? locale === "en"
                        ? "Verifying..."
                        : "যাচাই হচ্ছে..."
                      : locale === "en"
                      ? "Verify OTP"
                      : "OTP যাচাই করো"}
                  </button>
                  <button
                    type="button"
                    disabled={resending}
                    onClick={() => void handleResendOtp()}
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-line-strong bg-white px-3 text-xs font-semibold text-ink hover:bg-tint disabled:opacity-60 cursor-pointer"
                  >
                    {resending
                      ? locale === "en"
                        ? "Sending..."
                        : "পাঠানো হচ্ছে..."
                      : locale === "en"
                      ? "Send New OTP"
                      : "নতুন OTP পাঠাও"}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || redirecting}
              className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-brand text-sm font-semibold text-white transition-colors hover:bg-emerald-dark disabled:cursor-wait disabled:opacity-80 cursor-pointer"
            >
              {(loading || redirecting) && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>
                {redirecting
                  ? locale === "en"
                    ? "Opening dashboard..."
                    : "ড্যাশবোর্ড খোলা হচ্ছে..."
                  : loading
                  ? locale === "en"
                    ? "Signing in..."
                    : "লগইন হচ্ছে..."
                  : locale === "en"
                  ? "Sign in"
                  : "লগইন"}
              </span>
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-secondary">
            <Link href="/reset-password" className="font-medium hover:text-ink hover:underline">
              {locale === "en" ? "Forgot password?" : "পাসওয়ার্ড ভুলে গেছ?"}
            </Link>
            <span>
              {locale === "en" ? "New? " : "নতুন? "}
              <Link href="/register" className="font-semibold text-emerald-brand hover:underline">
                {locale === "en" ? "Create account" : "রেজিস্টার করো"}
              </Link>
            </span>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
