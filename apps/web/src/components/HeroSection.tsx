"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Car,
  Users,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  ArrowLeftRight,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const STOPS = [
  { id: "kuril", en: "Kuril", bn: "কুড়িল" },
  { id: "notun-bazar", en: "Notun Bazar", bn: "নতুন বাজার" },
  { id: "badda", en: "Badda", bn: "বাড্ডা" },
  { id: "rampura", en: "Rampura", bn: "রামপুরা" },
  { id: "malibag", en: "Malibag", bn: "মালিবাগ" },
  { id: "mirpur-10", en: "Mirpur 10", bn: "মিরপুর ১০" },
  { id: "farmgate", en: "Farmgate", bn: "ফার্মগেট" },
  { id: "buet", en: "BUET / DU", bn: "বুয়েট / ঢাবি" },
];

export function HeroSection() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [mode, setMode] = useState<"carpool" | "cng">("carpool");
  const [fromStop, setFromStop] = useState("kuril");
  const [toStop, setToStop] = useState("malibag");
  const [time, setTime] = useState("08:15");
  const [womenOnly, setWomenOnly] = useState(true);

  const handleMatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard/rider");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f4faf8] via-[#f7fbfa] to-surface pb-14 pt-8 sm:pb-20 sm:pt-12">
      <div className="transit-paper-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column: Headline + Quick Route Matcher Card */}
        <div className="space-y-6 lg:col-span-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-brand" />
              {locale === "en"
                ? "Dhaka Verified Carpool & CNG Pool"
                : "ঢাকার ভেরিফায়েড কারপুল ও সিএনজি পুল"}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-ink sm:text-5xl">
              {locale === "en"
                ? "One Car. Four Verified Colleagues. 76% Less Cost."
                : "এক গাড়ি। চার ভেরিফায়েড সহযাত্রী। ৭৬% কম খরচ।"}
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {locale === "en"
                ? "Daily campus & office ride-sharing for Dhaka's verified commuters. Pool comfortable cars or CNGs along Pragati Sarani, Gulshan, BUET/DU, and Motijheel."
                : "ঢাকার ভেরিফায়েড ছাত্র ও চাকরিজীবীদের প্রতিদিনের নিরাপদ যাতায়াত। প্রগতি সরণি, গুলশান, বুয়েট/ঢাবি ও মতিঝিল রুটে গাড়ি বা সিএনজি শেয়ার করো।"}
            </p>
          </div>

          {/* Quick Route Matcher Card */}
          <form
            onSubmit={handleMatchSubmit}
            className="rounded-2xl border border-line bg-surface p-4 shadow-[0_12px_35px_-12px_rgba(15,23,42,0.12)] sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-ink">
                <ArrowLeftRight className="h-4 w-4 text-emerald-brand" />
                <span>
                  {locale === "en" ? "Quick Route Matcher" : "দ্রুত রুট ম্যাচিং"}
                </span>
              </div>

              <div className="inline-flex rounded-xl border border-line bg-canvas p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setMode("carpool")}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer ${
                    mode === "carpool"
                      ? "bg-emerald-brand text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Car className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Carpool" : "কারপুল"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("cng")}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer ${
                    mode === "cng"
                      ? "bg-emerald-brand text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "CNG Pool" : "সিএনজি পুল"}</span>
                </button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-ink-secondary">
                  {locale === "en" ? "From" : "ওঠার স্টপ"}
                </span>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <select
                    value={fromStop}
                    onChange={(e) => setFromStop(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-canvas/70 pl-9 pr-3 text-sm font-semibold text-ink focus:border-emerald-brand focus:bg-surface focus:outline-none"
                  >
                    {STOPS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {locale === "en" ? s.en : s.bn}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-ink-secondary">
                  {locale === "en" ? "To" : "নামার স্টপ"}
                </span>
                <div className="relative">
                  <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-brand" />
                  <select
                    value={toStop}
                    onChange={(e) => setToStop(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-canvas/70 pl-9 pr-3 text-sm font-semibold text-ink focus:border-emerald-brand focus:bg-surface focus:outline-none"
                  >
                    {STOPS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {locale === "en" ? s.en : s.bn}
                      </option>
                    ))}
                  </select>
                </div>
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] font-semibold text-ink-secondary">
                  {locale === "en" ? "Time" : "যাত্রার সময়"}
                </span>
                <div className="relative">
                  <Clock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="h-11 w-full rounded-xl border border-line bg-canvas/70 pl-9 pr-3 text-sm font-semibold text-ink focus:border-emerald-brand focus:bg-surface focus:outline-none"
                  />
                </div>
              </label>

              <div className="flex flex-col justify-end">
                <div className="flex h-11 items-center justify-between gap-2 rounded-xl border border-line bg-canvas/70 px-3">
                  <span className="truncate text-xs font-semibold text-ink">
                    {locale === "en" ? "Women-Only" : "শুধু নারী"}
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={womenOnly}
                    aria-label="Toggle women-only pool filter"
                    onClick={() => setWomenOnly((v) => !v)}
                    className={`relative h-5 w-10 shrink-0 rounded-full transition-colors cursor-pointer ${
                      womenOnly ? "bg-emerald-brand" : "bg-slate-300"
                    }`}
                  >
                    <span
                      className={`absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                        womenOnly ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-brand px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-dark cursor-pointer"
            >
              <span>{locale === "en" ? "Match Rides" : "রাইড খুঁজো"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-ink-muted">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-brand" />
              <span>
                {locale === "en"
                  ? "Closed campus & office pilot · Instant segment matching"
                  : "ক্যাম্পাস ও অফিস পাইলট · তাৎক্ষণিক রুট ম্যাচিং"}
              </span>
            </p>
          </form>
        </div>

        {/* Right Column: Isometric 3D Dhaka Map Illustration + Clean Floating Cards */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-line/70 bg-[#f7faf9] shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)]">
            <img
              src="/images/hero-dhaka-map.jpg"
              alt={
                locale === "en"
                  ? "Isometric illustration of Dhaka commute corridor"
                  : "ঢাকার শেয়ার্ড রুট করিডোরের ইলাস্ট্রেশন"
              }
              className="h-full w-full object-cover"
            />

            {/* Soft top/bottom readability sheen */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/25 via-transparent to-white/10" />

            {/* Floating Match Score Card (Top-Left) */}
            <div className="absolute left-3 top-3 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:left-5 sm:top-5 sm:px-3.5 sm:py-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-brand">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-ink sm:text-sm">
                  {locale === "en" ? "Match Score 94/100" : "ম্যাচ স্কোর ৯৪/১০০"}
                </div>
                <div className="text-[10px] text-ink-muted">
                  {locale === "en" ? "Colleague Match" : "সহকর্মী ম্যাচ"}
                </div>
              </div>
            </div>

            {/* Floating Fair Split Card (Mid-Right) */}
            <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:right-5 sm:px-3.5 sm:py-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-soft text-xs font-extrabold text-amber-brand">
                ৳75
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-ink sm:text-sm">
                  {locale === "en" ? "৳75 Fair Split" : "৳৭৫ ন্যায্য ভাগ"}
                </div>
                <div className="text-[10px] text-ink-muted">
                  {locale === "en" ? "Per Seat · Sample" : "প্রতি সিট · নমুনা"}
                </div>
              </div>
            </div>

            {/* Floating Verified IDs Card (Bottom-Left) — Policy Compliant: NO NID */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-sm sm:bottom-5 sm:left-5 sm:px-3.5 sm:py-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-emerald-brand">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <div className="text-xs font-bold text-ink sm:text-sm">
                  {locale === "en" ? "100% Verified IDs" : "১০০% যাচাইকৃত আইডি"}
                </div>
                <div className="text-[10px] text-ink-muted">
                  {locale === "en"
                    ? "Campus & Office Email Verified"
                    : "ক্যাম্পাস ও অফিস ইমেইল যাচাইকৃত"}
                </div>
              </div>
            </div>

            {/* Clean Corridor Stop Label Strip (Bottom-Right) */}
            <div className="absolute bottom-3 right-3 hidden items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-bold text-emerald-dark shadow sm:inline-flex">
              <span>{locale === "en" ? "Kuril" : "কুড়িল"}</span>
              <span className="text-ink-muted">→</span>
              <span>{locale === "en" ? "Badda" : "বাড্ডা"}</span>
              <span className="text-ink-muted">→</span>
              <span>{locale === "en" ? "Malibag" : "মালিবাগ"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
