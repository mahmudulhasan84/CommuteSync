"use client";

import React, { useState } from "react";
import Link from "next/link";
import { KeyRound, CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";

export default function ResetPasswordPage() {
  const { locale } = useLanguage();
  const [step, setStep] = useState<"email" | "done">("email");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/auth/otp/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }).catch(() => {});
      setStep("done");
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

          {step === "email" ? (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
          ) : (
            <div className="mt-5 space-y-4">
              <p className="flex items-start gap-2 rounded-xl bg-emerald-soft p-4 text-xs font-medium text-emerald-dark">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {locale === "en"
                    ? "If an account exists for this email, a reset OTP has been queued. Never share OTP codes with anyone."
                    : "এই ইমেইলে অ্যাকাউন্ট থাকলে একটি রিসেট OTP পাঠানো হয়েছে। কাউকে এই কোড শেয়ার করো না।"}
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
        </div>
      </main>
      <Footer />
    </div>
  );
}
