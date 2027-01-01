"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Info } from "lucide-react";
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
  const [showSources, setShowSources] = useState(false);

  useEffect(() => {
    fetch("/api/reliability")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setSummary(data.summary ?? null);
        setEvents(data.events ?? []);
      })
      .catch(() => {});
  }, []);

  if (!summary) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center space-y-2.5">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-teal-50 text-teal-700">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold text-slate-900">
          {locale === "bn" ? "রিলায়েবিলিটি রেকর্ড" : "Reliability Record"}
        </h3>
        <p className="text-xs text-slate-600 max-w-sm mx-auto">
          {locale === "bn"
            ? "তোমার সময়মতো উপস্থিতি ও নির্ভরযোগ্যতার স্কোর দেখতে লগইন করো।"
            : "Sign in to view your attendance and reliability score."}
        </p>
        <a
          href="/login"
          className="inline-flex items-center justify-center rounded-xl bg-teal-700 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-800 transition"
        >
          {locale === "bn" ? "লগইন করো" : "Sign in"}
        </a>
      </section>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-700" />
          <h3 className="text-base font-semibold text-slate-900">
            {locale === "bn" ? "রিলায়েবিলিটি রেকর্ড" : "Reliability Record"}
          </h3>
          {summary.isNewMember && (
            <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-medium">
              {locale === "bn" ? "নতুন সদস্য" : "New Member"}
            </span>
          )}
        </div>

        <div className="text-sm font-bold text-teal-800">
          {Math.round(summary.score * 100)}% ({summary.score})
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 text-center text-xs">
        <div className="rounded-xl bg-slate-50 p-2">
          <div className="font-semibold text-slate-900">{summary.completedCount}</div>
          <div className="text-[11px] text-slate-500">{locale === "bn" ? "সময়মতো" : "On-Time"}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-2">
          <div className="font-semibold text-amber-700">{summary.lateCancelCount}</div>
          <div className="text-[11px] text-slate-500">{locale === "bn" ? "দেরিতে বাতিল" : "Late Cancel"}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-2">
          <div className="font-semibold text-rose-700">{summary.noShowCount}</div>
          <div className="text-[11px] text-slate-500">{locale === "bn" ? "অনুপস্থিত" : "No-Show"}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-2">
          <div className="font-semibold text-slate-600">{summary.excludedCount}</div>
          <div className="text-[11px] text-slate-500">{locale === "bn" ? "বাদ দেওয়া" : "Excluded"}</div>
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
            ? "কারণ লুকান"
            : "Hide event sources"
          : locale === "bn"
            ? `প্রতিটি সংখ্যার উৎস দেখুন (${events.length})`
            : `Inspect event sources (${events.length})`}
      </button>

      {showSources && (
        <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 text-xs">
          {events.length === 0 ? (
            <p className="p-3 text-slate-500">
              {locale === "bn" ? "এখনো কোনো ঘটনা রেকর্ড হয়নি (ডিফল্ট ০.৮)।" : "No events yet (default 0.8)."}
            </p>
          ) : (
            events.map((ev) => (
              <div key={ev.id} className="p-2.5 flex items-center justify-between gap-2">
                <div>
                  <span className="font-medium text-slate-900">
                    {locale === "bn" ? ev.routeNameBn : ev.routeNameEn}
                  </span>
                  <span className="ml-2 text-slate-500">
                    {new Date(ev.createdAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" })}
                  </span>
                  {ev.note && <span className="ml-2 text-slate-400">({ev.note})</span>}
                </div>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {ev.excluded ? "EXCLUDED" : ev.type}
                </span>
              </div>
            ))
          )}
        </div>
      )}
    </motion.section>
  );
});
