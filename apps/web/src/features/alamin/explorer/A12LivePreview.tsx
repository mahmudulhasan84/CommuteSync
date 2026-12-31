"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  CloudRain,
  Filter,
  Info,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A12VarietyConfig } from "./a12-catalog";

const SAMPLE_EVENTS = [
  { id: "e1", route: "কুড়িল → মালিবাগ", date: "30 Dec", type: "ON_TIME", excluded: false, note: "Arrived 2m early" },
  { id: "e2", route: "মালিবাগ → কুড়িল", date: "29 Dec", type: "ON_TIME", excluded: false, note: "Completed" },
  { id: "e3", route: "কুড়িল → মালিবাগ", date: "27 Dec", type: "LATE_CANCEL", excluded: true, note: "জলাবদ্ধতা (Excluded)" },
  { id: "e4", route: "বসুন্ধরা → মালিবাগ", date: "25 Dec", type: "ON_TIME", excluded: false, note: "Completed" },
];

const SCORE_CHART = [
  { wk: "W1", score: 80 },
  { wk: "W2", score: 85 },
  { wk: "W3", score: 90 },
  { wk: "W4", score: 95 },
];

export const A12LivePreview = React.memo(function A12LivePreview({
  variety,
  onSelect,
}: {
  variety: A12VarietyConfig;
  onSelect?: (v: A12VarietyConfig) => void;
}) {
  const [hoursBefore, setHoursBefore] = useState(3);
  const [expandedRow, setExpandedRow] = useState<string | null>("e3");
  const [eventSearch, setEventSearch] = useState("");
  const [eventFilter, setEventFilter] = useState<"ALL" | "ON_TIME" | "EXCLUDED">("ALL");
  const [excludedByMod, setExcludedByMod] = useState(true);
  const [excuseTag, setExcuseTag] = useState<"অবরোধ" | "জলাবদ্ধতা" | "অন্যান্য">("জলাবদ্ধতা");
  const [appealNote, setAppealNote] = useState("রাস্তায় হাঁটু পানি থাকায় রাইড বাতিল করতে হয়েছে।");

  const renderUnique = () => {
    switch (variety.id) {
      case 1: // Circular Radial Score + New Member
        return (
          <div className="rounded-xl border p-4 flex items-center gap-4 text-xs">
            <div className="h-16 w-16 rounded-full border-4 border-teal-700 flex items-center justify-center font-bold text-teal-800 text-base shrink-0">80%</div>
            <div><div className="font-bold flex items-center gap-2">0.80 Reliability Score <span className="rounded-full bg-teal-50 border border-teal-200 text-teal-800 px-2 py-0.5 text-[11px]">নতুন সদস্য</span></div><div className="text-slate-500 mt-0.5">৫টির কম গণ্য ঘটনা থাকায় ডিফল্ট ০.৮০ প্রযোজ্য।</div></div>
          </div>
        );
      case 2: // BlaBlaCar-Style Trust Tier Badge
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-xl border-2 border-teal-600 bg-teal-50/50 p-2.5 font-bold text-teal-900">1. নতুন সদস্য (0.80)</div>
            <div className="rounded-xl border bg-slate-50 p-2.5 text-slate-500">2. নির্ভরযোগ্য (≥85%)</div>
            <div className="rounded-xl border bg-slate-50 p-2.5 text-slate-500">3. অ্যাম্বাসেডর (≥95%)</div>
          </div>
        );
      case 3: // Live Formula Equation Pill
        return (
          <div className="rounded-xl border bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-bold text-slate-800">Score = COMPLETED (3) / Countable (3) → &lt;5 events = 0.80</span>
            <span className="rounded-full bg-teal-700 text-white px-3 py-1 font-bold">80%</span>
          </div>
        );
      case 4: // 5-Event Unlock Progress Bar
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>নতুন সদস্য থেকে লাইভ স্কোর: ৩ / ৫টি ইভেন্ট</span><span className="text-teal-800">ডিফল্ট ০.৮০</span></div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full w-3/5 bg-teal-700 rounded-full" /></div>
          </div>
        );
      case 5: // Horizontal Color Score Gauge
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>0%</span><span className="text-teal-800">Current: 80% (0.80)</span><span>100%</span></div>
            <div className="h-3 rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-emerald-600 relative"><div className="absolute right-[20%] -top-1 h-5 w-1.5 bg-slate-900 rounded" /></div>
          </div>
        );
      case 6: // Dual-Role Host vs Rider Split
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="text-slate-500">As Host (12 rides)</div><div className="text-lg font-bold text-emerald-700">92%</div></div>
            <div className="rounded-xl border bg-teal-50/40 p-3"><div className="text-teal-800">As Rider (3 rides)</div><div className="text-lg font-bold text-teal-900">80% · নতুন সদস্য</div></div>
          </div>
        );
      case 7: // Minimalist Header Score Pill
        return (
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 px-4 py-1.5 text-xs font-bold text-teal-900">
            <Award className="h-4 w-4 text-teal-700" /> ★ ৮০% (০.৮০) · নতুন সদস্য
          </div>
        );
      case 8: // Dark Telemetry Score HUD
        return (
          <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 flex items-center justify-between text-xs font-mono">
            <div><div className="text-emerald-400 font-bold">RELIABILITY_SCORE: 0.80 (80%)</div><div className="text-slate-400">WINDOW=LAST_20 · NEW_MEMBER=TRUE</div></div>
            <span className="rounded bg-teal-700 px-2.5 py-1 text-white font-sans font-bold">Verified</span>
          </div>
        );
      case 9: // Warm Editorial Trust Digest
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 text-xs space-y-1">
            <div className="font-serif text-sm font-bold text-amber-950">রিলায়েবিলিটি সারসংক্ষেপ</div>
            <p className="text-amber-900/80">আপনার শেষ ২০টি গণ্য ঘটনার মধ্যে ৩টি সময়মতো সম্পন্ন হয়েছে। ৫টির কম হওয়ায় প্রোফাইলে <b>০.৮০ (নতুন সদস্য)</b> দেখানো হচ্ছে।</p>
          </div>
        );
      case 10: // Recharts Reliability Trend
        return (
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SCORE_CHART} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="wk" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="score" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 11: // Glassmorphic Floating Score
        return (
          <div className="rounded-2xl bg-gradient-to-br from-teal-500/15 via-emerald-500/10 to-slate-100 backdrop-blur-md border border-white/70 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold text-slate-900">Glass Reliability Card</div><div className="text-slate-600">Last 20 countable rides · Default 0.80</div></div>
            <span className="rounded-full bg-white px-3 py-1 font-bold text-teal-800 shadow-sm">80% · নতুন সদস্য</span>
          </div>
        );
      case 12: // WCAG AAA High-Contrast Score
        return (
          <div className="border-2 border-black bg-white p-3 text-xs font-bold flex justify-between items-center">
            <span>RELIABILITY SCORE (WCAG AAA)</span>
            <span className="bg-black text-white px-2.5 py-1">0.80 · নতুন সদস্য</span>
          </div>
        );
      case 13: // 4-Tile Bento Event Matrix
        return (
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5"><b className="text-base text-emerald-800">3</b><div>On-Time</div></div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5"><b className="text-base text-amber-800">0</b><div>Late Cancel</div></div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5"><b className="text-base text-rose-800">0</b><div>No-Show</div></div>
            <div className="rounded-xl bg-slate-100 border p-2.5"><b className="text-base text-slate-700">1</b><div>Excluded</div></div>
          </div>
        );
      case 14: // 2-Hour Early-Cancel Grace Banner
        return (
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 flex items-center gap-3 text-xs">
            <Clock className="h-5 w-5 text-teal-700 shrink-0" />
            <div><b>২ ঘণ্টার বেশি আগে বাতিল করলে গণ্য নয়:</b> যাত্রার কমপক্ষে ২ ঘণ্টা আগে রাইড বাতিল করলে কোনো পেনাল্টি বা নেগেটিভ ইভেন্ট যোগ হয় না।</div>
          </div>
        );
      case 15: // Last-20-Events Sliding Dots
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="font-bold">Last 20 Countable Window (3 Filled · 17 Open)</div>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: 20 }).map((_, i) => (
                <span key={i} className={`h-3 w-3 rounded-full ${i < 3 ? "bg-emerald-600" : i === 3 ? "bg-slate-300" : "border border-dashed border-slate-300"}`} />
              ))}
            </div>
          </div>
        );
      case 16: // Proportional Event Stacked Bar
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>75% On-Time (3)</span><span>25% Excluded (1)</span></div>
            <div className="h-3.5 rounded-full overflow-hidden flex"><div className="w-3/4 bg-emerald-600" /><div className="w-1/4 bg-slate-300" /></div>
          </div>
        );
      case 17: // Duplicate-Event Idempotency Shield
        return (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 flex items-center gap-2.5 text-xs">
            <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" />
            <span><b>ডুপ্লিকেট সুরক্ষা:</b> একই রাইডের একই ঘটনা (<code>rideId + type</code>) ডেটাবেসে দুবার লেখা হবে না।</span>
          </div>
        );
      case 18: // Host vs Rider Penalty Breakdown
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="font-bold">HOST_LATE_CANCEL</div><div className="text-slate-500">0 events (&lt;2h before ride)</div></div>
            <div className="rounded-xl border p-3"><div className="font-bold">LATE_CANCEL / NO_SHOW</div><div className="text-slate-500">0 active penalties</div></div>
          </div>
        );
      case 19: // Countable vs Ignored Events Split
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/30 p-3"><div className="font-bold text-emerald-900">Counted in Score (3)</div><div>3 On-Time Rides</div></div>
            <div className="rounded-xl border bg-slate-50 p-3"><div className="font-bold text-slate-700">Ignored / Grace (2)</div><div>1 &gt;2h Cancel · 1 Waterlogging</div></div>
          </div>
        );
      case 20: // Interactive 2-Hour Grace Slider
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>বাতিলের সময়: যাত্রার {hoursBefore} ঘণ্টা আগে</span><span className={hoursBefore >= 2 ? "text-emerald-700" : "text-rose-700"}>{hoursBefore >= 2 ? "গণ্য নয় (No Penalty)" : "LATE_CANCEL গণ্য হবে"}</span></div>
            <input type="range" min={0} max={6} step={0.5} value={hoursBefore} onChange={(e) => setHoursBefore(Number(e.target.value))} className="w-full accent-teal-700" />
          </div>
        );
      case 21: // 3-Column Event Kanban
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border bg-emerald-50/40 p-2.5"><div className="font-bold text-emerald-800">ON_TIME (3)</div><div>Completed smoothly</div></div>
            <div className="rounded-xl border bg-rose-50/40 p-2.5"><div className="font-bold text-rose-800">PENALTY (0)</div><div>No active penalties</div></div>
            <div className="rounded-xl border bg-slate-50 p-2.5"><div className="font-bold text-slate-700">EXCLUDED (1)</div><div>Waterlogging waived</div></div>
          </div>
        );
      case 22: // Ticket-Stub Metric Counters
        return (
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-r-xl border border-l-4 border-l-emerald-600 p-2.5"><b>3 On-Time</b> · Counted</div>
            <div className="rounded-r-xl border border-l-4 border-l-slate-400 p-2.5"><b>1 Excluded</b> · Not counted</div>
          </div>
        );
      case 23: // Traffic-Light Reliability Matrix
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 font-bold">● On-Time: 3</span>
            <span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 font-bold">● Late Cancel: 0</span>
            <span className="rounded-full bg-rose-100 text-rose-800 px-3 py-1 font-bold">● No-Show: 0</span>
          </div>
        );
      case 24: // SVG Donut of Last 20 Rides
        return (
          <div className="flex items-center gap-4 rounded-xl border p-4 text-xs">
            <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#e2e8f0" strokeWidth="4" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#0f766e" strokeWidth="4" strokeDasharray="80 20" />
            </svg>
            <div><div className="font-bold">100% of Countable Events On-Time</div><div className="text-slate-500">Default 0.80 shown until 5 countable rides</div></div>
          </div>
        );
      case 25: // Zero-Penalty Clean Streak Card
        return (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-bold text-emerald-900"><UserCheck className="h-4 w-4" /> Clean Streak: 3 Consecutive On-Time Rides</span>
            <span className="text-emerald-700 font-semibold">0 Penalties</span>
          </div>
        );
      case 26: // Accordion Event Source Inspector
        return (
          <div className="space-y-1.5 text-xs">
            {SAMPLE_EVENTS.slice(0, 3).map((ev) => (
              <div key={ev.id} className="rounded-xl border p-2.5">
                <button type="button" onClick={() => setExpandedRow(expandedRow === ev.id ? null : ev.id)} className="w-full flex justify-between font-semibold">
                  <span>{ev.route} · {ev.date}</span>
                  <span>{ev.excluded ? "EXCLUDED" : ev.type}</span>
                </button>
                {expandedRow === ev.id && <div className="mt-1 text-[11px] text-slate-500 bg-slate-50 p-2 rounded">Source: {ev.note}</div>}
              </div>
            ))}
          </div>
        );
      case 27: // Pro 5-Col Event Source Table
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Route</th><th className="p-2">Date</th><th className="p-2">Note</th><th className="p-2 text-right">Status</th></tr></thead>
            <tbody className="divide-y">
              {SAMPLE_EVENTS.map((ev) => (
                <tr key={ev.id}><td className="p-2">{ev.route}</td><td className="p-2">{ev.date}</td><td className="p-2 text-slate-500">{ev.note}</td><td className="p-2 text-right font-bold">{ev.excluded ? "EXCLUDED" : ev.type}</td></tr>
              ))}
            </tbody>
          </table>
        );
      case 28: // Vertical Event Audit Timeline
        return (
          <div className="relative pl-5 space-y-2.5 text-xs before:absolute before:left-2 before:top-1 before:bottom-1 before:w-0.5 before:bg-slate-200">
            {SAMPLE_EVENTS.slice(0, 3).map((ev) => (
              <div key={ev.id} className="relative flex justify-between">
                <span className={`absolute -left-4 h-2.5 w-2.5 rounded-full ${ev.excluded ? "bg-slate-400" : "bg-emerald-600"}`} />
                <span><b>{ev.date}</b> · {ev.route}</span>
                <span className="text-slate-500">{ev.excluded ? "EXCLUDED" : ev.type}</span>
              </div>
            ))}
          </div>
        );
      case 29: // Searchable Event Source Filter
        return (
          <div className="space-y-2 text-xs">
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1 min-w-[160px]"><Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" /><input value={eventSearch} onChange={(e) => setEventSearch(e.target.value)} placeholder="Search route..." className="w-full rounded-lg border pl-8 pr-2 py-1" /></div>
              {(["ALL", "ON_TIME", "EXCLUDED"] as const).map((f) => (
                <button key={f} type="button" onClick={() => setEventFilter(f)} className={`rounded-full px-2.5 py-1 font-semibold ${eventFilter === f ? "bg-teal-700 text-white" : "bg-slate-100"}`}><Filter className="h-3 w-3 inline mr-1" />{f}</button>
              ))}
            </div>
            <div className="divide-y rounded-lg border px-3">
              {SAMPLE_EVENTS.filter((ev) => (eventFilter === "ALL" || (eventFilter === "EXCLUDED" ? ev.excluded : !ev.excluded)) && ev.route.includes(eventSearch)).map((ev) => (
                <div key={ev.id} className="py-1.5 flex justify-between"><span>{ev.route} ({ev.date})</span><span>{ev.excluded ? "EXCLUDED" : ev.type}</span></div>
              ))}
            </div>
          </div>
        );
      case 30: // Why Is My Score 80% Explainer
        return (
          <div className="rounded-xl border bg-slate-50 p-4 text-xs space-y-1.5">
            <div className="font-bold flex items-center gap-1.5"><Info className="h-4 w-4 text-teal-700" /> প্রতিটি সংখ্যার উৎস:</div>
            <div className="text-slate-600">• <b>On-Time (3):</b> ৩০ ডিসে, ২৯ ডিসে, ২৫ ডিসে রাইড সম্পন্ন। • <b>Excluded (1):</b> ২৭ ডিসে জলাবদ্ধতা ছাড়।</div>
          </div>
        );
      case 31: // Click-to-Inspect Source Chips
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            {SAMPLE_EVENTS.map((ev) => (
              <span key={ev.id} className="rounded-full border bg-white px-3 py-1 font-medium">{ev.date}: {ev.route} ({ev.excluded ? "Excluded" : "On-Time"})</span>
            ))}
          </div>
        );
      case 32: // Dual-Theme Audit Split
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden border text-xs">
            <div className="bg-white p-3.5"><div className="font-bold">80% (নতুন সদস্য)</div><div className="text-slate-500">Click logs on right to audit</div></div>
            <div className="bg-slate-900 text-emerald-400 font-mono p-3.5 space-y-1"><div>30 Dec: ON_TIME (Kuril)</div><div>27 Dec: EXCLUDED (Rain)</div></div>
          </div>
        );
      case 33: // Ride-Card Linked Proof Strip
        return (
          <div className="rounded-xl border p-3 flex items-center justify-between text-xs">
            <span><b>৩০ ডিসে:</b> কুড়িল → মালিবাগ (Arrived 2m early)</span>
            <span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold">ON_TIME</span>
          </div>
        );
      case 34: // Sticky-Header 20-Event Log
        return (
          <div className="max-h-28 overflow-y-auto rounded-xl border text-xs">
            <div className="sticky top-0 bg-slate-100 px-3 py-1.5 font-bold border-b">Last 20 Source Events</div>
            <div className="divide-y px-3">
              {SAMPLE_EVENTS.map((ev) => <div key={ev.id} className="py-1.5 flex justify-between"><span>{ev.route}</span><span>{ev.date}</span></div>)}
            </div>
          </div>
        );
      case 35: // Badge-First Source Rows
        return (
          <div className="space-y-1.5 text-xs">
            {SAMPLE_EVENTS.slice(0, 3).map((ev) => (
              <div key={ev.id} className="flex items-center gap-2 rounded-lg border px-3 py-1.5">
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${ev.excluded ? "bg-slate-200 text-slate-700" : "bg-emerald-600 text-white"}`}>{ev.excluded ? "EXCLUDED" : ev.type}</span>
                <span>{ev.route}</span><span className="ml-auto text-slate-400">{ev.date}</span>
              </div>
            ))}
          </div>
        );
      case 36: // Mobile Thumb-Friendly Source Card
        return (
          <div className="mx-auto max-w-xs rounded-2xl border-2 border-slate-300 bg-slate-50 p-3 text-xs space-y-1.5">
            <div className="font-bold text-center">Source Log (4 Events)</div>
            <div className="rounded-lg bg-white p-2 flex justify-between"><span>30 Dec · Kuril</span><b className="text-emerald-700">ON_TIME</b></div>
          </div>
        );
      case 37: // Structured Audit Proof Card
        return (
          <div className="rounded-xl border border-dashed p-4 font-mono text-xs space-y-1">
            <div className="font-bold">RELIABILITY AUDIT PROOF</div>
            <div>COUNTED_ON_TIME=3 | EXCLUDED=1 | DEFAULT_NEW_MEMBER=0.80</div>
          </div>
        );
      case 38: // Inline Penalty Appeal Form
        return (
          <div className="rounded-xl border p-4 space-y-2 text-xs">
            <div className="font-bold">পেনাল্টি ইভেন্টের বিরুদ্ধে আপিল করুন</div>
            <div className="flex gap-2">
              <input value={appealNote} onChange={(e) => setAppealNote(e.target.value)} className="flex-1 rounded-lg border px-3 py-1.5" />
              <button type="button" className="rounded-lg bg-teal-700 text-white px-3.5 py-1.5 font-semibold">আপিল পাঠান</button>
            </div>
          </div>
        );
      case 39: // Blockade & Waterlogging Quick Chips
        return (
          <div className="rounded-xl border p-4 space-y-2 text-xs">
            <div className="font-bold">কারণ বাছাই করুন (অবরোধ / জলাবদ্ধতা ছাড়):</div>
            <div className="flex flex-wrap gap-2">
              {(["অবরোধ", "জলাবদ্ধতা", "অন্যান্য"] as const).map((tag) => (
                <button key={tag} type="button" onClick={() => setExcuseTag(tag)} className={`rounded-full px-3 py-1 font-semibold border ${excuseTag === tag ? "bg-teal-700 text-white" : "bg-white"}`}>{tag}</button>
              ))}
            </div>
          </div>
        );
      case 40: // Before-vs-After Score Preview
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs bg-emerald-50/40">
            <div><span className="text-slate-500">আগের স্কোর:</span> <b className="line-through text-rose-700">75%</b> <span className="mx-2">→</span> <span className="text-emerald-800 font-bold">বাদ দেওয়ার পর: 100%</span></div>
            <span className="rounded-full bg-emerald-700 text-white px-2.5 py-0.5 font-bold">Recalculated</span>
          </div>
        );
      case 41: // Moderator Exclusion Workbench
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">27 Dec · LATE_CANCEL (জলাবদ্ধতা)</div><div className="text-slate-500">Moderator toggle: excluded = {String(excludedByMod)}</div></div>
            <button type="button" onClick={() => setExcludedByMod((v) => !v)} className={`rounded-lg px-3 py-1.5 font-semibold ${excludedByMod ? "bg-emerald-700 text-white" : "bg-amber-600 text-white"}`}>{excludedByMod ? "Excluded ✓" : "Exclude Event"}</button>
          </div>
        );
      case 42: // Appeal Status Tracker Stepper
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-lg border bg-teal-50 p-2 font-semibold">1. আপিল জমা</div>
            <div className="rounded-lg border bg-teal-50 p-2 font-semibold">2. মডারেটর যাচাই</div>
            <div className="rounded-lg border bg-emerald-700 text-white p-2 font-bold">3. বাদ ও রিক্যালকুলেট ✓</div>
          </div>
        );
      case 43: // Strikethrough Excluded Event Row
        return (
          <div className="rounded-xl border p-3 flex items-center justify-between text-xs">
            <span className="line-through text-slate-400">27 Dec · LATE_CANCEL (Kuril → Malibag)</span>
            <span className="rounded-full bg-slate-100 text-slate-700 px-2.5 py-0.5 font-bold">EXCLUDED (জলাবদ্ধতা)</span>
          </div>
        );
      case 44: // Citywide Disruption Amnesty
        return (
          <div className="rounded-xl border border-sky-200 bg-sky-50/50 p-3.5 flex items-center gap-3 text-xs">
            <CloudRain className="h-5 w-5 text-sky-700 shrink-0" />
            <div><b>ঢাকা জলাবদ্ধতা / অবরোধ ছাড়:</b> প্রাকৃতিক দুর্যোগ বা অবরোধের কারণে বাতিল হওয়া রাইড মডারেটর কর্তৃক পেনাল্টি থেকে বাদ দেওয়া যায়।</div>
          </div>
        );
      case 45: // 2-Col Appeal vs Mod Decision
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="font-bold">User Appeal</div><div className="text-slate-500">“অবরোধের কারণে বের হতে পারিনি”</div></div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3"><div className="font-bold text-emerald-900">Moderator Approved</div><div>excluded=true · Score Recalculated</div></div>
          </div>
        );
      case 46: // One-Tap Exclude for Blockade
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-2 font-semibold"><AlertTriangle className="h-4 w-4 text-amber-600" /> অবরোধের কারণে দেরিতে বাতিল?</span>
            <button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1.5 font-semibold">Exclude (Blockade)</button>
          </div>
        );
      case 47: // Appeal Approved & Recalc Toast
        return (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 flex items-center justify-between text-xs">
            <span className="font-bold text-emerald-900">আপিল মঞ্জুর হয়েছে — আপনার স্কোর পুনরায় হিসাব করা হয়েছে!</span>
            <span className="font-bold text-emerald-800">80% → 90%</span>
          </div>
        );
      case 48: // Already-Excluded Lock Guard
        return (
          <div className="rounded-xl border bg-slate-50 p-3.5 flex items-center gap-2.5 text-xs text-slate-700">
            <Lock className="h-4 w-4 text-slate-600 shrink-0" />
            <span>এই ইভেন্টটি ইতিমধ্যে <code>excluded=true</code> হিসেবে বাদ দেওয়া হয়েছে।</span>
          </div>
        );
      case 49: // Monochrome Ink Appeal Ledger
        return (
          <div className="border-y-2 border-slate-900 py-3 font-serif text-xs flex justify-between">
            <span><b>Appeal #A-12:</b> Waterlogging (27 Dec)</span>
            <span className="font-bold">EXCLUDED &amp; RECALCULATED</span>
          </div>
        );
      case 50: // Full A-12 Reliability Studio
      default:
        return (
          <div className="rounded-xl border border-teal-200 bg-slate-50 p-4 space-y-2 text-xs">
            <div className="flex justify-between font-bold"><span>Full A-12 Reliability Studio</span><span className="text-teal-800">80% (নতুন সদস্য)</span></div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded bg-white border p-2">3 On-Time · 0 Penalties · 1 Excluded</div>
              <div className="rounded bg-white border p-2">Inspect Sources + Appeal / Mod Exclude</div>
            </div>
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
