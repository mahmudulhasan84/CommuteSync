"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  Car,
  Bus,
  Users,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  ArrowLeftRight,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { useIsFemale } from "@/lib/use-is-female";
import { CORRIDORS } from "@/lib/data";

// Single source of truth derived directly from CORRIDORS
const STOPS = Array.from(
  new Map(
    CORRIDORS.flatMap((c) => c.stops).map((s) => [
      s.id,
      { id: s.id, en: s.name.en, bn: s.name.bn },
    ])
  ).values()
);

export function HeroSection() {
  const { locale } = useLanguage();
  const router = useRouter();
  const isFemale = useIsFemale();
  const [mode, setMode] = useState<"carpool" | "microbus" | "cng">("carpool");
  const [fromStop, setFromStop] = useState("kuril");
  const [toStop, setToStop] = useState("malibag");
  const [time, setTime] = useState("08:15");
  const [womenOnly, setWomenOnly] = useState(false);

  const handleMatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard/rider");
  };

  return (
    <section className="relative overflow-hidden bg-[#eef7f1] pb-14 pt-8 sm:min-h-[600px] sm:pb-16 sm:pt-12 lg:flex lg:min-h-[640px] lg:items-center">
      {/* Full-bleed Hero Background Photo */}
      <img
        src="/images/hero-commute-bg.jpg"
        alt={
          locale === "en"
            ? "Verified Dhaka students and colleagues boarding a shared carpool near Metro Rail"
            : "ঢাকায় মেট্রোরেলের পাশে ভেরিফায়েড শিক্ষার্থী ও সহকর্মীদের শেয়ার্ড কারপুল"
        }
        className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[70%_center] xl:object-right"
      />

      {/* Subtle readability overlay on mobile only — desktop stays 100% sharp & untouched */}
      <div className="pointer-events-none absolute inset-0 bg-[#eef7f1]/75 lg:hidden" />

      <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-12">
        {/* Left Column: Headline + Quick Route Matcher Card cleanly inside white-mint space */}
        <div className="max-w-[460px] space-y-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-brand" />
              {locale === "en"
                ? "Dhaka Verified Carpool & CNG Pool"
                : "ঢাকার ভেরিফায়েড কারপুল ও সিএনজি পুল"}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.14] tracking-[-0.03em] text-ink sm:text-[42px]">
              {locale === "en"
                ? "One Car. Four Verified Colleagues. 75% Less Cost."
                : "এক গাড়ি। চার ভেরিফায়েড সহযাত্রী। ৭৫% কম খরচ।"}
            </h1>

            <p className="mt-3 max-w-[420px] text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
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
                  <span>{locale === "en" ? "Car" : "কার"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMode("microbus")}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 transition-all cursor-pointer ${
                    mode === "microbus"
                      ? "bg-emerald-brand text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Bus className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Microbus" : "মাইক্রোবাস"}</span>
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
                  <span>{locale === "en" ? "CNG" : "সিএনজি"}</span>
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

              <label className={`block space-y-1 ${isFemale ? "" : "sm:col-span-2"}`}>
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

              {isFemale && (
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
              )}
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
      </div>
    </section>
  );
}
