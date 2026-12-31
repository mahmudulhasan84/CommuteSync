"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Bell,
  CheckCircle2,
  Compass,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import type { A03StepVariety } from "./a03-steps-catalog";

export const A03StepsPreview = React.memo(function A03StepsPreview({
  variety,
  onSelect,
}: {
  variety: A03StepVariety;
  onSelect?: (v: A03StepVariety) => void;
}) {
  const [flexMin, setFlexMin] = useState(15);
  const [walkM, setWalkM] = useState(500);
  const [searching, setSearching] = useState(false);
  const [notifyOn, setNotifyOn] = useState(false);

  const renderUnique = () => {
    switch (variety.code) {
      case "A3-101":
        return (
          <div className="rounded-xl border p-2.5 flex flex-wrap gap-2 items-center text-xs bg-slate-50">
            <span className="rounded-lg bg-white border px-2.5 py-1.5">কুড়িল (Kuril)</span>
            <span className="rounded-lg bg-white border px-2.5 py-1.5">মালিবাগ (Malibag)</span>
            <span className="rounded-lg bg-white border px-2.5 py-1.5">08:00 AM (±{flexMin}m)</span>
            <button type="button" onClick={() => setSearching((s) => !s)} className="ml-auto rounded-lg bg-teal-700 text-white px-3.5 py-1.5 font-semibold inline-flex items-center gap-1"><Search className="h-3.5 w-3.5" /> {searching ? "খোঁজা হচ্ছে..." : "ম্যাচ খুঁজুন"}</button>
          </div>
        );
      case "A3-102":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3 font-semibold">Form: Kuril → Malibag · 08:00</div>
            <div className="rounded-xl border bg-teal-50/40 p-3 font-semibold text-teal-800">খোঁজা হচ্ছে → ২টি ম্যাচ পাওয়া গেছে</div>
          </div>
        );
      case "A3-103":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="font-bold">Flex: ±{flexMin} min</div><input type="range" min={5} max={45} value={flexMin} onChange={(e) => setFlexMin(Number(e.target.value))} className="w-full accent-teal-700" /></div>
            <div className="rounded-xl border p-3"><div className="font-bold">Max Walk: {walkM}m</div><input type="range" min={100} max={1500} step={100} value={walkM} onChange={(e) => setWalkM(Number(e.target.value))} className="w-full accent-teal-700" /></div>
          </div>
        );
      case "A3-104":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            {["1. চাহিদা দিন", "2. খোঁজা হচ্ছে...", "3. ম্যাচ তালিকা"].map((s, i) => <div key={s} className={`rounded-lg border p-2 font-semibold ${i === 2 ? "bg-teal-700 text-white" : "bg-slate-50"}`}>{s}</div>)}
          </div>
        );
      case "A3-105":
        return <div className="rounded-xl border px-3 py-2 flex justify-between items-center text-xs"><span>Kuril → Malibag · 08:00 AM · ±15m</span><button type="button" className="rounded bg-slate-900 text-white px-3 py-1 font-semibold">Search</button></div>;
      case "A3-106":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 flex justify-between items-center text-xs"><span>CORRIDOR: KURIL → MALIBAG</span><button type="button" className="rounded bg-teal-600 px-3 py-1 font-bold text-white">Find</button></div>;
      case "A3-107":
        return <div className="flex gap-2 text-xs"><span className="rounded-full bg-teal-700 text-white px-3 py-1 font-semibold">Morning 08:00 (±15m)</span><span className="rounded-full border px-3 py-1">Evening 17:30 (±20m)</span></div>;
      case "A3-108":
        return (
          <div className="grid grid-cols-4 gap-2 text-xs text-center">
            <div className="rounded-lg border p-2"><b>Kuril</b></div><div className="rounded-lg border p-2"><b>Malibag</b></div><div className="rounded-lg border p-2"><b>±15m</b></div><div className="rounded-lg border p-2"><b>500m</b></div>
          </div>
        );
      case "A3-109":
        return <div className="rounded-xl border p-4 flex items-center gap-3 text-xs"><Compass className="h-5 w-5 text-teal-700 animate-spin" /><span><b>খোঁজা হচ্ছে...</b> আপনার রুটে ম্যাচিং রাইড খোঁজা হচ্ছে।</span></div>;
      case "A3-110":
        return <div className="mx-auto max-w-xs rounded-xl border p-3 text-xs space-y-2"><div className="font-bold">Kuril → Malibag (08:00 AM)</div><button type="button" className="w-full rounded-lg bg-teal-700 text-white py-1.5 font-bold">ম্যাচ খুঁজুন</button></div>;
      case "A3-111":
        return <div className="rounded-2xl bg-gradient-to-r from-teal-500/10 to-slate-100 border p-4 text-xs font-semibold">Glass Search Bar · Kuril → Malibag</div>;
      case "A3-112":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>SEARCH: KURIL → MALIBAG (08:00)</span><span>READY</span></div>;

      // Step 2
      case "A3-201":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1"><div>✓ একই প্রতিষ্ঠান ও SCHEDULED ভবিষ্যৎ রাইড</div><div>✓ ব্লক নয় · Women-Only যোগ্য · fromSeq &lt; toSeq · seatsLeft ≥ 1</div></div>;
      case "A3-202":
        return <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3.5 text-xs"><b>Direction Guard:</b> <code>fromSeq (0) &lt; toSeq (9)</code> ✓ — Reverse direction rides excluded.</div>;
      case "A3-203":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>Women-Only &amp; Block List Check</span><span className="text-emerald-700 font-bold">Verified ✓</span></div>;
      case "A3-204":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Segment Seats Check:</b> Every segment <code>0..8</code> has <code>seatsLeft ≥ 1</code> ✓</div>;
      case "A3-205":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Pickup Window:</b> <code>|08:02 - 08:00| = 2m ≤ 15m flex</code> ✓</div>;
      case "A3-206":
        return <div className="rounded-xl border bg-emerald-50/40 p-3.5 text-xs font-semibold text-emerald-900">Same Verified Institution Filter Active ✓</div>;
      case "A3-207":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Walk Distance:</b> 120m ≤ 500m maxWalkM (0m if stop self-picked) ✓</div>;
      case "A3-208":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border bg-emerald-50/40 p-3"><b>Matched (2)</b><div>All 7 rules passed</div></div>
            <div className="rounded-xl border bg-slate-50 p-3"><b>Excluded (3)</b><div>Reverse dir / Full / Blocked</div></div>
          </div>
        );
      case "A3-209":
        return <div className="rounded-xl bg-slate-950 text-emerald-400 font-mono p-4 text-xs">7/7 ELIGIBILITY GATES PASSED</div>;
      case "A3-210":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Day Match:</b> Sun–Thu commuter days match Host template ✓</div>;
      case "A3-211":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Zero-Division Guard:</b> If maxWalk=0 or flex=0, full score awarded safely.</div>;
      case "A3-212":
        return <div className="rounded-full border px-4 py-1.5 text-xs font-bold text-teal-800 inline-block">7/7 Rules Verified ✓</div>;

      // Step 3
      case "A3-301":
        return (
          <div className="rounded-xl border-2 border-teal-600 bg-teal-50/20 p-3.5 flex justify-between items-center text-xs">
            <div><span className="rounded bg-teal-700 text-white px-2 py-0.5 text-[10px] font-bold">#1 Best Match (94%)</span><div className="font-bold mt-1">Tanvir Ahmed</div><div className="text-slate-500">120m হাঁটা · ২ মিনিট পার্থক্য</div></div>
            <b className="text-base text-teal-800">৳120</b>
          </div>
        );
      case "A3-302":
        return <div className="rounded-xl border bg-slate-50 p-3.5 font-mono text-xs">Score = 45×(1 - walk/maxWalk) + 35×(1 - diff/flex) + 20×reliability = 94</div>;
      case "A3-303":
        return <div className="flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-teal-50 border border-teal-200 px-3 py-1 font-semibold">120m হাঁটা</span><span className="rounded-full bg-teal-50 border border-teal-200 px-3 py-1 font-semibold">২ মিনিট পার্থক্য</span><span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 font-semibold">Reliability 95%</span></div>;
      case "A3-304":
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Host</th><th className="p-2">Walk</th><th className="p-2">Diff</th><th className="p-2 text-right">Score</th></tr></thead>
            <tbody className="divide-y"><tr><td className="p-2 font-bold">Tanvir A.</td><td className="p-2">120m</td><td className="p-2">2m</td><td className="p-2 text-right font-bold text-teal-800">94</td></tr></tbody>
          </table>
        );
      case "A3-305":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Tie-Breaker:</b> Equal score → smaller time diff first, then shorter walk.</div>;
      case "A3-306":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Tanvir (94 pts):</b> Walk 34.2 + Time 30.3 + Reliability 19.0 + Bonus</div>;
      case "A3-307":
        return <div className="rounded-full border px-4 py-1.5 text-xs font-semibold inline-block">Top 20 Matches Shown (Sorted 0–100)</div>;
      case "A3-308":
        return (
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl border p-3"><b>#1 Tanvir (94)</b><div>৳120</div></div>
            <div className="rounded-xl border p-3"><b>#2 Nadia (79)</b><div>৳135</div></div>
          </div>
        );
      case "A3-309":
        return <div className="rounded-xl bg-slate-950 text-white p-4 text-xs flex justify-between"><span>#1 Tanvir Ahmed · 120m · 2m</span><b className="text-emerald-400">94/100</b></div>;
      case "A3-310":
        return <div className="rounded-r-xl border border-l-4 border-l-teal-700 p-3 text-xs flex justify-between"><b>Tanvir Ahmed (94%)</b><span>120m walk · ৳120</span></div>;
      case "A3-311":
        return <div className="rounded-xl border p-3 flex items-center gap-3 text-xs"><div className="h-10 w-10 rounded-full border-4 border-teal-700 flex items-center justify-center font-bold">94</div><span>Tanvir Ahmed · 120m walk · 2m diff</span></div>;
      case "A3-312":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>#1 TANVIR AHMED (SCORE 94)</span><span>৳120</span></div>;

      // Step 4
      case "A3-401":
        return (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span>কোনো ম্যাচ পাওয়া যায়নি — নতুন রাইড এলে জানতে চান?</span>
            <div className="flex gap-2">
              <button type="button" onClick={() => setNotifyOn((v) => !v)} className="inline-flex items-center gap-1 rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold"><Bell className="h-3.5 w-3.5" /> {notifyOn ? "নোটিশ চালু ✓" : "পেলে জানাব"}</button>
              <button type="button" className="inline-flex items-center gap-1 rounded-lg border bg-white px-3 py-1.5 font-semibold"><Users className="h-3.5 w-3.5" /> Demand Pool</button>
            </div>
          </div>
        );
      case "A3-402":
        return <div className="rounded-xl border p-3.5 flex justify-between items-center text-xs"><span>রাইড পোস্ট হলেই অটোমেটিক নোটিশ পাবেন</span><button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">পেলে জানাব</button></div>;
      case "A3-403":
        return <div className="rounded-xl border p-3.5 flex justify-between items-center text-xs"><span>কারপুল না মিললে ±১৫মি সিএনজি গ্রুপে যোগ দিন</span><button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1.5 font-semibold">Join Demand Pool</button></div>;
      case "A3-404":
        return <div className="flex gap-2 text-xs"><span className="rounded-full border px-3 py-1">+15 min flex</span><span className="rounded-full border px-3 py-1">+300m walk</span></div>;
      case "A3-405":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><b>পেলে জানাব</b><div>রাইড এলে নোটিশ</div></div>
            <div className="rounded-xl border bg-teal-50/40 p-3"><b>Demand Pool</b><div>সিএনজি শেয়ার (±15m)</div></div>
          </div>
        );
      case "A3-406":
        return <div className="rounded-xl border p-3.5 text-xs">1. চাহিদা সেভ → 2. নতুন রাইড পোস্ট → 3. তাৎক্ষণিক ম্যাচ অ্যালার্ট</div>;
      case "A3-407":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs font-semibold text-emerald-900">আপনার চাহিদা সংরক্ষিত হয়েছে — রাইড মিললেই জানানো হবে ✓</div>;
      case "A3-408":
        return <div className="rounded-xl bg-slate-950 text-white p-4 flex justify-between items-center text-xs"><span>NO_MATCHES_FOUND</span><span className="text-teal-400 font-bold">Notify / Demand Pool</span></div>;
      case "A3-409":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 text-xs">এখনো কোনো ম্যাচ নেই — &quot;পেলে জানাব&quot; চালু রাখুন বা Demand Pool-এ যোগ দিন।</div>;
      case "A3-410":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded-lg border p-2 font-semibold">পেলে জানাব</div><div className="rounded-lg border p-2 font-semibold">Demand Pool</div><div className="rounded-lg border p-2 font-semibold">সময় বাড়ান</div></div>;
      case "A3-411":
        return <div className="mx-auto max-w-xs rounded-xl border p-3 flex gap-2 text-xs"><button type="button" className="flex-1 rounded bg-teal-700 text-white py-1.5 font-semibold">পেলে জানাব</button><button type="button" className="flex-1 rounded border py-1.5 font-semibold">Demand Pool</button></div>;
      case "A3-412":
      default:
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>NO MATCH: NOTIFY ME / DEMAND POOL</span><span>READY</span></div>;
    }
  };

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0.75, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-[11px] font-bold">
            <Sparkles className="h-3 w-3" />
            {variety.code}
          </span>
          <span className="ml-2 text-sm font-bold text-slate-900">
            {variety.nameBn} — {variety.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
            {variety.pattern}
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

      <p className="text-xs text-slate-600">{variety.description}</p>
      {renderUnique()}
    </motion.div>
  );
});
