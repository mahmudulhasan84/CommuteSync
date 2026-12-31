"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Lock,
  Receipt,
  ShieldAlert,
  Sparkles,
  UserCheck,
  UserX,
} from "lucide-react";
import type { A05VarietyConfig } from "./a05-catalog";

interface RiderMark {
  id: string;
  name: string;
  seg: string;
  status: "BOARDED" | "NO_SHOW";
  shareTaka: number;
  maxShareTaka: number;
}

const INITIAL_RIDERS: RiderMark[] = [
  { id: "u1", name: "Rashedul Islam", seg: "0 → 9", status: "BOARDED", shareTaka: 120, maxShareTaka: 150 },
  { id: "u2", name: "Sadia Islam", seg: "4 → 9", status: "NO_SHOW", shareTaka: 0, maxShareTaka: 100 },
];

type VisualModule =
  | "checklist-rows"
  | "checklist-cards"
  | "stepper-horiz"
  | "stepper-vert"
  | "table-3col"
  | "table-4col-poisha"
  | "receipt-paper"
  | "timeline-hash"
  | "fee-meter"
  | "donut-payout"
  | "bento-3tile"
  | "bento-4tile"
  | "kanban-cols"
  | "moderator-form"
  | "mobile-dock"
  | "wizard-tabs"
  | "reminder-banner"
  | "proportional-bar"
  | "lock-modal"
  | "ticket-stub";

