"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ShieldCheck,
  Lock,
  EyeOff,
  Handshake,
  UserCheck,
  Star,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useIsFemale } from "@/lib/use-is-female";

export function TrustServicesSection() {
  const { locale } = useLanguage();
  const isFemale = useIsFemale();
  const [womenOnlyPreview, setWomenOnlyPreview] = useState(true);

  return (
    <section
      id="trust"
      className="relative overflow-hidden border-y border-line/70 bg-[#eef7f1] py-16 sm:py-20"
    >
      <div className="transit-paper-grid pointer-events-none absolute inset-0 opacity-50" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
            {locale === "en" ? "Visual Trust Journey" : "বিশ্বাস ও নিরাপত্তার ধাপ"}
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            {locale === "en"
              ? "How CommuteSync Protects Every Step of Your Ride"
              : "তোমার যাত্রার প্রতিটি ধাপে CommuteSync যেভাবে নিরাপত্তা দেয়"}
          </h2>
          <p className="mt-2.5 text-sm text-ink-secondary sm:text-base">
            {locale === "en"
              ? "A verified, end-to-end safety journey built for daily shared commutes in Dhaka."
              : "ঢাকার প্রতিদিনের শেয়ার্ড যাতায়াতের জন্য যাচাইকৃত ও নিরাপদ ৪-ধাপের ব্যবস্থা।"}
          </p>
        </div>

        {/* Glowing Horizontal Step Timeline (Desktop) */}
        <div className="relative mt-10 hidden items-center justify-between px-16 lg:flex">
          <div className="absolute left-24 right-24 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-500 opacity-70" />
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-brand text-sm font-bold text-white shadow-[0_0_0_6px_rgba(5,150,105,0.16)]"
            >
              {n}
            </div>
          ))}
        </div>

        {/* 4 Concept 4D Step Cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-6 lg:grid-cols-4">
          {/* STEP 1 — Policy Compliant: NO NID Required */}
          <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-bold text-emerald-dark">
              <CheckCircle2 className="h-3 w-3" />
              {locale === "en" ? "STEP 1" : "ধাপ ১"}
            </div>
            <h3 className="mt-3 text-center text-base font-bold text-ink">
              {locale === "en"
                ? "Before Joining · Verified IDs"
                : "যুক্ত হওয়ার আগে · আইডি যাচাই"}
            </h3>
            <p className="mt-1 text-center text-xs text-ink-muted">
              {locale === "en"
                ? "Vetted before entering the pool"
                : "পুলে যুক্ত হওয়ার আগেই যাচাইকৃত"}
            </p>

            <div className="mt-4 rounded-xl border border-line bg-canvas/80 p-3">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-dark">
                  <UserCheck className="h-5 w-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-brand text-[9px] text-white">
                    ✓
                  </span>
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="inline-block rounded bg-emerald-soft px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-emerald-dark">
                    {locale === "en" ? "Verified User" : "ভেরিফায়েড সদস্য"}
                  </span>
                  <div className="h-2 w-24 rounded-full bg-slate-200" />
                  <div className="h-1.5 w-16 rounded-full bg-slate-200/70" />
                </div>
              </div>
            </div>

            <ul className="mt-4 flex-1 space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <div>
                  <div className="font-semibold text-ink">
                    {locale === "en" ? "Campus Email" : "ক্যাম্পাস ইমেইল"}
                  </div>
                  <div className="text-[11px] text-ink-muted">
                    {locale === "en" ? "Verified institutional domain" : "ভেরিফায়েড প্রতিষ্ঠান ডোমেইন"}
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <div>
                  <div className="font-semibold text-ink">
                    {locale === "en" ? "Office / Student ID" : "অফিস / স্টুডেন্ট আইডি"}
                  </div>
                  <div className="text-[11px] text-ink-muted">
                    {locale === "en"
                      ? "Wiped permanently after review"
                      : "যাচাইয়ের পর স্থায়ীভাবে মুছে ফেলা হয়"}
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <div>
                  <div className="font-semibold text-ink">
                    {locale === "en" ? "No NID Required" : "কোনো NID লাগে না"}
                  </div>
                  <div className="text-[11px] text-ink-muted">
                    {locale === "en" ? "Privacy-first verification" : "গোপনীয়তা-বান্ধব যাচাইকরণ"}
                  </div>
                </div>
              </li>
            </ul>

            <div className="mt-4 rounded-full bg-emerald-soft py-1.5 text-center text-[11px] font-semibold text-emerald-dark">
              {locale === "en" ? "100% Verified Community" : "১০০% যাচাইকৃত কমিউনিটি"}
            </div>
          </article>

          {/* STEP 2 — Women-Only & Reliability */}
          <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-bold text-emerald-dark">
              <ShieldCheck className="h-3 w-3" />
              {locale === "en" ? "STEP 2" : "ধাপ ২"}
            </div>
            <h3 className="mt-3 text-center text-base font-bold text-ink">
              {locale === "en"
                ? "While Matching · Women-Only & Reliability"
                : "ম্যাচিংয়ের সময় · শুধু নারী ও নির্ভরযোগ্যতা"}
            </h3>
            <p className="mt-1 text-center text-xs text-ink-muted">
              {locale === "en"
                ? "Choose who you share your ride with"
                : "কার সাথে যাতায়াত করবে নিজেই বাছাই করো"}
            </p>

            {isFemale && (
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas/80 p-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-ink">
                    {locale === "en"
                      ? `Women-Only ${womenOnlyPreview ? "ON" : "OFF"}`
                      : `শুধু নারী ${womenOnlyPreview ? "চালু" : "বন্ধ"}`}
                  </div>
                  <div className="text-[10px] text-ink-muted">
                    {locale === "en"
                      ? "Filter women-only pools"
                      : "নারী-বান্ধব পুল ফিল্টার"}
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={womenOnlyPreview}
                  aria-label="Toggle women-only filter preview"
                  onClick={() => setWomenOnlyPreview((v) => !v)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                    womenOnlyPreview ? "bg-emerald-brand" : "bg-slate-300"
                  }`}
                >
                  <span
                    className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                      womenOnlyPreview ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            )}

            <div className="mt-5 flex flex-1 flex-col items-center justify-center">
              <div className="relative h-28 w-28">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="#059669"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${0.96 * 2 * Math.PI * 48} ${2 * Math.PI * 48}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold tabular-nums text-emerald-dark">
                    96%
                  </span>
                  <span className="text-[10px] font-medium text-ink-muted">
                    {locale === "en" ? "Host Reliability" : "হোস্ট স্কোর"}
                  </span>
                </div>
              </div>
              <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-ink-secondary">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                <span>
                  {locale === "en"
                    ? "Sample score · Attendance based"
                    : "নমুনা স্কোর · উপস্থিতির ভিত্তিতে"}
                </span>
              </div>
            </div>

            <div className="mt-4 rounded-full bg-emerald-soft py-1.5 text-center text-[11px] font-semibold text-emerald-dark">
              {locale === "en" ? "Reliable Community Matches" : "বিশ্বস্ত কমিউনিটি ম্যাচ"}
            </div>
          </article>

          {/* STEP 3 — CNG Pool & Contact Masked */}
          <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto inline-flex items-center gap-1 rounded-full bg-amber-soft px-2.5 py-0.5 text-[11px] font-bold text-amber-brand">
              <Lock className="h-3 w-3" />
              {locale === "en" ? "STEP 3" : "ধাপ ৩"}
            </div>
            <h3 className="mt-3 text-center text-base font-bold text-ink">
              {locale === "en"
                ? "CNG Pool Forming · Contact Masked"
                : "সিএনজি পুল · নম্বর গোপন"}
            </h3>
            <p className="mt-1 text-center text-xs text-ink-muted">
              {locale === "en"
                ? "Safe coordination prior to departure"
                : "যাত্রার আগে নিরাপদ সমন্বয়"}
            </p>

            <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-soft/70 px-3 py-2 text-[11px] font-semibold text-amber-900">
              <span>3/4 · 017••• •••92</span>
              <Lock className="h-3.5 w-3.5 shrink-0 text-amber-brand" />
            </div>

            <div className="mt-4 flex items-center justify-center gap-2">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-brand text-xs font-bold text-white shadow-sm"
                >
                  ✓
                </div>
              ))}
              <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-dashed border-slate-300 text-xs font-bold text-slate-400">
                +
              </div>
            </div>
            <p className="mt-1.5 text-center text-[11px] text-ink-muted">
              {locale === "en"
                ? "+1 seat available in CNG pool"
                : "সিএনজি পুলে আর ১টি সিট খালি"}
            </p>

            <div className="mt-4 flex flex-1 items-center gap-2.5 rounded-xl border border-line bg-canvas/80 p-3">
              <EyeOff className="h-4 w-4 shrink-0 text-ink-muted" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-ink">
                  {locale === "en" ? "Contact Masked" : "যোগাযোগ তথ্য গোপন"}
                </div>
                <div className="text-[10px] text-ink-muted">
                  {locale === "en"
                    ? "Hidden until everyone confirms"
                    : "সবাই নিশ্চিত না করা পর্যন্ত গোপন"}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-full bg-emerald-soft py-1.5 text-center text-[11px] font-semibold text-emerald-dark">
              {locale === "en" ? "Anti-Harassment Privacy Lock" : "গোপনীয়তা সুরক্ষা লক"}
            </div>
          </article>

          {/* STEP 4 — After Trip Ledger */}
          <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-sm transition-shadow hover:shadow-md">
            <div className="mx-auto inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-bold text-emerald-dark">
              <Handshake className="h-3 w-3" />
              {locale === "en" ? "STEP 4" : "ধাপ ৪"}
            </div>
            <h3 className="mt-3 text-center text-base font-bold text-ink">
              {locale === "en"
                ? "After Trip · Paid / Received Ledger"
                : "যাত্রার পরে · দিয়েছি / পেয়েছি খাতা"}
            </h3>
            <p className="mt-1 text-center text-xs text-ink-muted">
              {locale === "en"
                ? "1-tap mutual confirmation & clear fare"
                : "১-ট্যাপে উভয়পক্ষের হিসাব নিশ্চিতকরণ"}
            </p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-brand py-2.5 text-xs font-bold text-white shadow-sm">
                <span>{locale === "en" ? "Paid" : "দিয়েছি (Paid)"}</span>
                <span>✓</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 py-2.5 text-xs font-bold text-white shadow-sm">
                <span>
                  {locale === "en"
                    ? "Received · ৳87"
                    : "পেয়েছি (Received) · ৳৮৭"}
                </span>
                <span>✓</span>
              </div>
            </div>

            <div className="mt-4 flex-1 rounded-xl border border-line bg-canvas/80 p-3">
              <div className="text-xs font-semibold text-ink">
                {locale === "en"
                  ? "Fare: ৳87 · Mutual Confirmation"
                  : "ভাড়া: ৳৮৭ · উভয়পক্ষ নিশ্চিত"}
              </div>
              <div className="mt-1.5 flex items-center gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-emerald-brand text-emerald-brand"
                  />
                ))}
              </div>
              <div className="mt-1.5 text-[11px] text-ink-muted">
                {locale === "en" ? "Sample trip #2401 completed" : "নমুনা ট্রিপ #২৪০১ সম্পন্ন"}
              </div>
            </div>

            <div className="mt-4 rounded-full bg-emerald-soft py-1.5 text-center text-[11px] font-semibold text-emerald-dark">
              {locale === "en" ? "Zero Disputes · Clear Ledger" : "কোনো বিতর্ক নেই · স্বচ্ছ হিসাব"}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
