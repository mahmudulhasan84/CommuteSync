"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck, MailCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ORGANIZATIONS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { localizeApiError } from "@/lib/localize-api-error";

const BD_PHONE_RE = /^01[3-9]\d{8}$/;

export default function RegisterPage() {
  const { locale } = useLanguage();
  const router = useRouter();

  const [step, setStep] = useState<"form" | "otp">("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [orgDomain, setOrgDomain] = useState(ORGANIZATIONS[0].domain);
  const [otp, setOtp] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [domainMatched, setDomainMatched] = useState(true);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const emailDomain = email.trim().toLowerCase().split("@")[1] ?? "";
  const exactDomainMatch = emailDomain === orgDomain.toLowerCase();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!BD_PHONE_RE.test(phone.trim())) {
      setError(
        locale === "en"
          ? "Enter a valid 11-digit Bangladesh phone number starting with 013–019."
          : "013–019 দিয়ে শুরু ১১ সংখ্যার সঠিক মোবাইল নম্বর দাও।"
      );
      return;
    }
    if (password.length < 8) {
      setError(
        locale === "en"
          ? "Password must be at least 8 characters."
          : "পাসওয়ার্ড অন্তত ৮ অক্ষরের হতে হবে।"
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password, institutionDomain: orgDomain }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          localizeApiError(
            data?.error,
            locale,
            "Registration failed.",
            "রেজিস্ট্রেশন ব্যর্থ হয়েছে।"
          )
        );
        return;
      }
      setDomainMatched(Boolean(data.domainMatched));
      setStep("otp");
      setCooldown(60);
      setInfo(
        locale === "en"
          ? "A 6-digit OTP was sent to your email."
          : data.message ?? "তোমার ইমেইলে ৬ সংখ্যার OTP পাঠানো হয়েছে।"
      );
    } catch {
      setError(locale === "en" ? "Network error. Please try again." : "ইন্টারনেট সমস্যা। আবার চেষ্টা করো।");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          localizeApiError(data?.error, locale, "Invalid OTP.", "ভুল OTP।")
        );
        return;
      }
      if (data.nextStep === "DASHBOARD") {
        router.push("/dashboard/rider");
      } else {
        router.push("/verify");
      }
    } catch {
      setError(locale === "en" ? "Network error. Please try again." : "ইন্টারনেট সমস্যা। আবার চেষ্টা করো।");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (cooldown > 0) return;
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/otp/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          localizeApiError(
            data?.error,
            locale,
            "Could not resend OTP.",
            "OTP আবার পাঠানো যায়নি।"
          )
        );
        return;
      }
      setCooldown(60);
      setInfo(
        locale === "en"
          ? "New OTP sent to your email."
          : data.message ?? "নতুন OTP পাঠানো হয়েছে।"
      );
    } catch {
      setError(locale === "en" ? "Network error." : "ইন্টারনেট সমস্যা।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto flex w-full max-w-lg flex-1 items-center px-4 py-12">
        <div className="w-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-emerald-brand">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-xs font-semibold">
              {locale === "en" ? "Verified community signup" : "ভেরিফায়েড কমিউনিটি নিবন্ধন"}
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-ink">
            {step === "form"
              ? locale === "en"
                ? "Create your account"
                : "নতুন অ্যাকাউন্ট তৈরি করো"
              : locale === "en"
              ? "Verify email OTP"
              : "ইমেইল OTP যাচাই করো"}
          </h1>

          {step === "form" ? (
            <form onSubmit={handleRegister} className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Full name" : "পূর্ণ নাম"}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Institution / Organization" : "বিশ্ববিদ্যালয় বা প্রতিষ্ঠান"}
                </span>
                <select
                  value={orgDomain}
                  onChange={(e) => setOrgDomain(e.target.value)}
                  className="min-h-10 w-full max-w-full rounded-lg border border-line-strong bg-canvas px-3 py-2 text-sm text-ink"
                >
                  {ORGANIZATIONS.map((org) => (
                    <option key={org.domain} value={org.domain}>
                      {org.name} (@{org.domain})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Email address" : "ইমেইল ঠিকানা"}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={`name@${orgDomain}`}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                />
                {email.includes("@") && !exactDomainMatch && (
                  <p className="mt-1 text-[11px] font-medium text-amber-brand">
                    {locale === "en"
                      ? `Domain does not exactly match @${orgDomain} — you will need ID card review after OTP.`
                      : `ডোমেইনটি @${orgDomain}-এর সাথে হুবহু মিলছে না — OTP-এর পর আইডি কার্ড যাচাই লাগবে।`}
                  </p>
                )}
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Phone (BD 11 digits)" : "মোবাইল নম্বর (১১ সংখ্যা)"}
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="01712345678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm tabular-nums text-ink"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Password (min 8 chars)" : "পাসওয়ার্ড (অন্তত ৮ অক্ষর)"}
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
              </div>

              {error && (
                <p className="rounded-lg bg-amber-soft px-3 py-2 text-xs font-medium text-amber-brand">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-emerald-brand text-sm font-semibold text-white hover:bg-emerald-dark disabled:opacity-60 cursor-pointer"
              >
                {loading
                  ? locale === "en"
                    ? "Sending OTP..."
                    : "OTP পাঠানো হচ্ছে..."
                  : locale === "en"
                  ? "Register & send OTP"
                  : "রেজিস্টার ও OTP পাঠাও"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="mt-6 space-y-4">
              {info && (
                <p className="flex items-start gap-2 rounded-lg bg-emerald-soft px-3 py-2.5 text-xs font-medium text-emerald-dark">
                  <MailCheck className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{info}</span>
                </p>
              )}

              {!domainMatched && (
                <p className="rounded-lg bg-tint px-3 py-2 text-xs text-ink-secondary">
                  {locale === "en"
                    ? "After OTP verification, you will be directed to institutional ID upload."
                    : "OTP যাচাইয়ের পর তোমাকে আইডি কার্ড আপলোড পেজে পাঠানো হবে।"}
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
                  placeholder="••••••"
                  className="h-11 w-full rounded-lg border border-line-strong bg-canvas px-3 text-center text-lg font-bold tracking-[0.4em] tabular-nums text-ink"
                />
              </label>

              {error && (
                <p className="rounded-lg bg-amber-soft px-3 py-2 text-xs font-medium text-amber-brand">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="inline-flex h-10 w-full items-center justify-center rounded-lg bg-emerald-brand text-sm font-semibold text-white hover:bg-emerald-dark disabled:opacity-60 cursor-pointer"
              >
                {loading
                  ? locale === "en"
                    ? "Verifying..."
                    : "যাচাই হচ্ছে..."
                  : locale === "en"
                  ? "Verify OTP"
                  : "OTP যাচাই করো"}
              </button>

              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => setStep("form")}
                  className="text-ink-secondary hover:text-ink cursor-pointer"
                >
                  {locale === "en" ? "Change email" : "ইমেইল বদলাও"}
                </button>
                <button
                  type="button"
                  disabled={cooldown > 0 || loading}
                  onClick={handleResend}
                  className="font-semibold text-emerald-brand hover:underline disabled:text-ink-muted disabled:no-underline cursor-pointer tabular-nums"
                >
                  {cooldown > 0
                    ? locale === "en"
                      ? `Resend in ${cooldown}s`
                      : `${cooldown} সেকেন্ড পর আবার পাঠাও`
                    : locale === "en"
                    ? "Resend OTP"
                    : "আবার OTP পাঠাও"}
                </button>
              </div>
            </form>
          )}

          <p className="mt-5 text-center text-xs text-ink-secondary">
            {locale === "en" ? "Already have an account? " : "আগে থেকেই অ্যাকাউন্ট আছে? "}
            <Link href="/login" className="font-semibold text-emerald-brand hover:underline">
              {locale === "en" ? "Sign in" : "লগইন করো"}
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