const UNIQUE_PRESETS: Array<{
  primary: VisualModule;
  secondary?: VisualModule;
  kpiStrip: boolean;
  compact: boolean;
}> = [
  // L-001 .. L-010 (Attendance Checklists - 10 distinct forms)
  { primary: "checklist-rows", kpiStrip: false, compact: false },
  { primary: "checklist-rows", secondary: "receipt-paper", kpiStrip: false, compact: false },
  { primary: "checklist-cards", kpiStrip: true, compact: false },
  { primary: "checklist-cards", secondary: "donut-payout", kpiStrip: false, compact: false },
  { primary: "wizard-tabs", secondary: "checklist-rows", kpiStrip: false, compact: false },
  { primary: "checklist-rows", secondary: "fee-meter", kpiStrip: false, compact: true },
  { primary: "table-3col", secondary: "checklist-rows", kpiStrip: false, compact: false },
  { primary: "bento-3tile", secondary: "checklist-cards", kpiStrip: false, compact: false },
  { primary: "mobile-dock", secondary: "checklist-rows", kpiStrip: false, compact: true },
  { primary: "stepper-horiz", secondary: "checklist-cards", kpiStrip: false, compact: false },

  // L-011 .. L-020 (Step-Gated Trip End - 10 distinct forms)
  { primary: "stepper-horiz", kpiStrip: false, compact: false },
  { primary: "stepper-vert", kpiStrip: true, compact: false },
  { primary: "stepper-horiz", secondary: "proportional-bar", kpiStrip: false, compact: false },
  { primary: "reminder-banner", secondary: "checklist-rows", kpiStrip: false, compact: false },
  { primary: "wizard-tabs", kpiStrip: false, compact: false },
  { primary: "lock-modal", kpiStrip: false, compact: false },
  { primary: "bento-4tile", kpiStrip: false, compact: false },
  { primary: "lock-modal", secondary: "receipt-paper", kpiStrip: false, compact: false },
  { primary: "timeline-hash", secondary: "stepper-horiz", kpiStrip: false, compact: false },
  { primary: "mobile-dock", kpiStrip: true, compact: true },

  // L-021 .. L-030 (Immutable Ledgers - 10 distinct forms)
  { primary: "table-3col", kpiStrip: false, compact: false },
  { primary: "receipt-paper", kpiStrip: false, compact: false },
  { primary: "timeline-hash", kpiStrip: false, compact: false },
  { primary: "table-4col-poisha", kpiStrip: true, compact: false },
  { primary: "receipt-paper", secondary: "donut-payout", kpiStrip: false, compact: false },
  { primary: "table-4col-poisha", kpiStrip: false, compact: false },
  { primary: "ticket-stub", kpiStrip: false, compact: false },
  { primary: "timeline-hash", secondary: "bento-3tile", kpiStrip: true, compact: false },
  { primary: "bento-3tile", kpiStrip: false, compact: false },
  { primary: "mobile-dock", secondary: "receipt-paper", kpiStrip: false, compact: true },

  // L-031 .. L-040 (50% Fee & Adjustments - 10 distinct forms)
  { primary: "fee-meter", kpiStrip: false, compact: false },
  { primary: "moderator-form", kpiStrip: false, compact: false },
  { primary: "fee-meter", secondary: "proportional-bar", kpiStrip: true, compact: false },
  { primary: "moderator-form", secondary: "timeline-hash", kpiStrip: false, compact: false },
  { primary: "kanban-cols", kpiStrip: false, compact: false },
  { primary: "moderator-form", secondary: "receipt-paper", kpiStrip: false, compact: false },
  { primary: "fee-meter", secondary: "table-3col", kpiStrip: false, compact: false },
  { primary: "timeline-hash", secondary: "moderator-form", kpiStrip: false, compact: false },
  { primary: "bento-4tile", secondary: "fee-meter", kpiStrip: false, compact: false },
  { primary: "receipt-paper", secondary: "moderator-form", kpiStrip: false, compact: false },

  // L-041 .. L-050 (Pro Settlement Consoles - 10 distinct forms)
  { primary: "checklist-cards", secondary: "table-3col", kpiStrip: true, compact: false },
  { primary: "table-4col-poisha", secondary: "proportional-bar", kpiStrip: true, compact: false },
  { primary: "timeline-hash", secondary: "table-4col-poisha", kpiStrip: true, compact: false },
  { primary: "bento-4tile", secondary: "donut-payout", kpiStrip: false, compact: false },
  { primary: "ticket-stub", secondary: "receipt-paper", kpiStrip: true, compact: false },
  { primary: "stepper-vert", secondary: "table-3col", kpiStrip: false, compact: false },
  { primary: "kanban-cols", secondary: "checklist-rows", kpiStrip: false, compact: false },
  { primary: "donut-payout", secondary: "fee-meter", kpiStrip: true, compact: false },
  { primary: "moderator-form", secondary: "bento-3tile", kpiStrip: true, compact: false },
  { primary: "proportional-bar", secondary: "mobile-dock", kpiStrip: true, compact: true },
];

