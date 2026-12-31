"use client";

import React, { useState } from "react";
import Link from "next/link";
import { KeyRound, CheckCircle2, AlertCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";

export default function ResetPasswordPage() {
  const { locale } = useLanguage();
  const [step, setStep] = useState<"email" | "reset" | "done">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await fetch("/api/auth/otp/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      }).catch(() => {});
      setStep("reset");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\d{6}$/.test(otp.trim())) {
      setError(
        locale === "en" ? "Enter a valid 6-digit OTP code." : "৬ সংখ্যার সঠিক OTP কোড দাও।"
      );
      return;
    }
    if (newPassword.length < 8) {
      setError(
        locale === "en"
          ? "Password must be at least 8 characters."
          : "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে।"
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          otp: otp.trim(),
          newPassword,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en"
              ? "Could not reset password. Check your OTP and try again."
              : "পাসওয়ার্ড পরিবর্তন করা যায়নি। OTP যাচাই করে আবার চেষ্টা করো।")
        );
        return;
      }
      setStep("done");
    } catch {
      setError(
        locale === "en" ? "Network error. Please try again." : "নেটওয়ার্ক সমস্যা হয়েছে। আবার চেষ্টা করো।"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto flex w-full max-w-md flex-1 items-center px-4 py-14">
        <div className="w-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-tint text-emerald-brand">
            <KeyRound className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-ink">
            {locale === "en" ? "Reset password" : "পাসওয়ার্ড রিসেট"}
          </h1>

          {step === "email" && (
            <form onSubmit={handleRequestOtp} className="mt-5 space-y-4">
              <p className="text-sm text-ink-secondary">
                {locale === "en"
                  ? "Enter your registered institutional email to receive a password reset OTP."
                  : "তোমার নিবন্ধিত প্রাতিষ্ঠানিক ইমেইল দাও—আমরা রিসেট OTP পাঠাব।"}
              </p>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Email address" : "ইমেইল ঠিকানা"}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                />
              </label>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-emerald-brand text-sm font-semibold text-white hover:bg-emerald-dark disabled:opacity-60 cursor-pointer"
              >
                {loading
                  ? locale === "en"
                    ? "Sending..."
                    : "পাঠানো হচ্ছে..."
                  : locale === "en"
                  ? "Send reset OTP"
                  : "রিসেট OTP পাঠাও"}
              </button>
            </form>
          )}

          {step === "reset" && (
            <form onSubmit={handleConfirmReset} className="mt-5 space-y-4">
              <p className="text-xs leading-relaxed text-ink-secondary">
                {locale === "en"
                  ? "If an account exists for this email, a 6-digit OTP has been queued. Never share OTP codes with anyone."
                  : "এই ইমেইলে অ্যাকাউন্ট থাকলে ৬ সংখ্যার OTP পাঠানো হয়েছে। কাউকে এই কোড শেয়ার করো না।"}
              </p>
              {error && (
                <p className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </p>
              )}
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "6-digit OTP code" : "৬ সংখ্যার OTP কোড"}
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm font-semibold tabular-nums tracking-widest text-ink"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "New password (min 8 chars)" : "নতুন পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)"}
                </span>
                <input
                  type="password"
                  minLength={8}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep("email");
                  }}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong px-4 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
                >
                  {locale === "en" ? "Back" : "পিছনে"}
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-lg bg-emerald-brand text-sm font-semibold text-white hover:bg-emerald-dark disabled:opacity-60 cursor-pointer"
                >
                  {loading
                    ? locale === "en"
                      ? "Updating..."
                      : "পরিবর্তন হচ্ছে..."
                    : locale === "en"
                    ? "Reset password"
                    : "পাসওয়ার্ড পরিবর্তন করো"}
                </button>
              </div>
            </form>
          )}

          {step === "done" && (
            <div className="mt-5 space-y-4">
              <p className="flex items-start gap-2 rounded-xl bg-emerald-soft p-4 text-xs font-medium text-emerald-dark">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {locale === "en"
                    ? "Password updated successfully! Please sign in with your new password."
                    : "পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে! এখন নতুন পাসওয়ার্ড দিয়ে লগইন করো।"}
                </span>
              </p>
              <Link
                href="/login"
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-emerald-brand text-sm font-semibold text-white hover:bg-emerald-dark"
              >
                {locale === "en" ? "Back to sign in" : "লগইনে ফিরে যাও"}
              </Link>
            </div>
          )}
          {step !== "done" && (
            <p className="mt-5 text-center text-xs text-ink-secondary">
              <Link href="/login" className="font-semibold text-emerald-brand hover:underline">
                {locale === "en" ? "Back to sign in" : "লগইনে ফিরে যাও"}
              </Link>
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
