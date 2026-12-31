"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  Play,
  Receipt,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { A06StepVariety } from "./a06-steps-catalog";

export const A06StepsPreview = React.memo(function A06StepsPreview({
  variety,
  onSelect,
}: {
  variety: A06StepVariety;
  onSelect?: (v: A06StepVariety) => void;
}) {
  const [txnRef, setTxnRef] = useState("BKASH-9X21");
  const [payState, setPayState] = useState<"UNPAID" | "PAID" | "CONFIRMED" | "DISPUTED">("UNPAID");
  const [demoMonth, setDemoMonth] = useState("2026-11");
  const [cronOut, setCronOut] = useState<string | null>(null);

  const renderUnique = () => {
    switch (variety.code) {
      case "A6-101":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3 space-y-1">
              <div className="flex justify-between font-bold text-teal-900">
                <span>2026-11 (সমাপ্ত মাস)</span>
                <span className="rounded-full bg-teal-700 text-white px-2 py-0.5 text-[10px]">Issued</span>
              </div>
              <div className="flex justify-between"><span>দেয় (Payable):</span><b>৳420</b></div>
              <div className="flex justify-between"><span>প্রাপ্য (Receivable):</span><b>৳180</b></div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 space-y-1">
              <div className="flex justify-between font-bold text-amber-900">
                <span>2026-12 (চলতি মাস)</span>
                <span className="rounded-full bg-amber-600 text-white px-2 py-0.5 text-[10px]">প্রাক্কলিত</span>
              </div>
              <div className="flex justify-between"><span>আনুমানিক দেয়:</span><b>৳150</b></div>
              <div className="flex justify-between"><span>আনুমানিক প্রাপ্য:</span><b>৳90</b></div>
            </div>
          </div>
        );
      case "A6-102":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span><Clock className="h-3.5 w-3.5 inline mr-1.5 text-teal-700" />মাস নির্ধারিত হয় <b>Asia/Dhaka (UTC+6)</b> রাইডের তারিখ অনুযায়ী।</span><span className="rounded bg-slate-100 px-2 py-0.5 font-mono">Asia/Dhaka</span></div>;
      case "A6-103":
        return <div className="grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl border p-3"><div className="text-slate-500">Total Payable</div><div className="text-lg font-bold text-rose-700">৳420</div></div><div className="rounded-xl border p-3"><div className="text-slate-500">Total Receivable</div><div className="text-lg font-bold text-emerald-700">৳180</div></div></div>;
      case "A6-104":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-700" /><span>Unique <code>(userId + month)</code> — আগে থেকে থাকলে ডুপ্লিকেট Statement হবে না।</span></div>;
      case "A6-105":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1.5"><div className="flex justify-between border-b pb-1.5 font-bold"><span>COMMUTESYNC MONTHLY STATEMENT</span><span>2026-11</span></div><div className="flex justify-between"><span>Issued At:</span><span>01 Dec 2026, 00:05 BST</span></div><div className="flex justify-between font-bold text-teal-700"><span>Net Payable:</span><span>৳240</span></div></div>;
      case "A6-106":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>STATEMENT 2026-11 · PAY ৳420 · RCV ৳180</span><b className="text-amber-300">2026-12: প্রাক্কলিত</b></div>;
      case "A6-107":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1.5"><div className="flex justify-between"><span>চলতি মাস (প্রাক্কলিত)</span><span className="font-bold text-amber-700">৳150 / ~৳300</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 w-1/2 rounded-full bg-amber-500" /></div></div>;
      case "A6-108":
        return <div className="flex gap-2 text-xs"><span className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">2026-11 (Issued)</span><span className="rounded-lg border px-3 py-1.5 text-amber-800 bg-amber-50 font-semibold">2026-12 (প্রাক্কলিত)</span></div>;
      case "A6-109":
        return <div className="grid grid-cols-3 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-rose-600 p-2.5"><b>Payable</b><div>৳420</div></div><div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-2.5"><b>Receivable</b><div>৳180</div></div><div className="rounded-r-lg border border-l-4 border-l-amber-500 p-2.5"><b>Current</b><div>প্রাক্কলিত</div></div></div>;
      case "A6-110":
        return <div className="grid grid-cols-4 gap-2 text-xs text-center"><div className="rounded border p-2"><b>Nov</b><div>Closed</div></div><div className="rounded border p-2"><b>৳420</b><div>Payable</div></div><div className="rounded border p-2"><b>৳180</b><div>Receivable</div></div><div className="rounded border p-2"><b>Dec</b><div>প্রাক্কলিত</div></div></div>;
      case "A6-111":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>2026-11 Official · 2026-12 <b>প্রাক্কলিত</b></span><span className="font-bold text-teal-800">৳240 Net</span></div>;
      case "A6-112":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>2026-11 ISSUED: PAY ৳420 | RCV ৳180</span><span>DEC: প্রাক্কলিত</span></div>;

      case "A6-201":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>Rashedul Islam → Tanvir Ahmed</b>
              <div className="text-slate-500">1 Pair Settlement · Unique (month+payerId+hostId)</div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">৳240</span>
              <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                Due: issuedAt + 7 দিন
              </span>
            </div>
          </div>
        );
      case "A6-202":
        return <div className="rounded-xl border p-3.5 text-xs"><b>৳0 Pair Guard:</b> যেসব যাত্রী–Host জোড়ার নিট পরিমাণ <code>৳0</code>, তাদের Settlement তৈরি হবে না।</div>;
      case "A6-203":
        return <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 text-xs"><b>Post-Issue Rollover:</b> স্টেটমেন্ট ইস্যুর পর পুরনো মাসের সংশোধন হলে তা পরের মাসের স্টেটমেন্টে যুক্ত হবে।</div>;
      case "A6-204":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex justify-between"><span>Σ Settlements (৳240) == Ledger Net (৳240)</span><b className="text-emerald-700">0 Poisha Drift ✓</b></div>;
      case "A6-205":
        return <table className="w-full text-xs text-left border-collapse"><thead><tr className="border-b text-slate-500"><th className="py-1">Payer</th><th>Host</th><th>Amount</th><th>Due</th></tr></thead><tbody><tr><td className="py-1.5 font-medium">Rashedul</td><td>Tanvir</td><td>৳240</td><td>+7 days</td></tr></tbody></table>;
      case "A6-206":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>PAIR 2026-11: RASHEDUL -&gt; TANVIR = ৳240</span><span className="text-amber-300">DUE +7D</span></div>;
      case "A6-207":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Issued Day 0</span><span className="text-teal-700 font-semibold">──── 7 দিন সময় ────▶</span><span className="font-bold text-rose-700">Due Day 7</span></div>;
      case "A6-208":
        return <details className="rounded-xl border p-3 text-xs" open><summary className="font-semibold cursor-pointer">Rashedul → Tanvir · ৳240 (Due +7d)</summary><div className="mt-2 text-slate-600">3 shared rides in Nov · Ledger sum verified.</div></details>;
      case "A6-209":
        return <div className="rounded-xl border p-3.5 text-xs flex items-center justify-center gap-3"><b>Rashedul (যাত্রী)</b><span className="rounded-full bg-teal-50 px-3 py-1 font-bold text-teal-800">৳240 →</span><b>Tanvir (Host)</b></div>;
      case "A6-210":
        return <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center"><div className="rounded border p-2"><b>1 Pair</b><div>Per Month</div></div><div className="rounded border p-2"><b>৳0</b><div>Skipped</div></div><div className="rounded border p-2"><b>+7 Days</b><div>dueAt</div></div><div className="rounded border p-2"><b>Next Mo</b><div>Rollover</div></div></div>;
      case "A6-211":
        return <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-3 text-xs font-mono flex justify-between"><span>PAIR VOUCHER · ৳240</span><span>DUE = ISSUED + 7D</span></div>;
      case "A6-212":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>RASHEDUL → TANVIR: ৳240</span><span>DUE: +7 DAYS</span></div>;

      case "A6-301":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>Rashedul → Tanvir · ৳240</b>
              <div className="text-slate-500">Status: <b>{payState}</b></div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button type="button" onClick={() => setPayState("PAID")} className={`rounded-lg px-2.5 py-1 font-semibold ${payState === "PAID" ? "bg-teal-700 text-white" : "border"}`}>দিয়েছি</button>
              <button type="button" onClick={() => setPayState("CONFIRMED")} className={`rounded-lg px-2.5 py-1 font-semibold ${payState === "CONFIRMED" ? "bg-emerald-600 text-white" : "border"}`}>পেয়েছি</button>
              <button type="button" onClick={() => setPayState("DISPUTED")} className={`rounded-lg px-2.5 py-1 font-semibold ${payState === "DISPUTED" ? "bg-rose-600 text-white" : "border"}`}>পাইনি</button>
            </div>
          </div>
        );
      case "A6-302":
        return <div className="rounded-xl border p-3 text-xs flex flex-wrap items-center gap-2"><input value={txnRef} onChange={(e) => setTxnRef(e.target.value)} className="rounded-lg border px-2.5 py-1 font-mono" placeholder="TxnRef (bKash/Nagad)" /><button type="button" onClick={() => setPayState("PAID")} className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">দিয়েছি ({payState})</button></div>;
      case "A6-303":
        return <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 text-xs flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-rose-700" /><span>Host <b>&apos;পাইনি&apos;</b> চাপলে <code>paidAt</code> খালি হয়ে যায় এবং মডারেটরের কাছে বিরোধের Report তৈরি হয়।</span></div>;
      case "A6-304":
        return <div className="rounded-xl border p-3.5 text-xs flex items-center gap-2"><Lock className="h-4 w-4 text-teal-700" /><span>যাত্রী শুধু নিজের সারিতে <b>দিয়েছি</b> ও Host শুধু নিজের সারিতে <b>পেয়েছি / পাইনি</b> চাপতে পারবেন।</span></div>;
      case "A6-305":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2">1. Unpaid</div><div className="rounded border border-teal-300 bg-teal-50 p-2 font-bold">2. দিয়েছি (paidAt)</div><div className="rounded border border-emerald-300 bg-emerald-50 p-2 font-bold">3. পেয়েছি (confirmedAt)</div></div>;
      case "A6-306":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>STATE: {payState} · TXN: {txnRef}</span><span className="text-emerald-400">ROLE_SCOPED</span></div>;
      case "A6-307":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>যাত্রীর কাজ:</b> দিয়েছি + TxnRef</div><div className="rounded border p-2.5"><b>Host-এর কাজ:</b> পেয়েছি / পাইনি</div></div>;
      case "A6-308":
        return <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3 text-xs text-amber-950">পেমেন্ট নিয়ে মতভেদ হলে Host &apos;পাইনি&apos; চাপবেন — মডারেটর বিরোধ যাচাই করবেন।</div>;
      case "A6-309":
        return <div className="rounded-xl border px-3 py-2 text-xs flex justify-between items-center"><span>Tanvir ← Rashedul (৳240)</span><button type="button" onClick={() => setPayState("PAID")} className="rounded bg-slate-900 text-white px-2.5 py-1">দিয়েছি</button></div>;
      case "A6-310":
        return <div className="grid grid-cols-4 gap-2 text-xs text-center"><div className="rounded border p-2">Pending</div><div className="rounded border p-2">Paid</div><div className="rounded border p-2">Confirmed</div><div className="rounded border border-rose-200 bg-rose-50 p-2 text-rose-800">Disputed</div></div>;
      case "A6-311":
        return <div className="rounded-xl border bg-slate-900 text-white p-3 text-xs flex justify-between items-center"><span>৳240 Due to Tanvir</span><button type="button" onClick={() => setPayState("PAID")} className="rounded-lg bg-teal-500 px-3 py-1 font-bold">দিয়েছি</button></div>;
      case "A6-312":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>RIDER: দিয়েছি | HOST: পেয়েছি / পাইনি</span><span>STATUS: {payState}</span></div>;

      case "A6-401":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-teal-700" />
              <select value={demoMonth} onChange={(e) => setDemoMonth(e.target.value)} className="rounded-lg border px-2.5 py-1 font-mono">
                <option value="2026-11">2026-11</option>
                <option value="2026-10">2026-10</option>
                <option value="2026-09">2026-09</option>
              </select>
              <span className="text-slate-600">{cronOut ?? "মডারেটর ডেমো: মাস বেছে cost.monthly চালান"}</span>
            </div>
            <button type="button" onClick={() => setCronOut(`${demoMonth} স্টেটমেন্ট তৈরি হয়েছে ✓`)} className="inline-flex items-center gap-1 rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">
              <Play className="h-3.5 w-3.5" /> Run Monthly Demo
            </button>
          </div>
        );
      case "A6-402":
        return <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3.5 text-xs flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-rose-700" /><span><code>CRON_SECRET</code> ছাড়া <code>/api/cron/monthly</code> কল করলে <b>HTTP 401 Unauthorized</b> দেয়।</span></div>;
      case "A6-403":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>Cron API:</b> Requires <code>x-cron-secret</code> (else 401)</div><div className="rounded border p-2.5"><b>Moderator Demo:</b> Pick month &amp; run</div></div>;
      case "A6-404":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>POST /api/cron/monthly (no secret) -&gt; 401</span><b className="text-emerald-400">DEMO: {demoMonth} -&gt; 200</b></div>;
      case "A6-405":
        return <div className="rounded-xl border border-dashed p-3 text-xs font-mono flex justify-between"><span><Receipt className="h-3.5 w-3.5 inline mr-1" />MONTH {demoMonth} BATCH</span><span>Statements: 12 · Settlements: 8</span></div>;
      case "A6-406":
        return <div className="flex flex-wrap gap-2 text-xs">{["2026-09", "2026-10", "2026-11"].map((m) => <button key={m} type="button" onClick={() => setDemoMonth(m)} className={`rounded-lg px-3 py-1 font-mono ${demoMonth === m ? "bg-teal-700 text-white" : "border"}`}>{m}</button>)}</div>;
      case "A6-407":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>Scheduled Cron (CRON_SECRET) vs Moderator Demo ({demoMonth})</span><CheckCircle2 className="h-4 w-4 text-emerald-600" /></div>;
      case "A6-408":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>pg-boss queue: <code>cost.monthly</code></span><span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-semibold">Idempotent Ready</span></div>;
      case "A6-409":
        return <div className="grid grid-cols-4 gap-2 text-xs text-center"><div className="rounded border p-2"><b>401</b><div>No Secret</div></div><div className="rounded border p-2"><b>200</b><div>Valid Cron</div></div><div className="rounded border p-2"><b>{demoMonth}</b><div>Mod Picker</div></div><div className="rounded border p-2"><b>0</b><div>Duplicates</div></div></div>;
      case "A6-410":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>Month End (Dhaka)</span><span>→</span><span>CRON_SECRET Check</span><span>→</span><b className="text-teal-700">Issue Statements</b></div>;
      case "A6-411":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Moderator Billing Console ({demoMonth})</span><span className="font-semibold text-teal-800">CRON_SECRET Protected</span></div>;
      case "A6-412":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>CRON_SECRET GUARD: 401</span><span>MOD DEMO MONTH: {demoMonth}</span></div>;
      default:
        return null;
    }
  };

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-xs font-bold">
            <Sparkles className="h-3 w-3" /> {variety.code}
          </span>
          <h2 className="text-base font-bold text-slate-900">
            {variety.nameBn} — {variety.name}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {variety.pattern}
          </span>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(variety)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-700 text-white px-3 py-1 text-xs font-semibold hover:bg-teal-800"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Select {variety.code}
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-600">{variety.description}</p>
      {renderUnique()}
    </motion.div>
  );
});