export const A05LivePreview = React.memo(function A05LivePreview({
  variety,
  onSelect,
}: {
  variety: A05VarietyConfig;
  onSelect?: (v: A05VarietyConfig) => void;
}) {
  const [riders, setRiders] = useState<RiderMark[]>(INITIAL_RIDERS);
  const [settled, setSettled] = useState(false);
  const [wizardTab, setWizardTab] = useState<"ATTENDANCE" | "LEDGER">("ATTENDANCE");

  const toggleStatus = (id: string, next: "BOARDED" | "NO_SHOW") => {
    setRiders((prev) => prev.map((r) => (r.id === id ? { ...r, status: next } : r)));
  };

  const completedCollected = riders
    .filter((r) => r.status === "BOARDED")
    .reduce((sum, r) => sum + r.shareTaka, 0);
  const hostBaseShare = Math.max(0, 300 - completedCollected);
  const rawNoShowFees = riders
    .filter((r) => r.status === "NO_SHOW")
    .reduce((sum, r) => sum + Math.floor(r.maxShareTaka * 0.5), 0);
  const cappedFees = Math.min(rawNoShowFees, hostBaseShare);
  const hostNet = Math.max(0, hostBaseShare - cappedFees);
  const hostCredit = completedCollected + cappedFees;

  const isDark = variety.theme === "dark";
  const shellClass = isDark
    ? "bg-slate-950 text-slate-100 border-slate-800"
    : variety.theme === "glass"
      ? "bg-gradient-to-br from-emerald-50/80 via-white to-sky-50/80 text-slate-900 border-teal-200/80 backdrop-blur"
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

  const preset = UNIQUE_PRESETS[(variety.id - 1) % UNIQUE_PRESETS.length];

  const renderModule = (mod: VisualModule) => {
    switch (mod) {
      case "checklist-rows":
        return (
          <div className="space-y-2">
            {riders.map((r) => (
              <div key={r.id} className={`rounded-xl border p-3 flex flex-wrap items-center justify-between gap-2 text-xs ${cardClass}`}>
                <div>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-[11px] opacity-75">Seg {r.seg} · Max ৳{r.maxShareTaka}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleStatus(r.id, "BOARDED")}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold border ${
                      r.status === "BOARDED" ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-700 border-slate-300"
                    }`}
                  >
                    <UserCheck className="h-3.5 w-3.5" /> উঠেছেন
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleStatus(r.id, "NO_SHOW")}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold border ${
                      r.status === "NO_SHOW" ? "bg-rose-600 text-white border-rose-600" : "bg-white text-slate-700 border-slate-300"
                    }`}
                  >
                    <UserX className="h-3.5 w-3.5" /> আসেননি
                  </button>
                </div>
              </div>
            ))}
          </div>
        );

      case "checklist-cards":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {riders.map((r) => (
              <div
                key={r.id}
                onClick={() => toggleStatus(r.id, r.status === "BOARDED" ? "NO_SHOW" : "BOARDED")}
                className={`cursor-pointer rounded-xl border-2 p-3.5 space-y-2 transition ${
                  r.status === "BOARDED" ? "border-emerald-500 bg-emerald-50/40 text-slate-900" : "border-rose-500 bg-rose-50/40 text-slate-900"
                }`}
              >
                <div className="flex justify-between items-center font-bold">
                  <span>{r.name}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-white border">{r.status}</span>
                </div>
                <div className="text-[11px] opacity-80">Click card to toggle · Seg {r.seg}</div>
              </div>
            ))}
          </div>
        );

      case "stepper-horiz":
        return (
          <div className="space-y-2.5 text-xs">
            <div className="grid grid-cols-3 gap-2">
              {["1. Attendance", "2. Settle (50% Cap)", "3. Immutable Lock"].map((lbl, idx) => (
                <div key={lbl} className={`rounded-xl border p-2.5 font-semibold flex items-center gap-1.5 ${idx === 0 || settled ? "border-teal-600 bg-teal-50/60 text-teal-900" : cardClass}`}>
                  <ArrowRight className="h-3 w-3 shrink-0" /> {lbl}
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setSettled((s) => !s)} className="rounded-xl bg-teal-700 px-3.5 py-1.5 font-semibold text-white">
              {settled ? "Locked ✓" : "রাইড শেষ করুন"}
            </button>
          </div>
        );

      case "stepper-vert":
        return (
          <div className="space-y-2 text-xs">
            {["Step 1: Verify ACCEPTED riders", "Step 2: Run splitTrip + 50% late fee", "Step 3: Write unique LedgerEntry"].map((lbl, i) => (
              <div key={lbl} className={`rounded-lg border px-3 py-2 flex items-center justify-between ${cardClass}`}>
                <span className="font-semibold">{lbl}</span>
                <span className="text-[11px] text-teal-600 font-bold">{i === 0 || settled ? "DONE" : "READY"}</span>
              </div>
            ))}
          </div>
        );

      case "table-3col":
        return (
          <div className="overflow-x-auto rounded-xl border border-slate-200/70">
            <table className="w-full text-left text-xs">
              <thead className={isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"}>
                <tr><th className="px-3 py-2">User</th><th className="px-3 py-2">Type</th><th className="px-3 py-2 text-right">Amount</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-200/40 font-mono">
                {riders.map((r) => (
                  <tr key={r.id}>
                    <td className="px-3 py-2 font-sans font-semibold">{r.name}</td>
                    <td className="px-3 py-2">{r.status === "BOARDED" ? "RIDE_SHARE" : "LATE_FEE"}</td>
                    <td className="px-3 py-2 text-right text-rose-600">-৳{r.status === "BOARDED" ? r.shareTaka : Math.floor(r.maxShareTaka * 0.5)}</td>
                  </tr>
                ))}
                <tr className="font-bold text-emerald-600"><td className="px-3 py-2 font-sans">Host Credit</td><td className="px-3 py-2">LOCKED</td><td className="px-3 py-2 text-right">+৳{hostCredit}</td></tr>
              </tbody>
            </table>
          </div>
        );

      case "table-4col-poisha":
        return (
          <div className="space-y-2">
            <div className="overflow-x-auto rounded-xl border border-slate-200/70">
              <table className="w-full text-left text-xs">
                <thead className={isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"}>
                  <tr><th className="px-3 py-2">User</th><th className="px-3 py-2">Type</th><th className="px-3 py-2 text-right font-mono">Poisha</th><th className="px-3 py-2 text-right">BDT</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-200/40 font-mono">
                  {riders.map((r) => {
                    const amt = r.status === "BOARDED" ? r.shareTaka : Math.floor(r.maxShareTaka * 0.5);
                    return (
                      <tr key={r.id}><td className="px-3 py-2 font-sans font-semibold">{r.name}</td><td className="px-3 py-2">{r.status}</td><td className="px-3 py-2 text-right">-{amt * 100}</td><td className="px-3 py-2 text-right text-rose-600">-৳{amt}</td></tr>
                    );
                  })}
                  <tr className="font-bold text-emerald-600"><td className="px-3 py-2 font-sans">Host Payout</td><td className="px-3 py-2">CREDIT</td><td className="px-3 py-2 text-right">+{hostCredit * 100}</td><td className="px-3 py-2 text-right">+৳{hostCredit}</td></tr>
                </tbody>
              </table>
            </div>
            <div className="flex justify-between text-[11px] opacity-75 font-mono">
              <span className="inline-flex items-center gap-1"><Copy className="h-3 w-3" /> tx_9a4f...c812</span>
              <span className="inline-flex items-center gap-1 text-teal-700 font-semibold"><Download className="h-3 w-3" /> Export CSV</span>
            </div>
          </div>
        );

      case "receipt-paper":
        return (
          <div className={`rounded-xl border border-dashed divide-y divide-dashed font-mono text-xs ${cardClass}`}>
            <div className="px-4 py-2 flex justify-between font-bold"><span className="inline-flex items-center gap-1"><Receipt className="h-3.5 w-3.5" /> SETTLEMENT RECEIPT</span><span>৳300</span></div>
            <div className="px-4 py-2 flex justify-between"><span>Boarded Rider Shares</span><b>৳{completedCollected}</b></div>
            <div className="px-4 py-2 flex justify-between"><span>50% No-Show Fee</span><b className="text-amber-600">৳{cappedFees}</b></div>
            <div className="px-4 py-2 flex justify-between text-teal-700 font-bold"><span>Host Net Credit</span><b>+৳{hostCredit}</b></div>
          </div>
        );

      case "timeline-hash":
        return (
          <div className="space-y-2 text-xs">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 text-white px-3 py-1 text-[10px] font-bold">
              <Lock className="h-3 w-3" /> IMMUTABLE · unique(rideId, userId, type)
            </div>
            <div className="relative pl-4 space-y-2 before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-teal-600/30">
              <div className={`rounded-lg border p-2 ${cardClass}`}><b>ride.completed</b> · Attendance verified</div>
              <div className={`rounded-lg border p-2 ${cardClass}`}><b>ride.settle</b> · +৳{hostCredit} settled idempotently</div>
            </div>
          </div>
        );

      case "fee-meter":
        return (
          <div className={`rounded-xl border p-3.5 space-y-2 text-xs ${cardClass}`}>
            <div className="flex justify-between font-semibold">
              <span>Host Share Cap: ৳{hostBaseShare}</span>
              <span className="text-amber-600">50% Fee Applied: ৳{cappedFees}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
              <div className="h-full bg-amber-500" style={{ width: `${Math.min(100, (cappedFees / Math.max(1, hostBaseShare)) * 100)}%` }} />
            </div>
            <div className="text-[11px] opacity-75">অন্য যাত্রীর ভাগ কখনোই বদলায় না।</div>
          </div>
        );

      case "donut-payout":
        return (
          <div className="flex items-center justify-center gap-5 py-1 text-xs">
            <div className="h-24 w-24 rounded-full flex items-center justify-center" style={{ background: "conic-gradient(#0f766e 0% 57%, #f59e0b 57% 73%, #cbd5e1 73% 100%)" }}>
              <div className={`h-14 w-14 rounded-full flex items-center justify-center font-bold ${isDark ? "bg-slate-950" : "bg-white"}`}>৳{hostCredit}</div>
            </div>
            <div className="space-y-1">
              <div><span className="inline-block h-2 w-2 rounded-full bg-teal-700 mr-1.5" />Shares: <b>৳{completedCollected}</b></div>
              <div><span className="inline-block h-2 w-2 rounded-full bg-amber-500 mr-1.5" />50% Fee: <b>৳{cappedFees}</b></div>
              <div><span className="inline-block h-2 w-2 rounded-full bg-slate-300 mr-1.5" />Host Net: <b>৳{hostNet}</b></div>
            </div>
          </div>
        );

      case "bento-3tile":
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className={`rounded-xl border p-3 ${cardClass}`}><div className="opacity-70">Collected</div><div className="text-lg font-bold">৳{completedCollected}</div></div>
            <div className={`rounded-xl border p-3 ${cardClass}`}><div className="opacity-70">50% Fee</div><div className="text-lg font-bold text-amber-600">৳{cappedFees}</div></div>
            <div className="rounded-xl border border-teal-600/50 bg-teal-50/40 p-3 text-teal-900"><div className="font-semibold">Host Net</div><div className="text-lg font-bold">৳{hostNet}</div></div>
          </div>
        );

      case "bento-4tile":
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div>Trip</div><b className="text-sm">৳300</b></div>
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div>Boarded</div><b className="text-sm">৳{completedCollected}</b></div>
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div>No-Show Fee</div><b className="text-sm text-amber-600">৳{cappedFees}</b></div>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-50/50 p-2.5 text-emerald-900"><div>Payout</div><b className="text-sm">+৳{hostCredit}</b></div>
          </div>
        );

      case "kanban-cols":
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div className="font-bold text-emerald-600 mb-1">BOARDED</div><div>Rashedul · ৳120</div></div>
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div className="font-bold text-rose-600 mb-1">NO_SHOW</div><div>Sadia · ৳50 fee</div></div>
            <div className={`rounded-xl border p-2.5 ${cardClass}`}><div className="font-bold text-teal-600 mb-1">SETTLED</div><div>Host · +৳{hostCredit}</div></div>
          </div>
        );

      case "moderator-form":
        return (
          <div className={`rounded-xl border p-3.5 space-y-2 text-xs ${cardClass}`}>
            <div className="flex items-center gap-1.5 font-bold text-amber-700"><ShieldAlert className="h-4 w-4" /> মডারেটর ADJUSTMENT (মূল এন্ট্রি অপরিবর্তিত)</div>
            <div className="grid grid-cols-3 gap-2">
              <input readOnly value="৳50" className="rounded-lg border border-slate-300 bg-white text-slate-900 px-2 py-1" />
              <input readOnly value="কারণ: জলাবদ্ধতা" className="col-span-2 rounded-lg border border-slate-300 bg-white text-slate-900 px-2 py-1" />
            </div>
          </div>
        );

      case "mobile-dock":
        return (
          <div className={`rounded-2xl border p-3 flex items-center justify-between text-xs ${cardClass}`}>
            <div><div className="font-bold">Host Credit: +৳{hostCredit}</div><div className="text-[10px] opacity-70">2 riders · Idempotent</div></div>
            <button type="button" onClick={() => setSettled((s) => !s)} className="rounded-xl bg-teal-700 px-3.5 py-1.5 font-bold text-white">{settled ? "Locked ✓" : "রাইড শেষ"}</button>
          </div>
        );

      case "wizard-tabs":
        return (
          <div className="space-y-2 text-xs">
            <div className="flex gap-1.5">
              <button type="button" onClick={() => setWizardTab("ATTENDANCE")} className={`px-3 py-1 rounded-lg font-semibold ${wizardTab === "ATTENDANCE" ? "bg-teal-700 text-white" : cardClass}`}>1. Attendance</button>
              <button type="button" onClick={() => setWizardTab("LEDGER")} className={`px-3 py-1 rounded-lg font-semibold ${wizardTab === "LEDGER" ? "bg-teal-700 text-white" : cardClass}`}>2. Ledger</button>
            </div>
            {wizardTab === "ATTENDANCE" ? renderModule("checklist-rows") : renderModule("receipt-paper")}
          </div>
        );

      case "reminder-banner":
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900 flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0" /> ১২ ঘণ্টা পেরিয়েছে — অনুগ্রহ করে রাইড শেষ করুন (স্বয়ংক্রিয় চার্জ করা হয়নি)।
          </div>
        );

      case "proportional-bar":
        return (
          <div className="h-7 w-full rounded-xl overflow-hidden flex text-[11px] font-bold text-white">
            <div className="bg-teal-700 flex items-center justify-center" style={{ width: "40%" }}>Rashedul ৳120</div>
            <div className="bg-amber-500 flex items-center justify-center" style={{ width: "17%" }}>Fee ৳50</div>
            <div className="bg-slate-600 flex items-center justify-center" style={{ width: "43%" }}>Host Net ৳{hostNet}</div>
          </div>
        );

      case "lock-modal":
        return (
          <div className={`rounded-xl border-2 border-amber-400 p-3.5 flex items-center justify-between gap-2 text-xs ${cardClass}`}>
            <span className="inline-flex items-center gap-1.5 font-semibold"><AlertTriangle className="h-4 w-4 text-amber-600" /> যাত্রার সময়ের আগে রাইড শেষ করা যাবে না</span>
            <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">GUARD</span>
          </div>
        );

      case "ticket-stub":
        return (
          <div className={`rounded-xl border-l-4 border-l-teal-700 border p-3.5 flex items-center justify-between text-xs ${cardClass}`}>
            <div><div className="font-bold">RIDE #CS-409 · COMPLETED</div><div className="text-[11px] opacity-75">Kuril → Malibag · 2 Riders</div></div>
            <div className="text-right font-mono"><div className="font-bold text-teal-700">+৳{hostCredit}</div><div className="text-[10px]">IMMUTABLE</div></div>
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

      {preset.kpiStrip && (
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className={`rounded-lg border px-3 py-1.5 ${cardClass}`}>Gross: <b>৳300</b></div>
          <div className={`rounded-lg border px-3 py-1.5 ${cardClass}`}>Fees: <b className="text-amber-600">৳{cappedFees}</b></div>
          <div className={`rounded-lg border px-3 py-1.5 ${cardClass}`}>Credit: <b className="text-emerald-600">+৳{hostCredit}</b></div>
        </div>
      )}

      {preset.secondary ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6">{renderModule(preset.primary)}</div>
          <div className="md:col-span-6">{renderModule(preset.secondary)}</div>
        </div>
      ) : (
        renderModule(preset.primary)
      )}
    </motion.div>
  );
});
