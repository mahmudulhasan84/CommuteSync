"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Info, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface ReliabilitySourceItem {
  id: string;
  rideId: string | null;
  routeNameBn: string;
  routeNameEn: string;
  type: string;
  excluded: boolean;
  note: string | null;
  createdAt: string;
}

interface Summary {
  score: number;
  isNewMember: boolean;
  badgeBn: string | null;
  countableTotal: number;
  completedCount: number;
  lateCancelCount: number;
  noShowCount: number;
  excludedCount: number;
}

export const ReliabilityPanel = React.memo(function ReliabilityPanel({
  role,
}: {
  role: "PASSENGER" | "HOST";
}) {
  const { locale } = useLanguage();
  const [summary, setSummary] = useState<Summary | null>(null);
  const [events, setEvents] = useState<ReliabilitySourceItem[]>([]);
  const [showSources, setShowSources] = useState(true);

  const email = role === "HOST" ? "tanvir@bracbank.com" : "passenger@bracbank.com";

  useEffect(() => {
    fetch("/api/reliability", { headers: { "x-user-email": email } })
      .then((r) => r.json())
      .then((data) => {
        setSummary(data.summary ?? null);
        setEvents(data.events ?? []);
      })
      .catch(() => {});
  }, [email]);

  if (!summary) return null;

  const pct = Math.round(summary.score * 100);
  const tierIndex = summary.isNewMember ? 1 : pct >= 95 ? 3 : 2;
  const hasExcluded = events.some((ev) => ev.excluded);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-700" />
          <h3 className="text-base font-semibold text-slate-900">
            {locale === "bn" ? "রিলায়েবিলিটি রেকর্ড (A-12)" : "Reliability Record (A-12)"}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
            <Sparkles className="h-2.5 w-2.5" /> E-002 · E-013 · E-035 · E-042
          </span>
        </div>

        <div className="text-sm font-bold text-teal-800">
          {pct}% ({summary.score})
        </div>
      </div>

      {/* E-002 BlaBlaCar-Style Trust Tier Badge */}
      <div className="grid grid-cols-3 gap-2 text-xs text-center">
        <div
          className={`rounded-xl border p-2.5 ${
            tierIndex === 1
              ? "border-2 border-teal-600 bg-teal-50/50 font-bold text-teal-900"
              : "bg-slate-50 text-slate-500"
          }`}
        >
          {locale === "bn" ? "১. নতুন সদস্য (0.80)" : "1. New Member (0.80)"}
        </div>
        <div
          className={`rounded-xl border p-2.5 ${
            tierIndex === 2
              ? "border-2 border-teal-600 bg-teal-50/50 font-bold text-teal-900"
              : "bg-slate-50 text-slate-500"
          }`}
        >
          {locale === "bn" ? "২. নির্ভরযোগ্য (≥85%)" : "2. Reliable (≥85%)"}
        </div>
        <div
          className={`rounded-xl border p-2.5 ${
            tierIndex === 3
              ? "border-2 border-teal-600 bg-teal-50/50 font-bold text-teal-900"
              : "bg-slate-50 text-slate-500"
          }`}
        >
          {locale === "bn" ? "৩. অ্যাম্বাসেডর (≥95%)" : "3. Ambassador (≥95%)"}
        </div>
      </div>

      {/* E-013 4-Tile Bento Event Matrix */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5">
          <div className="text-base font-bold text-emerald-800">{summary.completedCount}</div>
          <div className="text-[11px] text-emerald-900">{locale === "bn" ? "সময়মতো" : "On-Time"}</div>
        </div>
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
          <div className="text-base font-bold text-amber-800">{summary.lateCancelCount}</div>
          <div className="text-[11px] text-amber-900">{locale === "bn" ? "দেরিতে বাতিল" : "Late Cancel"}</div>
        </div>
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5">
          <div className="text-base font-bold text-rose-800">{summary.noShowCount}</div>
          <div className="text-[11px] text-rose-900">{locale === "bn" ? "অনুপস্থিত" : "No-Show"}</div>
        </div>
        <div className="rounded-xl bg-slate-100 border border-slate-200 p-2.5">
          <div className="text-base font-bold text-slate-700">{summary.excludedCount}</div>
          <div className="text-[11px] text-slate-600">{locale === "bn" ? "বাদ দেওয়া" : "Excluded"}</div>
        </div>
      </div>

      {/* E-042 Appeal Status Tracker Stepper */}
      <div className="grid grid-cols-3 gap-2 text-xs text-center">
        <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-2 font-semibold text-slate-800">
          {locale === "bn" ? "১. আপিল জমা" : "1. Appeal Submitted"}
        </div>
        <div className="rounded-lg border border-teal-200 bg-teal-50/60 p-2 font-semibold text-slate-800">
          {locale === "bn" ? "২. মডারেটর যাচাই" : "2. Moderator Review"}
        </div>
        <div
          className={`rounded-lg border p-2 font-bold ${
            hasExcluded
              ? "bg-emerald-700 text-white border-emerald-700"
              : "bg-slate-50 text-slate-500 border-slate-200"
          }`}
        >
          {locale === "bn" ? "৩. বাদ ও রিক্যালকুলেট ✓" : "3. Excluded & Recalc ✓"}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowSources((v) => !v)}
        className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:underline"
      >
        <Info className="h-3.5 w-3.5" />
        {showSources
          ? locale === "bn"
            ? "প্রতিটি সংখ্যার উৎস লুকান"
            : "Hide event sources"
          : locale === "bn"
            ? `প্রতিটি সংখ্যার উৎস দেখুন (${events.length})`
            : `Inspect event sources (${events.length})`}
      </button>

      {/* E-035 Badge-First Source Rows */}
      {showSources && (
        <div className="space-y-1.5 text-xs">
          {events.length === 0 ? (
            <p className="p-3 rounded-xl border border-slate-200 text-slate-500">
              {locale === "bn" ? "এখনো কোনো ঘটনা রেকর্ড হয়নি (ডিফল্ট ০.৮)।" : "No events yet (default 0.8)."}
            </p>
          ) : (
            events.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-wrap items-center gap-2 rounded-lg border border-slate-200 px-3 py-2"
              >
                <span
                  className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                    ev.excluded
                      ? "bg-slate-200 text-slate-700"
                      : ev.type === "ON_TIME"
                        ? "bg-emerald-600 text-white"
                        : "bg-rose-600 text-white"
                  }`}
                >
                  {ev.excluded ? "EXCLUDED" : ev.type}
                </span>
                <span className="font-medium text-slate-900">
                  {locale === "bn" ? ev.routeNameBn : ev.routeNameEn}
                </span>
                {ev.note && <span className="text-slate-500 text-[11px]">({ev.note})</span>}
                <span className="ml-auto text-slate-400">
                  {new Date(ev.createdAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" })}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </motion.section>
  );
});
