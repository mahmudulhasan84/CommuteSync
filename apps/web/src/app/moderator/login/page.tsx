"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, Mail, ArrowRight, AlertCircle, Globe, Loader2 } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLanguage } from "@/lib/language-context";
import { localizeApiError } from "@/lib/localize-api-error";

export default function ModeratorLoginPage() {
  const router = useRouter();
  const { locale, toggleLocale } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || redirecting) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/mod/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          localizeApiError(
            data?.error,
            locale,
            "Login failed. Please check your email and password.",
            "লগইন ব্যর্থ হয়েছে। ইমেইল ও পাসওয়ার্ড চেক করো।"
          )
        );
        setLoading(false);
        return;
      }
      setRedirecting(true);
      router.push("/moderator");
    } catch {
      setError(
        locale === "en"
          ? "Network error. Please try again."
          : "নেটওয়ার্ক সমস্যা। আবার চেষ্টা করো।"
      );
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900/90 p-7 shadow-2xl sm:p-9">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandMark className="h-10 w-10" />
            <div>
              <div className="text-lg font-bold tracking-tight text-white">
                CommuteSync
              </div>
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {locale === "en" ? "Moderator Panel" : "মডারেটর প্যানেল"}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-emerald-500/60 hover:text-white cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{locale === "en" ? "বাংলা" : "English"}</span>
          </button>
        </div>

        <h1 className="mt-7 text-2xl font-bold text-white">
          {locale === "en" ? "Moderator Sign In" : "মডারেটর লগইন"}
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          {locale === "en"
            ? "This panel is completely separate. Sign in with your moderator email and password to manage CommuteSync."
            : "এই প্যানেলটি সম্পূর্ণ আলাদা। তোমার মডারেটর ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করে পুরো CommuteSync পরিচালনা করো।"}
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-300">
              {locale === "en" ? "Moderator Email" : "মডারেটর ইমেইল"}
            </span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="moderator@buet.ac.bd"
                className="h-11 w-full rounded-xl border border-slate-700 bg-slate-950 pl-10 pr-3 text-sm text-white placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-300">
              {locale === "en" ? "Password" : "পাসওয়ার্ড"}
            </span>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-slate-700 bg-slate-950 pl-10 pr-3 text-sm text-white placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </label>

          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || redirecting}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 disabled:cursor-wait disabled:opacity-80 cursor-pointer"
          >
            {(loading || redirecting) && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {redirecting
                ? locale === "en"
                  ? "Opening Moderator Panel..."
                  : "মডারেটর প্যানেল খোলা হচ্ছে..."
                : loading
                  ? locale === "en"
                    ? "Signing in..."
                    : "লগইন হচ্ছে..."
                  : locale === "en"
                    ? "Enter Moderator Panel"
                    : "মডারেটর প্যানেলে ঢোকো"}
            </span>
            {!loading && !redirecting && <ArrowRight className="h-4 w-4" />}
          </button>
        </form>

        <p className="mt-6 text-center text-[11px] text-slate-500">
          {locale === "en"
            ? "Protected by isolated session & role guard · CommuteSync Control Center"
            : "সুরক্ষিত সেশন ও রোল গার্ড দ্বারা নিয়ন্ত্রিত · CommuteSync Control Center"}
        </p>
      </div>
    </div>
  );
}
