"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  Receipt,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A06VarietyConfig } from "./a06-catalog";

type SMod =
  | "est-vs-final"
  | "pair-table"
  | "pair-list"
  | "action-buttons"
  | "dispute-alert"
  | "stepper-3"
  | "receipt-invoice"
  | "recharts-trend"
  | "donut-balance"
  | "kanban-status"
  | "timeline-audit"
  | "proportional-bar"
  | "bento-kpis"
  | "ticket-slip"
  | "cron-demo"
  | "mobile-bar"
  | "accordion-months"
  | "waterfall-carry";

const PRESETS_50: Array<{ primary: SMod; secondary?: SMod; kpi: boolean }> = [
  // S-001 .. S-010
  { primary: "est-vs-final", kpi: false },
  { primary: "est-vs-final", secondary: "action-buttons", kpi: false },
  { primary: "bento-kpis", secondary: "pair-table", kpi: false },
  { primary: "bento-kpis", kpi: false },
  { primary: "receipt-invoice", kpi: false },
  { primary: "pair-list", secondary: "action-buttons", kpi: true },
  { primary: "ticket-slip", secondary: "est-vs-final", kpi: false },
  { primary: "accordion-months", kpi: false },
  { primary: "mobile-bar", secondary: "est-vs-final", kpi: false },
  { primary: "accordion-months", secondary: "pair-list", kpi: false },

  // S-011 .. S-020
  { primary: "pair-table", kpi: false },
  { primary: "pair-table", secondary: "proportional-bar", kpi: true },
  { primary: "pair-table", secondary: "ticket-slip", kpi: false },
  { primary: "pair-list", kpi: false },
  { primary: "pair-table", secondary: "receipt-invoice", kpi: false },
  { primary: "pair-list", secondary: "dispute-alert", kpi: false },
  { primary: "kanban-status", kpi: false },
  { primary: "timeline-audit", kpi: false },
  { primary: "pair-table", secondary: "bento-kpis", kpi: false },
  { primary: "mobile-bar", secondary: "pair-list", kpi: false },

  // S-021 .. S-030
  { primary: "action-buttons", kpi: false },
  { primary: "dispute-alert", secondary: "action-buttons", kpi: false },
  { primary: "stepper-3", kpi: false },
  { primary: "receipt-invoice", secondary: "action-buttons", kpi: false },
  { primary: "stepper-3", secondary: "pair-list", kpi: false },
  { primary: "dispute-alert", kpi: true },
  { primary: "proportional-bar", secondary: "stepper-3", kpi: false },
  { primary: "bento-kpis", secondary: "dispute-alert", kpi: false },
  { primary: "ticket-slip", secondary: "action-buttons", kpi: false },
  { primary: "mobile-bar", kpi: true },

  // S-031 .. S-040
  { primary: "recharts-trend", kpi: false },
  { primary: "donut-balance", kpi: false },
  { primary: "recharts-trend", secondary: "bento-kpis", kpi: false },
  { primary: "proportional-bar", kpi: true },
  { primary: "waterfall-carry", kpi: false },
  { primary: "recharts-trend", secondary: "pair-list", kpi: false },
  { primary: "donut-balance", secondary: "recharts-trend", kpi: false },
  { primary: "pair-table", secondary: "recharts-trend", kpi: false },
  { primary: "timeline-audit", secondary: "recharts-trend", kpi: false },
  { primary: "mobile-bar", secondary: "donut-balance", kpi: false },

  // S-041 .. S-050
  { primary: "pair-table", secondary: "action-buttons", kpi: true },
  { primary: "receipt-invoice", secondary: "donut-balance", kpi: true },
  { primary: "timeline-audit", secondary: "pair-table", kpi: true },
  { primary: "bento-kpis", secondary: "recharts-trend", kpi: false },
  { primary: "waterfall-carry", secondary: "receipt-invoice", kpi: false },
  { primary: "cron-demo", secondary: "pair-table", kpi: false },
  { primary: "stepper-3", secondary: "recharts-trend", kpi: false },
  { primary: "kanban-status", secondary: "recharts-trend", kpi: false },
  { primary: "ticket-slip", secondary: "timeline-audit", kpi: true },
  { primary: "mobile-bar", secondary: "cron-demo", kpi: true },
];

const TREND_DATA = [
  { month: "Oct", taka: 1420 },
  { month: "Nov", taka: 1680 },
  { month: "Dec (Est)", taka: 1250 },
];

