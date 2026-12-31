"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Ban,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  EyeOff,
  Filter,
  Flame,
  Footprints,
  GitMerge,
  Keyboard,
  Lock,
  MapPin,
  MapPinned,
  Navigation,
  Search,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A09VarietyConfig } from "./a09-catalog";

const SAMPLE_STOPS = [
  { id: "s1", code: "NOTUN-01", nameBn: "নতুন বাজার গেট", nameEn: "Notun Bazar Gate", approved: true, futureRides: 6, distM: 28, votes: 14 },
  { id: "s2", code: "BASH-02", nameBn: "বসুন্ধরা গেট ২", nameEn: "Bashundhara Gate 2", approved: false, futureRides: 0, distM: 44, votes: 7 },
  { id: "s3", code: "KURIL-03", nameBn: "কুড়িল ফ্লাইওভার", nameEn: "Kuril Flyover Bay", approved: true, futureRides: 0, distM: 320, votes: 21 },
  { id: "s4", code: "BADDA-04", nameBn: "মধ্য বাড্ডা", nameEn: "Middle Badda", approved: true, futureRides: 3, distM: 610, votes: 9 },
];

const STOP_CHART = [
  { stop: "Notun", rides: 24, pending: 2 },
  { stop: "Bashundhara", rides: 18, pending: 4 },
  { stop: "Kuril", rides: 31, pending: 1 },
  { stop: "Badda", rides: 12, pending: 3 },
];

