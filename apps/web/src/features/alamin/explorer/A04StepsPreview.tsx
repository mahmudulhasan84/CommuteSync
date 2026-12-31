"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A04StepVariety } from "./a04-steps-catalog";

const CHART_DATA = [
  { name: "Host", taka: 120 },
  { name: "Rider 1", taka: 120 },
  { name: "Rider 2", taka: 60 },
];

export const A04StepsPreview = React.memo(function A04StepsPreview({
  variety,
  onSelect,
}: {
  variety: A04StepVariety;
  onSelect?: (v: A04StepVariety) => void;
}) {
  const [cost, setCost] = useState(300);
  const [fromSeg, setFromSeg] = useState(0);
  const hostShare = Math.round(cost * 0.4);
  const r1Share = Math.round(cost * 0.4);
  const r2Share = cost - hostShare - r1Share;
  const maxQuote = fromSeg === 0 ? Math.round(cost / 2) : Math.round((cost * 0.6) / 2);

  const renderUnique = () => {
    switch (variety.code) {
      case "A4-101":
        return (
          <div className="flex items-center gap-5 text-xs">
            <svg viewBox="0 0 36 36" className="h-20 w-20 -rotate-90 shrink-0">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#0f766e" strokeWidth="6" strokeDasharray="40 60" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#0284c7" strokeWidth="6" strokeDasharray="40 60" strokeDashoffset="-40" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="6" strokeDasharray="20 80" strokeDashoffset="-80" />
            </svg>
            <div className="space-y-1">
              <div><span className="inline-block h-2.5 w-2.5 rounded-full bg-teal-700 mr-1.5" />Host: ৳{hostShare} (40%)</div>
              <div><span className="inline-block h-2.5 w-2.5 rounded-full bg-sky-600 mr-1.5" />Full Rider: ৳{r1Share} (40%)</div>
              <div><span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500 mr-1.5" />2nd Seg Rider: ৳{r2Share} (20%)</div>
            </div>
          </div>
        );
      case "A4-102":
        return (
          <div className="space-y-2 text-xs">
            <div className="flex justify-between font-bold"><span>4km Seg 1: ৳120</span><span>6km Seg 2: ৳180</span></div>
            <div className="h-3.5 rounded-full overflow-hidden flex"><div className="w-2/5 bg-teal-700" /><div className="w-3/5 bg-sky-600" /></div>
          </div>
        );
      case "A4-103":
        return <div className="rounded-xl border bg-slate-50 p-3.5 text-xs"><b>Empty Segment Rule:</b> Segments with 0 riders are paid 100% by Host.</div>;
      case "A4-104":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Floor Rounding:</b> Rider shares floor down to integer poisha; remainder goes to Host.</div>;
      case "A4-105":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><b>Meters Split</b><div>4km = ৳120 · 6km = ৳180</div></div>
            <div className="rounded-xl border bg-teal-50/40 p-3"><b>Shares</b><div>Host ৳120 · R1 ৳120 · R2 ৳60</div></div>
          </div>
        );
      case "A4-106":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs">SPLIT_TRIP(৳300) → HOST=৳120 | R1=৳120 | R2=৳60</div>;
      case "A4-107":
        return (
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={CHART_DATA}><XAxis dataKey="name" tick={{ fontSize: 11 }} /><YAxis tick={{ fontSize: 11 }} /><Tooltip /><Bar dataKey="taka" fill="#0f766e" radius={[6, 6, 0, 0]} /></BarChart>
            </ResponsiveContainer>
          </div>
        );
      case "A4-108":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-r-lg border border-l-4 border-l-teal-700 p-2"><b>Host</b><div>৳{hostShare}</div></div>
            <div className="rounded-r-lg border border-l-4 border-l-sky-600 p-2"><b>Rider 1</b><div>৳{r1Share}</div></div>
            <div className="rounded-r-lg border border-l-4 border-l-amber-500 p-2"><b>Rider 2</b><div>৳{r2Share}</div></div>
          </div>
        );
      case "A4-109":
        return (
          <div className="rounded-xl border p-3.5 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Trip Cost: ৳{cost}</span><span>Host ৳{hostShare} · R1 ৳{r1Share} · R2 ৳{r2Share}</span></div>
            <input type="range" min={100} max={600} step={50} value={cost} onChange={(e) => setCost(Number(e.target.value))} className="w-full accent-teal-700" />
          </div>
        );
      case "A4-110":
        return <div className="rounded-xl border p-3.5 text-xs"><b>0 Riders Boarded:</b> Host covers 100% (৳{cost}).</div>;
      case "A4-111":
        return <div className="rounded-2xl bg-gradient-to-r from-teal-500/10 to-slate-100 border p-4 text-xs font-semibold">Glass Cost Split · ৳120 / ৳120 / ৳60</div>;
      case "A4-112":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>SPLIT: HOST ৳120 | R1 ৳120 | R2 ৳60</span><span>TOTAL ৳300</span></div>;

      // Step 2
      case "A4-201":
        return <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-4 flex justify-between items-center text-xs"><span><b>সর্বোচ্চ শেয়ার (quoteMaxShare):</b> শুধু আপনি ও Host থাকলে</span><b className="text-base text-teal-800">৳{maxQuote}</b></div>;
      case "A4-202":
        return <div className="rounded-xl border p-3.5 flex justify-between text-xs"><span>সম্ভাব্য: ৳90 – ৳{maxQuote}</span><b className="text-teal-800">Max Guaranteed: ৳{maxQuote}</b></div>;
      case "A4-203":
        return <div className="rounded-xl border bg-slate-50 p-3.5 font-mono text-xs">quoteMaxShare = Σ (segmentCost / 2) = ৳{maxQuote}</div>;
      case "A4-204":
        return (
          <div className="flex items-center justify-between text-xs">
            <div className="flex gap-2">
              <button type="button" onClick={() => setFromSeg(0)} className={`rounded-lg border px-3 py-1 font-semibold ${fromSeg === 0 ? "bg-teal-700 text-white" : "bg-white"}`}>Full Route (0→2)</button>
              <button type="button" onClick={() => setFromSeg(1)} className={`rounded-lg border px-3 py-1 font-semibold ${fromSeg === 1 ? "bg-teal-700 text-white" : "bg-white"}`}>2nd Seg (1→2)</button>
            </div>
            <b className="text-teal-800">Max Quote: ৳{maxQuote}</b>
          </div>
        );
      case "A4-205":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex items-center gap-2 text-xs"><ShieldCheck className="h-4 w-4 text-emerald-700" /><span>সর্বোচ্চ ৳{maxQuote}-এর বেশি কখনোই চার্জ হবে না; অন্য যাত্রী যোগ দিলে আরও কমবে।</span></div>;
      case "A4-206":
        return <div className="rounded-xl bg-slate-950 text-lime-400 font-mono p-4 text-xs">quoteMaxShare = {maxQuote * 100} poisha (৳{maxQuote})</div>;
      case "A4-207":
        return <div className="grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl border p-3"><b>1+1 (Max)</b><div>৳{maxQuote}</div></div><div className="rounded-xl border bg-emerald-50/40 p-3"><b>With Co-Rider</b><div>৳{Math.round(maxQuote * 0.67)}</div></div></div>;
      case "A4-208":
        return <div className="rounded-full border px-4 py-1.5 text-xs font-bold text-teal-800 inline-block">Max Share: ৳{maxQuote} (Less if others join)</div>;
      case "A4-209":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded-lg border p-2"><b>Your Path</b><div>10 km</div></div><div className="rounded-lg border p-2"><b>Max Quote</b><div>৳{maxQuote}</div></div><div className="rounded-lg border p-2"><b>If 3 Riders</b><div>৳100</div></div></div>;
      case "A4-210":
        return <div className="mx-auto max-w-xs rounded-xl bg-slate-900 text-white px-4 py-2.5 flex justify-between text-xs"><span>Max Quote</span><b>৳{maxQuote}</b></div>;
      case "A4-211":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 text-xs">যাত্রার আগে আপনি ঠিক কত টাকা পর্যন্ত দিতে হতে পারে (৳{maxQuote}) তা পরিষ্কার দেখতে পাবেন।</div>;
      case "A4-212":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>QUOTE_MAX_SHARE</span><span>৳{maxQuote}</span></div>;

      // Step 3
      case "A4-301":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 font-mono text-xs font-bold text-emerald-900">৳{hostShare} (Host) + ৳{r1Share} (R1) + ৳{r2Share} (R2) = ৳{cost} (Exact!)</div>;
      case "A4-302":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Spec Test (৳300, 4km + 6km):</b> Host = ৳120 · Full Rider = ৳120 · 2nd Seg = ৳60 ✓</div>;
      case "A4-303":
        return <div className="rounded-xl border border-dashed bg-slate-50 p-3.5 font-mono text-xs">12000p + 12000p + 6000p = 30000p (0p drift)</div>;
      case "A4-304":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Last-Segment Remainder:</b> Any odd poisha from proportional split lands cleanly in the last segment.</div>;
      case "A4-305":
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Role</th><th className="p-2">Share</th><th className="p-2 text-right">Poisha</th></tr></thead>
            <tbody className="divide-y">
              <tr><td className="p-2">Host</td><td className="p-2">৳120</td><td className="p-2 text-right font-mono">12000</td></tr>
              <tr><td className="p-2">Rider 1</td><td className="p-2">৳120</td><td className="p-2 text-right font-mono">12000</td></tr>
              <tr><td className="p-2">Rider 2</td><td className="p-2">৳60</td><td className="p-2 text-right font-mono">6000</td></tr>
            </tbody>
          </table>
        );
      case "A4-306":
        return <div className="rounded-full bg-emerald-100 text-emerald-900 px-4 py-1.5 text-xs font-bold inline-block">hostShare + Σshares === tripCost ✓</div>;
      case "A4-307":
        return <div className="rounded-xl bg-slate-950 text-emerald-400 font-mono p-4 text-xs">INVARIANT_PASS: SUM(30000p) === TRIP_COST(30000p)</div>;
      case "A4-308":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Random Stress Test:</b> 100% exact sum verified across randomized fares &amp; segments.</div>;
      case "A4-309":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Seg 1 (4km):</b> 12000p (Host 6000 + R1 6000) · <b>Seg 2 (6km):</b> 18000p (Host 6000 + R1 6000 + R2 6000)</div>;
      case "A4-310":
        return <div className="grid grid-cols-4 gap-2 text-xs text-center"><div className="rounded border p-2"><b>৳300</b><div>Total</div></div><div className="rounded border p-2"><b>৳120</b><div>Host</div></div><div className="rounded border p-2"><b>৳180</b><div>Riders</div></div><div className="rounded border p-2 text-emerald-700"><b>৳0</b><div>Drift</div></div></div>;
      case "A4-311":
        return <div className="grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl border p-3"><b>Formula</b><div>hostShare + Σshares</div></div><div className="rounded-xl border bg-emerald-50/40 p-3"><b>Result</b><div>= ৳300 Exact</div></div></div>;
      case "A4-312":
      default:
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>SUM VERIFIED: 120 + 120 + 60 = 300</span><span>0 DRIFT</span></div>;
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