export const A06LivePreview = React.memo(function A06LivePreview({
  variety,
  onSelect,
}: {
  variety: A06VarietyConfig;
  onSelect?: (v: A06VarietyConfig) => void;
}) {
  const [role, setRole] = useState<"PASSENGER" | "HOST">("PASSENGER");
  const [paid, setPaid] = useState(false);
  const [disputed, setDisputed] = useState(false);

  const isDark = variety.theme === "dark";
  const shellClass = isDark
    ? "bg-slate-950 text-slate-100 border-slate-800"
    : variety.theme === "glass"
      ? "bg-gradient-to-br from-teal-50/80 via-white to-violet-50/70 text-slate-900 border-teal-200/80 backdrop-blur"
      : variety.theme === "warm"
        ? "bg-amber-50/70 text-stone-900 border-amber-200"
        : variety.theme === "contrast"
          ? "bg-white text-black border-2 border-slate-900"
          : "bg-white text-slate-900 border-slate-200";

  const cardClass = isDark
    ? "bg-slate-900 border-slate-800 text-slate-100"
    : variety.theme === "contrast"
      ? "bg-slate-50 border-2 border-slate-900 text-black"
      : "bg-slate-50/80 border-slate-200 text-slate-900";

  const preset = PRESETS_50[(variety.id - 1) % PRESETS_50.length];

  const renderMod = (mod: SMod) => {
    switch (mod) {
      case "est-vs-final":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className={`rounded-xl border p-3.5 ${cardClass}`}>
              <div className="text-[11px] opacity-75">চলতি মাস (২০২৬-১২) · প্রাক্কলিত</div>
              <div className="text-xl font-bold mt-1">৳1,250</div>
              <div className="text-[10px] text-teal-600 mt-1">মাস শেষে চূড়ান্ত হবে</div>
            </div>
            <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-3.5 text-amber-950">
              <div className="text-[11px] font-semibold">বিগত মাস (২০২৬-১১) · চূড়ান্ত</div>
              <div className="text-xl font-bold mt-1">৳1,680</div>
              <div className="text-[10px] mt-1">Due: 08 Dec (+7 days)</div>
            </div>
          </div>
        );

      case "pair-table":
        return (
          <div className="overflow-x-auto rounded-xl border border-slate-200/70">
            <table className="w-full text-left text-xs">
              <thead className={isDark ? "bg-slate-800" : "bg-slate-100"}>
                <tr><th className="px-3 py-2">Month</th><th className="px-3 py-2">Pair</th><th className="px-3 py-2">Due</th><th className="px-3 py-2 text-right">Amount</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-200/40 font-mono">
                <tr><td className="px-3 py-2">2026-11</td><td className="px-3 py-2 font-sans">Rashedul → Tanvir</td><td className="px-3 py-2">08 Dec</td><td className="px-3 py-2 text-right font-bold">৳1,200</td></tr>
                <tr><td className="px-3 py-2">2026-11</td><td className="px-3 py-2 font-sans">Rashedul → Nadia</td><td className="px-3 py-2">08 Dec</td><td className="px-3 py-2 text-right font-bold">৳480</td></tr>
              </tbody>
            </table>
          </div>
        );

      case "pair-list":
        return (
          <div className="space-y-2 text-xs">
            {[{ host: "Tanvir Ahmed", amt: "৳1,200" }, { host: "Nadia Rahman", amt: "৳480" }].map((p) => (
              <div key={p.host} className={`rounded-xl border px-3 py-2 flex items-center justify-between ${cardClass}`}>
                <span className="font-semibold">2026-11 · {p.host}</span>
                <span className="font-mono font-bold text-teal-700">{p.amt}</span>
              </div>
            ))}
          </div>
        );

      case "action-buttons":
        return (
          <div className={`rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs ${cardClass}`}>
            <div>
              <div className="font-bold">2026-11 Settlement · ৳1,200</div>
              <div className="text-[11px] opacity-75">Status: {disputed ? "DISPUTED (Report created)" : paid ? "PAID (Awaiting Host)" : "UNPAID"}</div>
            </div>
            <div className="flex gap-1.5">
              {role === "PASSENGER" ? (
                <button type="button" onClick={() => { setPaid(true); setDisputed(false); }} className="rounded-lg bg-teal-700 px-3 py-1.5 text-white font-semibold">
                  {paid ? "দিয়েছি ✓" : "দিয়েছি"}
                </button>
              ) : (
                <>
                  <button type="button" onClick={() => setDisputed(false)} className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-white font-semibold">পেয়েছি</button>
                  <button type="button" onClick={() => { setDisputed(true); setPaid(false); }} className="rounded-lg border border-rose-400 px-2.5 py-1.5 text-rose-600 font-semibold">পাইনি</button>
                </>
              )}
            </div>
          </div>
        );

      case "dispute-alert":
        return (
          <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-900 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" /> Host &apos;পাইনি&apos; বললে paidAt খালি হয়ে স্বয়ংক্রিয় বিরোধের Report তৈরি হয়।
          </div>
        );

      case "stepper-3":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            {["1. Issued (+7d due)", "2. Rider 'দিয়েছি'", "3. Host 'পেয়েছি'"].map((s, i) => (
              <div key={s} className={`rounded-xl border p-2.5 font-semibold ${i === 0 || (i === 1 && paid) ? "border-teal-600 bg-teal-50/50 text-teal-900" : cardClass}`}>{s}</div>
            ))}
          </div>
        );

      case "receipt-invoice":
        return (
          <div className={`rounded-xl border border-dashed divide-y divide-dashed font-mono text-xs ${cardClass}`}>
            <div className="px-3.5 py-2 flex justify-between font-bold"><span className="inline-flex items-center gap-1"><Receipt className="h-3.5 w-3.5" /> STATEMENT 2026-11</span><span>৳1,680</span></div>
            <div className="px-3.5 py-2 flex justify-between"><span>Issued At</span><span>01 Dec 2026</span></div>
            <div className="px-3.5 py-2 flex justify-between text-amber-600 font-bold"><span>Due At (+7 days)</span><span>08 Dec 2026</span></div>
          </div>
        );

      case "recharts-trend":
        return (
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={TREND_DATA} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="taka" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );

      case "donut-balance":
        return (
          <div className="flex items-center justify-center gap-5 text-xs py-1">
            <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ background: "conic-gradient(#0f766e 0% 71%, #f59e0b 71% 100%)" }}>
              <div className={`h-14 w-14 rounded-full flex items-center justify-center font-bold ${isDark ? "bg-slate-950" : "bg-white"}`}>৳1,680</div>
            </div>
            <div className="space-y-1">
              <div><span className="inline-block h-2 w-2 rounded-full bg-teal-700 mr-1.5" />Tanvir: <b>৳1,200</b></div>
              <div><span className="inline-block h-2 w-2 rounded-full bg-amber-500 mr-1.5" />Nadia: <b>৳480</b></div>
            </div>
          </div>
        );

      case "kanban-status":
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div className="font-bold text-amber-600 mb-1">UNPAID</div><div>Nadia · ৳480</div></div>
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div className="font-bold text-sky-600 mb-1">PAID</div><div>Tanvir · ৳1,200</div></div>
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div className="font-bold text-emerald-600 mb-1">CONFIRMED</div><div>Oct · ৳1,420</div></div>
          </div>
        );

      case "timeline-audit":
        return (
          <div className="relative pl-4 space-y-2 text-xs before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-teal-600/30">
            <div className={`rounded-lg border p-2 ${cardClass}`}><b>01 Dec</b> · Statement issued (Due 08 Dec)</div>
            <div className={`rounded-lg border p-2 ${cardClass}`}><b>04 Dec</b> · Rider clicked &apos;দিয়েছি&apos;</div>
          </div>
        );

      case "proportional-bar":
        return (
          <div className="space-y-1.5 text-xs">
            <div className="h-6 rounded-xl overflow-hidden flex text-[11px] font-bold text-white">
              <div className="bg-teal-700 flex items-center justify-center" style={{ width: "71%" }}>Tanvir ৳1,200</div>
              <div className="bg-amber-500 flex items-center justify-center" style={{ width: "29%" }}>Nadia ৳480</div>
            </div>
            <div className="text-[11px] opacity-75">Settlement যোগফল (৳1,680) = লেজার মোট</div>
          </div>
        );

      case "bento-kpis":
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className={`rounded-xl border p-3 ${cardClass}`}><div className="opacity-70">Est. Dec</div><div className="text-lg font-bold">৳1,250</div></div>
            <div className={`rounded-xl border p-3 ${cardClass}`}><div className="opacity-70">Nov Due</div><div className="text-lg font-bold text-amber-600">৳1,680</div></div>
            <div className="rounded-xl border border-teal-600/50 bg-teal-50/40 p-3 text-teal-900"><div className="font-semibold">Due Date</div><div className="text-lg font-bold">08 Dec</div></div>
          </div>
        );

      case "ticket-slip":
        return (
          <div className={`rounded-xl border-l-4 border-l-teal-700 border p-3 flex items-center justify-between text-xs ${cardClass}`}>
            <div><div className="font-bold">2026-11 · Rashedul → Tanvir</div><div className="text-[11px] opacity-75 inline-flex items-center gap-1"><CalendarClock className="h-3 w-3" /> Due 08 Dec</div></div>
            <div className="font-mono font-bold text-teal-700">৳1,200</div>
          </div>
        );

      case "cron-demo":
        return (
          <div className={`rounded-xl border p-3 flex flex-wrap items-center justify-between gap-2 text-xs ${cardClass}`}>
            <span className="font-semibold">Moderator Demo Cron (CRON_SECRET guarded): 2026-11</span>
            <button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1 font-semibold">Run cost.monthly</button>
          </div>
        );

      case "mobile-bar":
        return (
          <div className={`rounded-2xl border p-3 flex items-center justify-between text-xs ${cardClass}`}>
            <div><div className="font-bold inline-flex items-center gap-1"><CreditCard className="h-3.5 w-3.5" /> ৳1,680 Due</div><div className="text-[10px] opacity-70">By 08 Dec</div></div>
            <button type="button" onClick={() => setPaid(true)} className="rounded-xl bg-teal-700 px-3.5 py-1.5 font-bold text-white">{paid ? "দিয়েছি ✓" : "দিয়েছি"}</button>
          </div>
        );

      case "accordion-months":
        return (
          <div className="space-y-2 text-xs">
            <div className={`rounded-xl border p-3 ${cardClass}`}><b>2026-12 (প্রাক্কলিত)</b> · ৳1,250</div>
            <div className={`rounded-xl border p-3 ${cardClass}`}><b>2026-11 (চূড়ান্ত)</b> · ৳1,680 (২টি Settlement)</div>
          </div>
        );

      case "waterfall-carry":
        return (
          <div className="space-y-1.5 text-xs">
            <div className={`rounded-lg border px-3 py-1.5 flex justify-between ${cardClass}`}><span>নভেম্বর মূল লেজার</span><b>৳1,630</b></div>
            <div className={`rounded-lg border px-3 py-1.5 flex justify-between ${cardClass}`}><span>ইস্যু-পরবর্তী সংশোধন (পরের মাসে যোগ)</span><b className="text-amber-600">+৳50</b></div>
            <div className={`rounded-lg border px-3 py-1.5 flex justify-between font-bold text-teal-700 ${cardClass}`}><span>মোট প্রদেয়</span><b>৳1,680</b></div>
          </div>
        );
    }
  };

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0.75, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`rounded-2xl border p-5 shadow-sm space-y-4 ${shellClass}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-[11px] font-bold">
            <Sparkles className="h-3 w-3" />
            {variety.code}
          </span>
          <span className="ml-2 text-sm font-bold">
            {variety.nameBn} — {variety.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRole((r) => (r === "PASSENGER" ? "HOST" : "PASSENGER"))}
            className="rounded-lg border border-slate-300 bg-white text-slate-800 px-2.5 py-1 text-[11px] font-medium"
          >
            View as: {role}
          </button>
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-800 font-medium">
            {variety.stack}
          </span>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(variety)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-teal-800"
            >
              <CheckCircle2 className="h-3 w-3" />
              Select {variety.code}
            </button>
          )}
        </div>
      </div>

      <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
        {variety.description}
      </p>

      {preset.kpi && (
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className={`rounded-lg border px-3 py-1.5 ${cardClass}`}><TrendingUp className="inline h-3 w-3 mr-1" />Dec Est: <b>৳1,250</b></div>
          <div className={`rounded-lg border px-3 py-1.5 ${cardClass}`}>Nov Due: <b className="text-amber-600">৳1,680</b></div>
          <div className={`rounded-lg border px-3 py-1.5 ${cardClass}`}>Due At: <b>08 Dec</b></div>
        </div>
      )}

      {preset.secondary ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6">{renderMod(preset.primary)}</div>
          <div className="md:col-span-6">{renderMod(preset.secondary)}</div>
        </div>
      ) : (
        renderMod(preset.primary)
      )}
    </motion.div>
  );
});
