"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  MapPin,
  Search,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";
import type { A01StepVariety } from "./a01-steps-catalog";

const PILOT_STOPS = [
  { seq: 0, bn: "কুড়িল", en: "Kuril", km: "0.0", min: 0, needsCheck: false },
  { seq: 1, bn: "বসুন্ধরা", en: "Bashundhara", km: "1.1", min: 4, needsCheck: false },
  { seq: 2, bn: "নদ্দা", en: "Nadda", km: "2.0", min: 7, needsCheck: true },
  { seq: 3, bn: "নতুন বাজার", en: "Notun Bazar", km: "3.0", min: 10, needsCheck: false },
  { seq: 4, bn: "উত্তর বাড্ডা", en: "Uttar Badda", km: "4.8", min: 16, needsCheck: true },
];

export const A01StepsPreview = React.memo(function A01StepsPreview({
  variety,
  onSelect,
}: {
  variety: A01StepVariety;
  onSelect?: (v: A01StepVariety) => void;
}) {
  const [online, setOnline] = useState(true);
  const [sentToast, setSentToast] = useState(false);
  const [dir, setDir] = useState<"TO" | "FROM">("TO");
  const [q, setQ] = useState("");
  const [onlyFlagged, setOnlyFlagged] = useState(true);
  const [expanded, setExpanded] = useState<number | null>(2);
  const [selectedPin, setSelectedPin] = useState(3);

  const renderUnique = () => {
    switch (variety.code) {
      case "A1-101":
        return (
          <div className="rounded-xl border bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              {PILOT_STOPS.map((s) => (
                <button key={s.seq} type="button" onClick={() => setSelectedPin(s.seq)} className="inline-flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-1">
                  <span className="relative flex h-2.5 w-2.5">
                    {selectedPin === s.seq && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />}
                    <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${selectedPin === s.seq ? "bg-rose-600" : "bg-teal-600"}`} />
                  </span>
                  {s.bn}
                </button>
              ))}
            </div>
            <span className="font-semibold text-teal-800">Selected: {PILOT_STOPS.find((s) => s.seq === selectedPin)?.bn}</span>
          </div>
        );
      case "A1-102":
        return (
          <div className="rounded-xl border bg-emerald-50/40 p-4 flex flex-wrap gap-2 text-xs">
            {PILOT_STOPS.map((s) => (
              <button key={s.seq} type="button" onClick={() => setSelectedPin(s.seq)} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold border ${selectedPin === s.seq ? "bg-emerald-700 text-white" : "bg-white text-emerald-900"}`}>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> {s.bn}
              </button>
            ))}
          </div>
        );
      case "A1-103":
        return (
          <div className="rounded-xl border p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              {PILOT_STOPS.map((s, idx) => (
                <React.Fragment key={s.seq}>
                  <button type="button" onClick={() => setSelectedPin(s.seq)} className={`rounded-full px-2.5 py-1 font-semibold border ${selectedPin === s.seq ? "bg-teal-700 text-white" : "bg-slate-50"}`}>{s.bn}</button>
                  {idx < PILOT_STOPS.length - 1 && <div className="flex-1 h-1 bg-teal-600 rounded" />}
                </React.Fragment>
              ))}
            </div>
          </div>
        );
      case "A1-104":
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            {PILOT_STOPS.map((s) => (
              <button key={s.seq} type="button" onClick={() => setSelectedPin(s.seq)} className={`rounded-xl border px-3 py-1.5 font-bold ${selectedPin === s.seq ? "bg-slate-900 text-white" : "bg-white"}`}>#{s.seq} {s.bn}</button>
            ))}
          </div>
        );
      case "A1-105":
        return (
          <div className="rounded-xl border bg-slate-100 p-4 flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600">Interactive Dhaka Map Canvas</span>
            <div className="rounded-xl bg-white border shadow-sm px-3.5 py-2 font-bold text-teal-800">Pinned: নতুন বাজার (3.0 km)</div>
          </div>
        );
      case "A1-106":
        return (
          <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 flex flex-wrap gap-2 text-xs">
            {PILOT_STOPS.map((s) => (
              <button key={s.seq} type="button" onClick={() => setSelectedPin(s.seq)} className={`rounded-full px-3 py-1 border ${selectedPin === s.seq ? "border-cyan-400 bg-cyan-900/50 text-white" : "border-slate-700 text-slate-400"}`}>● {s.bn}</button>
            ))}
          </div>
        );
      case "A1-107":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span className="rounded bg-teal-700 text-white px-2.5 py-1 font-bold">Pickup: কুড়িল</span>
            <div className="flex-1 mx-3 border-b-2 border-teal-600" />
            <span className="rounded bg-slate-900 text-white px-2.5 py-1 font-bold">Drop: মালিবাগ</span>
          </div>
        );
      case "A1-108":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span className="font-semibold">Mini-Map Pin Legend:</span>
            <div className="flex gap-3"><span className="text-teal-700 font-bold">● Verified</span><span className="text-amber-700 font-bold">▲ needsCheck</span></div>
          </div>
        );
      case "A1-109":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            {PILOT_STOPS.slice(0, 3).map((s) => (
              <div key={s.seq} className="rounded-lg border p-2 text-center"><b>{s.bn}</b><div className="text-slate-500">{s.en}</div></div>
            ))}
          </div>
        );
      case "A1-110":
        return (
          <div className="rounded-xl border bg-teal-50/30 p-4 flex items-center gap-3 text-xs">
            <div className="h-10 w-10 rounded-full border-2 border-dashed border-teal-600 flex items-center justify-center font-bold text-teal-800">500m</div>
            <span>Walking radius halo centered on <b>নতুন বাজার</b></span>
          </div>
        );
      case "A1-111":
        return (
          <div className="rounded-xl border bg-white p-4 flex justify-between text-xs">
            <span className="font-semibold">Clean Vector Corridor: কুড়িল → বসুন্ধরা → নতুন বাজার</span>
            <span className="text-teal-700 font-bold">10 Pins</span>
          </div>
        );
      case "A1-112":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span><b>নতুন বাজার</b> · 23.7982, 90.4266</span>
            <span className="rounded bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-bold">GPS Verified</span>
          </div>
        );
      case "A1-201":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs bg-slate-50">
            <span className="inline-flex items-center gap-2 font-semibold"><Activity className="h-4 w-4 text-emerald-600" /> Worker Online</span>
            <button type="button" onClick={() => setSentToast(true)} className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white px-3 py-1.5 font-semibold"><Send className="h-3.5 w-3.5" /> Send Test Job</button>
          </div>
        );
      case "A1-202":
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 flex items-center justify-between text-xs">
            <span><b>Worker Asleep:</b> Job saved in PostgreSQL queue — zero error shown to user.</span>
            <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 font-bold">DB Queue Active</span>
          </div>
        );
      case "A1-203":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-lg border bg-slate-50 p-2 font-semibold">Retry 1 (5s)</div>
            <div className="rounded-lg border bg-amber-50 p-2 font-semibold">Retry 2 (15s)</div>
            <div className="rounded-lg border bg-rose-50 p-2 font-semibold text-rose-800">Retry 3 (Log Error)</div>
          </div>
        );
      case "A1-204":
        return (
          <div className="rounded-xl bg-slate-950 text-lime-400 font-mono p-4 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold"><Terminal className="h-4 w-4" /> POST /wake (x-worker-secret)</div>
            <div>{`401 if secret missing · 202 Accepted { queued: "test.ping" }`}</div>
          </div>
        );
      case "A1-205":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span><b>pg-boss (DIRECT_URL):</b> 4 Completed · 0 Failed</span>
            <span className="rounded bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-bold">Connected</span>
          </div>
        );
      case "A1-206":
        return (
          <div className="rounded-xl bg-slate-900 text-white p-3.5 flex items-center justify-between text-xs">
            <span className="text-emerald-400 font-bold">● WORKER READY (PORT 4000)</span>
            <button type="button" className="rounded bg-teal-600 px-3 py-1 font-semibold">Ping /wake</button>
          </div>
        );
      case "A1-207":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span>Simulated State: <b>{online ? "Online (/wake runs immediately)" : "Asleep (waits in Postgres DB)"}</b></span>
            <button type="button" onClick={() => setOnline((v) => !v)} className="rounded-lg border px-3 py-1 font-semibold">Toggle State</button>
          </div>
        );
      case "A1-208":
        return (
          <div className="rounded-full border px-4 py-2 flex items-center justify-between text-xs bg-white">
            <span className="font-semibold">Worker: Online · Latest: test.ping (completed)</span>
            <button type="button" className="text-teal-700 font-bold">Run Test</button>
          </div>
        );
      case "A1-209":
        return (
          <div className="grid grid-cols-4 gap-2 text-xs text-center">
            {["1. Trigger", "2. POST /wake", "3. pg-boss", "4. Completed"].map((s) => <div key={s} className="rounded-lg border bg-teal-50/40 p-2 font-semibold">{s}</div>)}
          </div>
        );
      case "A1-210":
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border p-3"><div>Status</div><b className="text-emerald-700">Online</b></div>
            <div className="rounded-xl border p-3"><div>Retries</div><b>Max 3x</b></div>
            <div className="rounded-xl border p-3"><div>Latest</div><b>test.ping</b></div>
          </div>
        );
      case "A1-211":
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span>{sentToast ? "test.ping queued successfully!" : "Click to test worker wake bridge"}</span>
            <button type="button" onClick={() => setSentToast(true)} className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">Send Test Job</button>
          </div>
        );
      case "A1-212":
        return (
          <div className="border-2 border-black bg-white p-3 text-xs font-bold flex justify-between items-center">
            <span>WORKER STATUS: ONLINE (DIRECT_URL)</span>
            <button type="button" className="bg-black text-white px-3 py-1">TEST JOB</button>
          </div>
        );
      case "A1-301":
        return (
          <div className="space-y-2.5 text-xs">
            <div className="flex gap-2">
              <button type="button" onClick={() => setDir("TO")} className={`rounded-lg px-3 py-1.5 font-semibold border ${dir === "TO" ? "bg-teal-700 text-white" : "bg-white"}`}>কুড়িল → মালিবাগ (TO)</button>
              <button type="button" onClick={() => setDir("FROM")} className={`rounded-lg px-3 py-1.5 font-semibold border ${dir === "FROM" ? "bg-teal-700 text-white" : "bg-white"}`}>মালিবাগ → কুড়িল (FROM)</button>
            </div>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stop..." className="w-full rounded-lg border px-3 py-1.5" />
          </div>
        );
      case "A1-302":
        return (
          <div className="relative pl-5 space-y-2 text-xs before:absolute before:left-2 before:top-1 before:bottom-1 before:w-0.5 before:bg-teal-600">
            {PILOT_STOPS.map((s) => (
              <div key={s.seq} className="relative flex justify-between">
                <span className="absolute -left-4 h-2.5 w-2.5 rounded-full bg-teal-700" />
                <span className="font-semibold">{s.bn} ({s.en})</span>
                <span className="text-slate-500">{s.km} km · +{s.min}m</span>
              </div>
            ))}
          </div>
        );
      case "A1-303":
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            {PILOT_STOPS.map((s) => (
              <span key={s.seq} className={`rounded-full px-3 py-1 font-semibold border ${s.bn.includes("বাড্ডা") ? "bg-teal-700 text-white" : "bg-slate-50"}`}>{s.bn}</span>
            ))}
          </div>
        );
      case "A1-304":
        return (
          <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
            {PILOT_STOPS.map((s) => <span key={s.seq} className="shrink-0 rounded-lg border bg-white px-3 py-1.5 font-semibold">{s.seq}. {s.bn}</span>)}
          </div>
        );
      case "A1-305":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border p-3 font-bold bg-teal-50/40">TO-KURIL-MALIBAG</div>
            <div className="sm:col-span-2 rounded-xl border divide-y px-3">
              {PILOT_STOPS.slice(0, 3).map((s) => <div key={s.seq} className="py-1.5 flex justify-between"><span>{s.bn}</span><span>{s.km} km</span></div>)}
            </div>
          </div>
        );
      case "A1-306":
        return (
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-bold">Start: কুড়িল</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg border px-3 py-1.5 font-semibold">Mid: নতুন বাজার</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg bg-slate-900 text-white px-3 py-1.5 font-bold">End: মালিবাগ</span>
          </div>
        );
      case "A1-307":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            {PILOT_STOPS.slice(0, 3).map((s) => (
              <div key={s.seq} className="rounded-xl border p-2.5"><div className="font-bold">{s.bn}</div><div className="text-slate-500">{s.km} km · +{s.min} min</div></div>
            ))}
          </div>
        );
      case "A1-308":
        return (
          <div className="rounded-xl border p-3 text-xs space-y-2">
            <div className="flex items-center gap-2 border-b pb-2"><Search className="h-3.5 w-3.5 text-slate-400" /><span>কুড়িল · Kuril | বসুন্ধরা · Bashundhara</span></div>
            <div className="text-slate-500">10 stops in TO-KURIL-MALIBAG</div>
          </div>
        );
      case "A1-309":
        return (
          <div className="space-y-1.5 text-xs">
            {PILOT_STOPS.slice(0, 3).map((s) => (
              <div key={s.seq} className="rounded-xl border p-2.5">
                <button type="button" onClick={() => setExpanded(expanded === s.seq ? null : s.seq)} className="w-full flex justify-between font-bold"><span>{s.bn}</span><span>+{s.min}m</span></button>
                {expanded === s.seq && <div className="mt-1 text-slate-500">Sequence #{s.seq} · {s.km} km from start</div>}
              </div>
            ))}
          </div>
        );
      case "A1-310":
        return (
          <div className="rounded-xl bg-slate-950 text-slate-100 p-4 text-xs flex justify-between items-center">
            <span className="font-bold text-teal-400">TO-KURIL-MALIBAG (10 Stops)</span>
            <span>Kuril → Malibag</span>
          </div>
        );
      case "A1-311":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="font-bold text-teal-800">TO: কুড়িল → মালিবাগ</div><div className="text-slate-500">10 stops · Morning</div></div>
            <div className="rounded-xl border p-3"><div className="font-bold text-slate-800">FROM: মালিবাগ → কুড়িল</div><div className="text-slate-500">10 stops · Return</div></div>
          </div>
        );
      case "A1-312":
        return (
          <div className="rounded-xl border px-4 py-2.5 flex justify-between text-xs">
            <span className="font-bold">TO-KURIL-MALIBAG</span>
            <span className="text-slate-500">10 Stops · 8.5 km</span>
          </div>
        );
      case "A1-401":
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-700" /><span><b>2 stops</b> flagged <code>needsCheck</code> for coordinate review.</span></div>
            <button type="button" className="rounded-lg bg-amber-700 text-white px-3 py-1 font-semibold">Verify on Map</button>
          </div>
        );
      case "A1-402":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3"><div className="font-bold text-emerald-800">Verified GPS</div><div>Kuril (23.8203, 90.4214)</div></div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3"><div className="font-bold text-amber-800">needsCheck</div><div>Nadda (Verify on map)</div></div>
          </div>
        );
      case "A1-403":
        return (
          <div className="rounded-xl border p-3.5 flex flex-wrap items-center gap-2 text-xs">
            <MapPin className="h-4 w-4 text-amber-600" />
            <span className="font-bold">Nadda:</span>
            <input defaultValue="23.8051" className="w-24 rounded border px-2 py-1 font-mono" />
            <input defaultValue="90.4255" className="w-24 rounded border px-2 py-1 font-mono" />
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">Mark Verified</button>
          </div>
        );
      case "A1-404":
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Pilot Stops Verified: 8 / 10</span><span className="text-amber-700">2 needsCheck</span></div>
            <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden"><div className="h-full w-4/5 bg-teal-700 rounded-full" /></div>
          </div>
        );
      case "A1-405":
        return (
          <div className="space-y-2 text-xs">
            <button type="button" onClick={() => setOnlyFlagged((v) => !v)} className="rounded-full bg-amber-100 text-amber-900 px-3 py-1 font-bold">{onlyFlagged ? "Showing Only needsCheck (2)" : "Showing All Stops (5)"}</button>
            <div className="text-slate-600">{PILOT_STOPS.filter((s) => !onlyFlagged || s.needsCheck).map((s) => s.bn).join(" · ")}</div>
          </div>
        );
      case "A1-406":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-lg border bg-amber-50 p-2 font-semibold">1. Flagged needsCheck</div>
            <div className="rounded-lg border bg-slate-50 p-2 font-semibold">2. Map Pin Match</div>
            <div className="rounded-lg border bg-emerald-50 p-2 font-semibold text-emerald-800">3. Verified ✓</div>
          </div>
        );
      case "A1-407":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div>Verified Stops</div><b className="text-emerald-700 text-base">8</b></div>
            <div className="rounded-xl border p-3"><div>needsCheck</div><b className="text-amber-700 text-base">2</b></div>
          </div>
        );
      case "A1-408":
        return (
          <div className="rounded-xl bg-slate-950 text-amber-300 font-mono p-4 text-xs">
            <div>[needsCheck] Nadda (seq=2) · Uttar Badda (seq=4)</div>
          </div>
        );
      case "A1-409":
        return (
          <div className="rounded-xl border p-3 text-xs">
            <div className="font-bold text-amber-800">Nadda (needsCheck)</div>
            <div className="text-slate-500">Landmark coordinates require manual map pin confirmation.</div>
          </div>
        );
      case "A1-410":
        return (
          <div className="space-y-1.5 text-xs">
            {PILOT_STOPS.filter((s) => s.needsCheck).map((s) => (
              <label key={s.seq} className="flex items-center gap-2 rounded-lg border p-2 cursor-pointer"><input type="checkbox" /><span>Verify {s.bn} ({s.en}) on map</span></label>
            ))}
          </div>
        );
      case "A1-411":
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 text-xs text-amber-900">
            <b>স্থানাঙ্ক অনুমান করা হয়নি:</b> <code>needsCheck</code> চিহ্নিত স্টপগুলো ম্যাপে মিলিয়ে যাচাই করার জন্য রাখা হয়েছে।
          </div>
        );
      case "A1-412":
      default:
        return (
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-4 py-1.5 text-xs font-bold text-amber-900">
            <AlertTriangle className="h-3.5 w-3.5" /> 2 Stops Flagged needsCheck · Tap to Verify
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