export const A09LivePreview = React.memo(function A09LivePreview({
  variety,
  onSelect,
}: {
  variety: A09VarietyConfig;
  onSelect?: (v: A09VarietyConfig) => void;
}) {
  const [distM, setDistM] = useState(32);
  const [curb, setCurb] = useState<"Northbound" | "Southbound" | "Inner Loop">("Northbound");
  const [coSigns, setCoSigns] = useState(7);
  const [addressInput, setAddressInput] = useState("Road 11 & Kemal Ataturk Corner");
  const [checks, setChecks] = useState([true, true, true, false]);
  const [expandedStop, setExpandedStop] = useState<string | null>("s2");
  const [disabledS1, setDisabledS1] = useState(false);
  const [searchStop, setSearchStop] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "APPROVED" | "PENDING">("ALL");

  const renderUnique = () => {
    switch (variety.id) {
      case 1: // Grab Green-Dot Entrance Snapper
        return (
          <div className="rounded-xl border bg-emerald-50/40 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow ring-4 ring-emerald-200"><MapPin className="h-4 w-4" /></div>
              <div><div className="font-bold text-slate-900">Notun Bazar Gate B — Beside North Cafe</div><div className="text-emerald-700 font-medium">● Approved Entrance Pin · 0 free-text needed</div></div>
            </div>
            <span className="rounded-full bg-emerald-700 text-white px-3 py-1 font-semibold">Snapped</span>
          </div>
        );
      case 2: // Express Pool Dotted Walk Corridor
        return (
          <div className="rounded-xl border bg-slate-50 p-4 text-xs space-y-2">
            <div className="flex items-center justify-between font-semibold">
              <span className="inline-flex items-center gap-1.5 text-teal-800"><Footprints className="h-4 w-4" /> 2 min walk · 135m to Kuril Flyover Bay</span>
              <span className="text-slate-500">Sidewalk safe</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-[11px]">General Area</span>
              <div className="flex-1 border-b-2 border-dashed border-teal-600" />
              <span className="rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-[11px] font-bold">Pickup Pin</span>
            </div>
          </div>
        );
      case 3: // Live 50m Geofence Halo & Snap
        return (
          <div className="rounded-xl border border-teal-200 bg-teal-50/30 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full border-2 border-dashed border-teal-600 bg-teal-100/60 flex items-center justify-center font-bold text-teal-800">50m</div>
              <div><div className="font-bold">Existing Stop Found Inside 50m Halo!</div><div className="text-slate-600">Notun Bazar Gate is just <b>28m</b> away.</div></div>
            </div>
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">Snap to Notun Bazar (28m)</button>
          </div>
        );
      case 4: // Already-a-Spot-Nearby Intercept
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50/60 p-4 text-xs space-y-2.5">
            <div className="font-bold text-amber-950">Stop Detected 28m Away — Use Existing Instead?</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg bg-white border border-emerald-400 p-2.5"><div className="font-bold text-emerald-800">Notun Bazar Gate (Approved)</div><div className="text-slate-500">28m away · 24 weekly rides</div></div>
              <div className="rounded-lg bg-white/70 border p-2.5 flex items-center justify-between"><span className="text-slate-600">Submit as separate curb</span><button type="button" className="rounded bg-slate-800 text-white px-2.5 py-1">Continue</button></div>
            </div>
          </div>
        );
      case 5: // Split-Curb Side Disambiguator
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2.5">
            <div className="font-bold">Select Exact Curb Side (Within 50m)</div>
            <div className="flex flex-wrap gap-2">
              {(["Northbound", "Southbound", "Inner Loop"] as const).map((side) => (
                <button key={side} type="button" onClick={() => setCurb(side)} className={`rounded-lg px-3 py-1.5 font-semibold border ${curb === side ? "bg-teal-700 text-white border-teal-700" : "bg-white text-slate-700"}`}>{side} Curb</button>
              ))}
            </div>
          </div>
        );
      case 6: // Pending-Stop Co-Sign (+1 Request)
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs bg-amber-50/30">
            <div><div className="font-bold">Bashundhara Gate 2 (Pending Review)</div><div className="text-slate-500">44m from your pin · {coSigns} commuters requested this spot</div></div>
            <button type="button" onClick={() => setCoSigns((c) => c + 1)} className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 text-white px-3 py-1.5 font-semibold"><ThumbsUp className="h-3.5 w-3.5" /> +1 Co-Sign ({coSigns})</button>
          </div>
        );
      case 7: // Landmark Photo-Chip & Bay Strip
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            {[{ bay: "Bay 1", title: "North Cafe Curb", tag: "Covered" }, { bay: "Bay 2", title: "Metro Exit B", tag: "Lit" }, { bay: "Bay 3", title: "Campus Gate", tag: "Guard" }].map((b) => (
              <div key={b.bay} className="rounded-xl border bg-slate-50 p-2.5 space-y-1"><span className="rounded bg-teal-700 text-white px-1.5 py-0.5 text-[10px] font-bold">{b.bay}</span><div className="font-bold">{b.title}</div><div className="text-[11px] text-slate-500">{b.tag}</div></div>
            ))}
          </div>
        );
      case 8: // Rendezvous Color Beacon Card
        return (
          <div className="rounded-xl bg-teal-700 text-white p-4 flex items-center justify-between text-xs">
            <div><div className="text-[10px] uppercase tracking-wider opacity-80">Rendezvous Beacon</div><div className="text-base font-bold">TEAL WAVE · Notun Bazar Gate</div></div>
            <div className="h-10 w-10 rounded-full bg-white/20 border-2 border-white animate-pulse" />
          </div>
        );
      case 9: // In-Flow Unsafe Curb Flag Pill
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-600" /><span>Dark or blocked curb at Middle Badda?</span></div>
            <div className="flex gap-2">
              <button type="button" className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1 font-semibold text-amber-900">Flag Curb</button>
              <button type="button" className="rounded-lg bg-teal-700 text-white px-2.5 py-1 font-semibold">Pivot to Kuril (80m)</button>
            </div>
          </div>
        );
      case 10: // Interactive 50m Proximity Slider
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Distance to Nearest Existing Stop: {distM}m</span><span className={distM <= 50 ? "text-amber-700" : "text-emerald-700"}>{distM <= 50 ? "≤ 50m: Reuse Existing" : "> 50m: New Stop Allowed"}</span></div>
            <input type="range" min={5} max={120} value={distM} onChange={(e) => setDistM(Number(e.target.value))} className="w-full accent-teal-700" />
          </div>
        );
      case 11: // Airbnb Approximate Privacy Ring
        return (
          <div className="rounded-xl border bg-slate-50 p-4 flex items-center gap-4 text-xs">
            <div className="h-14 w-14 rounded-full bg-teal-500/15 border-2 border-teal-600/50 flex items-center justify-center font-bold text-teal-800 shrink-0">~300m</div>
            <div><div className="font-bold">Approximate Privacy Zone (No Home Pins)</div><div className="text-slate-600">Only public corners inside this 300m ring are shown. Exact house location is never stored.</div></div>
          </div>
        );
      case 12: // House-Number Stripper Input
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <label className="font-bold block">Public Cross-Street / Landmark Name</label>
            <input value={addressInput} onChange={(e) => setAddressInput(e.target.value.replace(/\b(house|plot|flat|#)\s*\d+/gi, "[STRIPPED]"))} className="w-full rounded-lg border px-3 py-1.5" />
            <div className="text-[11px] text-emerald-700">Auto-strips house/flat numbers so home addresses are never saved.</div>
          </div>
        );
      case 13: // Residential-Zone Friction Toast
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 flex items-center gap-3 text-xs">
            <Navigation className="h-5 w-5 text-amber-700 shrink-0" />
            <div><b>Private Residential Curb Detected:</b> Move pin 45m to the main arterial corner for privacy &amp; safe car turnaround.</div>
          </div>
        );
      case 14: // Stop-Only Manifest Projection
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border bg-slate-50 p-3"><div className="font-bold text-slate-500 mb-1">ONLY YOU SEE</div><div>Origin: Private (Hidden)</div></div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3"><div className="font-bold text-teal-800 mb-1">CO-RIDERS SEE</div><div>Stop: NOTUN-01 · Notun Bazar</div></div>
          </div>
        );
      case 15: // Private vs Public Origin Split
        return (
          <div className="rounded-xl overflow-hidden border grid grid-cols-2 text-xs">
            <div className="bg-slate-900 text-slate-100 p-3.5 space-y-1"><div className="font-bold flex items-center gap-1"><EyeOff className="h-3.5 w-3.5 text-amber-400" /> Private Origin</div><div className="text-slate-400">Stored locally only · Never in DB</div></div>
            <div className="bg-white p-3.5 space-y-1"><div className="font-bold text-teal-800">Public Stop</div><div>Kuril Flyover Bay (Approved)</div></div>
          </div>
        );
      case 16: // Zero-Home-Storage Audit Shield
        return (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50/60 p-4 flex items-center gap-3 text-xs">
            <ShieldCheck className="h-6 w-6 text-emerald-700 shrink-0" />
            <div><b>Zero-Home-Storage Guarantee:</b> <code>home_address = null</code> in database. Only approved public pickup coordinates are persisted.</div>
          </div>
        );
      case 17: // Blur-Protected Origin Preview
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div className="blur-[2.5px] select-none bg-slate-100 px-3 py-1.5 rounded">23.8103, 90.4125 (Private)</div>
            <span className="text-slate-400">→</span>
            <div className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">Public: Notun Bazar Gate</div>
          </div>
        );
      case 18: // One-Tap Public Landmark Picker
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            {["BUET Main Gate", "BRAC Bank Head Office", "Metro Uttara North", "Notun Bazar", "Kuril Bus Bay"].map((lm) => (
              <button key={lm} type="button" className="rounded-full border border-teal-200 bg-teal-50/50 px-3 py-1.5 font-semibold text-teal-900 hover:bg-teal-100">{lm}</button>
            ))}
          </div>
        );
      case 19: // Split-Pane Map Triage Workbench
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3 space-y-1.5"><div className="font-bold">Pending Queue (1)</div><div className="rounded-lg bg-amber-50 border border-amber-200 p-2 font-semibold">Bashundhara Gate 2 · 44m match</div></div>
            <div className="rounded-xl border bg-slate-100 p-3 flex items-center justify-center font-semibold text-slate-600"><Compass className="h-4 w-4 mr-1.5 text-teal-700" /> 50m Proximity Map Canvas</div>
          </div>
        );
      case 20: // 4-Point Curb Safety Checklist
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {["Safe Pull-Over Bay", "Lighting & Crosswalk", "Non-Residential", "Clear Landmark Name"].map((label, idx) => (
                <label key={label} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={checks[idx]} onChange={() => setChecks((c) => c.map((v, i) => (i === idx ? !v : v)))} />
                  <span>{label}</span>
                </label>
              ))}
            </div>
            <button type="button" disabled={!checks.every(Boolean)} className="rounded-lg bg-teal-700 disabled:bg-slate-300 text-white px-3 py-1.5 font-semibold">{checks.every(Boolean) ? "Approve Stop" : "Complete 4 Checks to Approve"}</button>
          </div>
        );
      case 21: // 3-Col Approve vs Merge Diff
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border bg-amber-50/50 p-2.5"><div className="font-bold text-amber-800">Candidate</div><div>Bashundhara Gate 2</div></div>
            <div className="rounded-xl border bg-slate-50 p-2.5"><div className="font-bold text-slate-700">Existing (44m)</div><div>Bashundhara Main</div></div>
            <div className="rounded-xl border bg-emerald-50/60 p-2.5"><div className="font-bold text-emerald-800 flex items-center gap-1"><GitMerge className="h-3.5 w-3.5" /> Merged</div><div>Bashundhara Main (+7)</div></div>
          </div>
        );
      case 22: // Demand-Cluster Heatmap Overlay
        return (
          <div className="rounded-xl border bg-slate-950 text-white p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><Flame className="h-5 w-5 text-orange-400" /><div><div className="font-bold">Hotspot: Bashundhara Gate Cluster</div><div className="text-slate-400">19 unapproved stop requests this week</div></div></div>
            <button type="button" className="rounded-lg bg-orange-500 px-3 py-1.5 font-semibold">Batch Approve</button>
          </div>
        );
      case 23: // Keyboard Decision Bar & Audit
        return (
          <div className="rounded-xl border p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs bg-slate-50">
            <div className="flex items-center gap-2"><Keyboard className="h-4 w-4 text-slate-600" /><span>Shortcuts: <kbd className="border bg-white px-1.5 rounded">A</kbd> Approve · <kbd className="border bg-white px-1.5 rounded">M</kbd> Merge · <kbd className="border bg-white px-1.5 rounded">D</kbd> Disable</span></div>
            <span className="text-slate-500">Audit: Mod #12 · 2m ago</span>
          </div>
        );
      case 24: // 3-Tab Stop Status Kanban
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border bg-amber-50/60 p-3"><div className="font-bold text-amber-800 mb-1">PENDING (false)</div><div>Bashundhara Gate 2</div></div>
            <div className="rounded-xl border bg-emerald-50/60 p-3"><div className="font-bold text-emerald-800 mb-1">APPROVED LIVE</div><div>Notun Bazar · Kuril</div></div>
            <div className="rounded-xl border bg-slate-100 p-3"><div className="font-bold text-slate-700 mb-1">DISABLED</div><div>Old Banani Gate</div></div>
          </div>
        );
      case 25: // Pro 5-Col Stop Governance Table
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Stop</th><th className="p-2">Code</th><th className="p-2">50m Match</th><th className="p-2">Future Rides</th><th className="p-2 text-right">Status</th></tr></thead>
            <tbody className="divide-y">
              {SAMPLE_STOPS.map((s) => (
                <tr key={s.id}><td className="p-2 font-semibold">{s.nameBn}</td><td className="p-2 font-mono">{s.code}</td><td className="p-2">{s.distM}m</td><td className="p-2">{s.futureRides}</td><td className="p-2 text-right">{s.approved ? "Approved" : "Pending"}</td></tr>
              ))}
            </tbody>
          </table>
        );
      case 26: // Accordion Stop Row Inspector
        return (
          <div className="space-y-1.5 text-xs">
            {SAMPLE_STOPS.slice(0, 3).map((s) => (
              <div key={s.id} className="rounded-xl border p-2.5">
                <button type="button" onClick={() => setExpandedStop(expandedStop === s.id ? null : s.id)} className="w-full flex justify-between font-semibold">
                  <span>{s.nameBn} ({s.code})</span>
                  <span className={s.approved ? "text-emerald-700" : "text-amber-700"}>{s.approved ? "Approved" : "Pending"}</span>
                </button>
                {expandedStop === s.id && <div className="mt-1.5 text-[11px] text-slate-600 bg-slate-50 p-2 rounded">Nearest: {s.distM}m · Future Rides: {s.futureRides} · Votes: {s.votes}</div>}
              </div>
            ))}
          </div>
        );
      case 27: // 4-Tile Bento Governance Hub
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl border p-3"><div>Approved</div><b className="text-emerald-700 text-base">18</b></div>
            <div className="rounded-xl border p-3"><div>Pending</div><b className="text-amber-700 text-base">4</b></div>
            <div className="rounded-xl border p-3"><div>≤50m Conflicts</div><b className="text-rose-700 text-base">1</b></div>
            <div className="rounded-xl border p-3"><div>Protected</div><b className="text-teal-700 text-base">9</b></div>
          </div>
        );
      case 28: // Bilingual Stop Name Live Editor
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <input defaultValue="নতুন বাজার গেট" className="rounded-lg border px-2.5 py-1.5" />
            <input defaultValue="Notun Bazar Gate" className="rounded-lg border px-2.5 py-1.5" />
            <input defaultValue="NOTUN-01" className="rounded-lg border px-2.5 py-1.5 font-mono" />
          </div>
        );
      case 29: // Co-Sign Demand Priority Queue
        return (
          <div className="space-y-1.5 text-xs">
            {[...SAMPLE_STOPS].sort((a, b) => b.votes - a.votes).slice(0, 3).map((s, i) => (
              <div key={s.id} className="rounded-lg border p-2 flex justify-between items-center">
                <span><b>#{i + 1}</b> {s.nameEn}</span>
                <span className="rounded-full bg-teal-50 text-teal-800 px-2 py-0.5 font-bold">+{s.votes} requests</span>
              </div>
            ))}
          </div>
        );
      case 30: // Quick-Approve Focus Card Deck
        return (
          <div className="mx-auto max-w-md rounded-2xl border-2 border-teal-600/30 bg-white p-4 text-xs space-y-3 text-center">
            <div className="font-bold text-sm">Bashundhara Gate 2 (Pending)</div>
            <div className="text-slate-500">44m from nearest stop · 7 commuter co-signs</div>
            <div className="flex justify-center gap-2">
              <button type="button" className="rounded-lg border px-3 py-1.5 font-semibold">Merge</button>
              <button type="button" className="rounded-lg bg-teal-700 text-white px-4 py-1.5 font-semibold">Approve</button>
            </div>
          </div>
        );
      case 31: // Lock-Guarded Disable Switch
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div><div className="font-bold">Notun Bazar Gate (6 Future Rides)</div><div className="text-slate-500">Cannot delete while rides exist; disable for new rides only.</div></div>
            <div className="flex gap-2">
              <button type="button" disabled className="inline-flex items-center gap-1 rounded-lg bg-slate-100 text-slate-400 px-2.5 py-1.5 cursor-not-allowed"><Lock className="h-3 w-3" /> Delete Locked</button>
              <button type="button" onClick={() => setDisabledS1((d) => !d)} className="inline-flex items-center gap-1 rounded-lg bg-amber-600 text-white px-3 py-1.5 font-semibold"><Ban className="h-3 w-3" /> {disabledS1 ? "Disabled for New" : "Disable New Rides"}</button>
            </div>
          </div>
        );
      case 32: // Dual-State Sunsetting Badge
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Old Banani Gate</div><div className="text-slate-600">Hidden from new searches, active for booked commuters</div></div>
            <span className="rounded-full bg-amber-100 border border-amber-300 text-amber-900 px-3 py-1 font-bold">Disabled · Serving 6 Rides</span>
          </div>
        );
      case 33: // Auto-Archive Final-Ride Timer
        return (
          <div className="rounded-xl border p-4 flex items-center gap-3 text-xs">
            <Clock className="h-5 w-5 text-teal-700 shrink-0" />
            <div><div className="font-bold">Scheduled Auto-Archive</div><div className="text-slate-600">Retires automatically after final booked ride completes on <b>Fri 6:30 PM</b>.</div></div>
          </div>
        );
      case 34: // Ride-Dependency Impact Graph
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="font-bold">Before Disabling NOTUN-01:</div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded bg-slate-50 border p-2"><b>4</b><div className="text-slate-500">Host Templates</div></div>
              <div className="rounded bg-slate-50 border p-2"><b>6</b><div className="text-slate-500">Future Rides</div></div>
              <div className="rounded bg-emerald-50 border border-emerald-200 p-2"><b className="text-emerald-800">Safe</b><div className="text-emerald-700">Existing Bookings</div></div>
            </div>
          </div>
        );
      case 35: // Soft-Disable Rule Comparison
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3"><div className="font-bold text-rose-800">New Rides</div><div>Blocked from selecting this stop</div></div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3"><div className="font-bold text-emerald-800">Existing Rides</div><div>Preserved until completion</div></div>
          </div>
        );
      case 36: // Rider Sunsetting Migration Chip
        return (
          <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5 flex items-center justify-between text-xs">
            <span><b>Notice:</b> This stop is retiring soon for new rides.</span>
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">Switch to Active Stop (45m)</button>
          </div>
        );
      case 37: // 4-Stage Stop Lifecycle Stepper
        return (
          <div className="grid grid-cols-4 gap-2 text-xs text-center">
            {["1. Proposed (false)", "2. Approved Live", "3. Sunsetting", "4. Archived"].map((st, idx) => (
              <div key={st} className={`rounded-lg border p-2 font-semibold ${idx === 1 ? "bg-teal-700 text-white" : "bg-slate-50"}`}>{st}</div>
            ))}
          </div>
        );
      case 38: // Protected-Stop Shield Registry
        return (
          <div className="space-y-1.5 text-xs">
            {SAMPLE_STOPS.filter((s) => s.futureRides > 0).map((s) => (
              <div key={s.id} className="rounded-lg border p-2.5 flex justify-between items-center bg-slate-50">
                <span className="font-semibold">{s.nameBn} ({s.futureRides} future rides)</span>
                <span className="inline-flex items-center gap-1 text-teal-800 font-bold"><Lock className="h-3 w-3" /> Delete Protected</span>
              </div>
            ))}
          </div>
        );
      case 39: // Dashed-Amber Pending Ghost Pin
        return (
          <div className="rounded-xl border-2 border-dashed border-amber-400 bg-amber-50/50 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold text-amber-900">Bashundhara Gate 2 (approved=false)</div><div className="text-amber-800/80">Visible only to you &amp; moderators; hidden from public routes.</div></div>
            <span className="rounded-full bg-amber-200 text-amber-950 px-2.5 py-0.5 font-bold">Ghost Pin</span>
          </div>
        );
      case 40: // My Suggested Stops Tracker
        return (
          <div className="space-y-1.5 text-xs">
            <div className="rounded-lg border p-2 flex justify-between"><span>Bashundhara Gate 2</span><span className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 font-semibold">Pending Review</span></div>
            <div className="rounded-lg border p-2 flex justify-between"><span>Notun Bazar Gate</span><span className="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 font-semibold">Approved Live</span></div>
          </div>
        );
      case 41: // Non-Blocking Booking Bridge
        return (
          <div className="rounded-xl border bg-white p-4 text-xs space-y-2">
            <div className="font-bold text-teal-800">Proposal Saved for Moderator Review!</div>
            <div className="text-slate-600">Need a ride today? Use the nearest approved stop <b>Notun Bazar Gate (42m away)</b> right now.</div>
          </div>
        );
      case 42: // Moderator Queue ETA Badge
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Stop Proposal Queue</div><div className="text-slate-500">Avg. moderator approval time: ~2 hours</div></div>
            <span className="rounded-full bg-teal-700 text-white px-3 py-1 font-bold">#2 in Queue</span>
          </div>
        );
      case 43: // 3-Step Suggest-a-Stop Wizard
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl border bg-teal-50 p-2.5"><div className="font-bold">Step 1</div><div>Pick Public Corner</div></div>
            <div className="rounded-xl border bg-teal-50 p-2.5"><div className="font-bold">Step 2</div><div>50m Duplicate Check</div></div>
            <div className="rounded-xl border bg-amber-50 p-2.5"><div className="font-bold">Step 3</div><div>Submit (approved=false)</div></div>
          </div>
        );
      case 44: // Merge-Redirect Notice Card
        return (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 flex items-center gap-3 text-xs">
            <GitMerge className="h-5 w-5 text-indigo-700 shrink-0" />
            <div><b>Merged Into Existing Stop:</b> Your suggestion within 50m was merged into <b>Notun Bazar Gate (NOTUN-01)</b> so you can book immediately.</div>
          </div>
        );
      case 45: // Recharts Stop Usage & Pending
        return (
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={STOP_CHART} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="stop" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="rides" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 46: // Mobile Thumb-Dock Stop Admin
        return (
          <div className="mx-auto max-w-xs rounded-2xl border-2 border-slate-300 bg-slate-50 p-3 text-xs space-y-2.5">
            <div className="font-bold text-center">Bashundhara Gate 2 · 44m</div>
            <div className="flex justify-between rounded-xl bg-slate-900 text-white p-2">
              <button type="button" className="rounded bg-slate-700 px-2.5 py-1">50m Check</button>
              <button type="button" className="rounded bg-teal-600 px-3 py-1 font-bold">Approve</button>
            </div>
          </div>
        );
      case 47: // Searchable Stop Pill Matrix
        return (
          <div className="space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[160px]"><Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" /><input value={searchStop} onChange={(e) => setSearchStop(e.target.value)} placeholder="Search stops..." className="w-full rounded-lg border pl-8 pr-2 py-1" /></div>
              {(["ALL", "APPROVED", "PENDING"] as const).map((f) => (
                <button key={f} type="button" onClick={() => setStatusFilter(f)} className={`rounded-full px-2.5 py-1 font-semibold ${statusFilter === f ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-700"}`}><Filter className="h-3 w-3 inline mr-1" />{f}</button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_STOPS.filter((s) => (statusFilter === "ALL" || (statusFilter === "APPROVED" ? s.approved : !s.approved)) && s.nameEn.toLowerCase().includes(searchStop.toLowerCase())).map((s) => (
                <span key={s.id} className="rounded-lg border px-2.5 py-1 font-medium">{s.nameBn}</span>
              ))}
            </div>
          </div>
        );
      case 48: // WCAG AAA High-Contrast Ledger
        return (
          <div className="border-2 border-black bg-white p-3 text-xs font-bold space-y-1.5">
            <div className="border-b-2 border-black pb-1 flex justify-between"><span>STOP REGISTRY (AAA)</span><span>STATUS</span></div>
            {SAMPLE_STOPS.slice(0, 2).map((s) => (
              <div key={s.id} className="flex justify-between"><span>{s.nameEn}</span><span>{s.approved ? "APPROVED" : "PENDING"}</span></div>
            ))}
          </div>
        );
      case 49: // Glassmorphic Floating Stop Card
        return (
          <div className="rounded-2xl bg-gradient-to-br from-teal-500/15 via-emerald-500/10 to-slate-100 backdrop-blur-md border border-white/70 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5"><MapPinned className="h-5 w-5 text-teal-700" /><div><div className="font-bold">Glass Stop Governance</div><div className="text-slate-600">18 Approved · 4 Pending · 0 Home Addresses</div></div></div>
            <span className="rounded-full bg-white px-3 py-1 font-bold text-teal-800 shadow-sm">50m Guard On</span>
          </div>
        );
      case 50: // Full A-09 Stop Governance Studio
      default:
        return (
          <div className="rounded-xl border border-teal-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-900">Full A-09 Stop Governance Studio</span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-semibold">50m Dedupe · Privacy Shield · Future-Ride Lock</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SAMPLE_STOPS.slice(0, 2).map((s) => (
                <div key={s.id} className="rounded-lg bg-white border p-2.5 flex items-center justify-between">
                  <div><div className="font-bold">{s.nameBn}</div><div className="text-[11px] text-slate-500">{s.code} · {s.futureRides} future rides</div></div>
                  <button type="button" className="inline-flex items-center gap-1 rounded bg-teal-700 text-white px-2.5 py-1 font-semibold"><Check className="h-3 w-3" /> {s.approved ? "Active" : "Approve"}</button>
                </div>
              ))}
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
