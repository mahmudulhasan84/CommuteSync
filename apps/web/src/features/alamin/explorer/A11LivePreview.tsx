"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  EyeOff,
  Filter,
  Info,
  Lock,
  LogOut,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Unlock,
  Users,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A11VarietyConfig } from "./a11-catalog";

const POOL_SAVINGS_CHART = [
  { mode: "Solo CNG", cost: 200 },
  { mode: "2-Rider Pool", cost: 100 },
  { mode: "3-Rider Pool", cost: 66 },
];

export const A11LivePreview = React.memo(function A11LivePreview({
  variety,
  onSelect,
}: {
  variety: A11VarietyConfig;
  onSelect?: (v: A11VarietyConfig) => void;
}) {
  const [womenOnly, setWomenOnly] = useState(true);
  const [seatsTarget, setSeatsTarget] = useState<2 | 3>(3);
  const [fareTaka, setFareTaka] = useState(200);
  const [payer, setPayer] = useState("Rashedul I.");
  const [settled, setSettled] = useState<Record<string, boolean>>({ "Nadia R.": true, "Fahim H.": false });
  const [expandedPool, setExpandedPool] = useState<string | null>("p1");
  const [poolFilter, setPoolFilter] = useState<"ALL" | "PROPOSED" | "CONFIRMED">("ALL");
  const [poolSearch, setPoolSearch] = useState("");

  const perRider = Math.floor(fareTaka / seatsTarget);
  const remainder = fareTaka - perRider * seatsTarget;

  const renderUnique = () => {
    switch (variety.id) {
      case 1: // Zero-Results Smart Pool Pivot
        return (
          <div className="rounded-xl border bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div><div className="font-bold text-slate-900">No Carpools at 08:45 AM — Start a CNG Demand Pool?</div><div className="text-slate-600">1 other commuter looking along Kuril → Malibag (±15 min)</div></div>
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3.5 py-2 font-semibold">Join CNG Pool (±15m)</button>
          </div>
        );
      case 2: // ±15-Min Time-Window Scrub Pill
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>08:30 AM</span><span className="text-teal-800">Target: 08:45 AM</span><span>09:00 AM</span></div>
            <div className="h-2.5 rounded-full bg-slate-100 relative overflow-hidden"><div className="mx-auto w-2/3 h-full bg-teal-600/30 rounded-full" /></div>
            <div className="text-[11px] text-slate-500 text-center">Commuters within ≤15 min automatically share one pool</div>
          </div>
        );
      case 3: // Women-Only & Block-Safe Strip
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <label className="inline-flex items-center gap-2 font-bold cursor-pointer"><input type="checkbox" checked={womenOnly} onChange={() => setWomenOnly((w) => !w)} /> Women-Only CNG Pool</label>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium"><ShieldCheck className="h-4 w-4" /> Block list silently separated (never leaked)</span>
          </div>
        );
      case 4: // 2-vs-3 Seat Per-Rider Estimator
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex gap-2">
              {([2, 3] as const).map((n) => (
                <button key={n} type="button" onClick={() => setSeatsTarget(n)} className={`rounded-lg px-3 py-1.5 font-semibold border ${seatsTarget === n ? "bg-teal-700 text-white" : "bg-white"}`}>{n} Riders</button>
              ))}
            </div>
            <div className="font-bold text-teal-800">Est. CNG Share: ~৳{Math.floor(200 / seatsTarget)} / person</div>
          </div>
        );
      case 5: // Corridor & Date Auto-Matcher
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-xl border bg-slate-50 p-2.5"><div className="text-slate-500">Same Stops</div><b>Kuril → Malibag</b></div>
            <div className="rounded-xl border bg-slate-50 p-2.5"><div className="text-slate-500">Same Date</div><b>31 Dec 2026</b></div>
            <div className="rounded-xl border bg-teal-50 p-2.5"><div className="text-teal-700">Time Diff</div><b>≤ 15 min</b></div>
          </div>
        );
      case 6: // Single-Active-Pool Guard
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50/50 p-3.5 flex items-center gap-3 text-xs">
            <AlertCircle className="h-5 w-5 text-amber-700 shrink-0" />
            <div><b>One Active Pool Rule:</b> You already have a pool at 08:45 AM; leave it before joining another overlapping time slot.</div>
          </div>
        );
      case 7: // 2-Member Auto-PROPOSED Trigger
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Pool Reached 2 Members → Auto-PROPOSED!</div><div className="text-slate-500">1 more seat open (max 3 riders)</div></div>
            <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1 font-bold">PROPOSED (2/3)</span>
          </div>
        );
      case 8: // CNG Interest Pulse Badge
        return (
          <div className="inline-flex items-center gap-2.5 rounded-full border border-teal-300 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-900">
            <span className="h-2.5 w-2.5 rounded-full bg-teal-600 animate-ping" />
            <span>1 other verified commuter interested in CNG Share (±15m)</span>
          </div>
        );
      case 9: // Shared Route Intersection Venn
        return (
          <div className="rounded-xl border p-4 text-xs space-y-1.5">
            <div className="font-bold text-teal-800">Common Overlap Window: 08:40 – 08:50 AM</div>
            <div className="text-slate-600">Rider A (08:35) ∩ Rider B (08:45) ∩ You (08:50) · Kuril → Malibag</div>
          </div>
        );
      case 10: // Minimalist 1-Tap Pool Opt-In
        return (
          <div className="rounded-xl border px-4 py-2.5 flex items-center justify-between text-xs">
            <span>No carpool at 08:45 AM? Share a CNG (2–3 riders)</span>
            <button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1 font-semibold">Interested in Pool</button>
          </div>
        );
      case 11: // Progressive Seat-Dot Rail
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-teal-700" /><span className="h-3 w-3 rounded-full bg-teal-700" /><span className="h-3 w-3 rounded-full border-2 border-dashed border-slate-400" /><span className="ml-2 font-bold">2 / 3 Seats Filled (PROPOSED)</span></div>
            <span className="text-slate-500">You + Verified Commuter #2</span>
          </div>
        );
      case 12: // Blurred-Glass Privacy-Locked Cards
        return (
          <div className="rounded-xl border bg-slate-50 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold text-amber-800"><span className="inline-flex items-center gap-1"><Lock className="h-3.5 w-3.5" /> Identities Locked Until All Accept</span><span>PROPOSED</span></div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white border p-2.5"><div className="blur-[3px] select-none font-bold">Nadia Rahman · 01711-000000</div><div className="text-[10px] text-emerald-700 mt-1">Verified Org ✓</div></div>
              <div className="rounded-lg bg-white border p-2.5"><div className="blur-[3px] select-none font-bold">Sadia Islam · 01812-000000</div><div className="text-[10px] text-emerald-700 mt-1">Accepted ✓</div></div>
            </div>
          </div>
        );
      case 13: // Auto-PROPOSED Countdown Ring
        return (
          <div className="rounded-xl border p-4 flex items-center gap-4 text-xs">
            <div className="h-12 w-12 rounded-full border-4 border-amber-500 flex items-center justify-center font-bold text-amber-800 shrink-0">09m</div>
            <div><div className="font-bold">PROPOSED Pool — Waiting Confirmation</div><div className="text-slate-500">Auto-cancels if time passes without all members accepting.</div></div>
          </div>
        );
      case 14: // Masked Phone Placeholder Rows
        return (
          <div className="divide-y rounded-xl border px-3.5 text-xs">
            <div className="py-2 flex justify-between"><span>Member #1 (You)</span><span className="font-mono text-slate-600">017**-****** (Private)</span></div>
            <div className="py-2 flex justify-between"><span>Member #2 (Verified)</span><span className="font-mono text-slate-400 inline-flex items-center gap-1"><EyeOff className="h-3 w-3" /> Hidden until CONFIRMED</span></div>
          </div>
        );
      case 15: // Under-2-Members OPEN Revert
        return (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">1 Member Left → Reverted to OPEN (1/3)</div><div className="text-slate-500">Pool stays open looking for a 2nd commuter.</div></div>
            <span className="rounded-full bg-slate-200 px-3 py-1 font-bold">OPEN</span>
          </div>
        );
      case 16: // Time-Expired CANCELLED Notice
        return (
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 flex items-center justify-between text-xs">
            <span><b>08:45 AM Pool Expired</b> — Not all members confirmed in time.</span>
            <span className="rounded-full bg-rose-100 text-rose-800 px-2.5 py-0.5 font-bold">CANCELLED</span>
          </div>
        );
      case 17: // Bento 4-Tile Pool Status Hub
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl border p-3"><div>Status</div><b className="text-amber-700">PROPOSED</b></div>
            <div className="rounded-xl border p-3"><div>Members</div><b>2 / 3</b></div>
            <div className="rounded-xl border p-3"><div>Window</div><b>±15 min</b></div>
            <div className="rounded-xl border p-3"><div>Phones</div><b className="text-rose-700">Locked</b></div>
          </div>
        );
      case 18: // Dark Telemetry Pool HUD
        return (
          <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 flex items-center justify-between text-xs font-mono">
            <div><div className="font-bold text-amber-400">POOL_STATE: PROPOSED (2/3)</div><div className="text-slate-400">PII_REVEAL=FALSE · OFF_LEDGER=TRUE</div></div>
            <span className="rounded bg-slate-800 px-2.5 py-1">Privacy Safe</span>
          </div>
        );
      case 19: // Vertical Pool Lifecycle Rail
        return (
          <div className="relative pl-5 space-y-2 text-xs before:absolute before:left-2 before:top-1 before:bottom-1 before:w-0.5 before:bg-slate-200">
            <div className="relative"><span className="absolute -left-4 h-2.5 w-2.5 rounded-full bg-teal-600" /><b>OPEN:</b> 1 commuter waiting</div>
            <div className="relative"><span className="absolute -left-4 h-2.5 w-2.5 rounded-full bg-amber-500" /><b>PROPOSED:</b> 2–3 matched (phones hidden)</div>
            <div className="relative"><span className="absolute -left-4 h-2.5 w-2.5 rounded-full bg-emerald-600" /><b>CONFIRMED:</b> All accepted (phones revealed)</div>
          </div>
        );
      case 20: // Pre-Confirm Trust Metadata Card
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Co-Rider #2 · BRAC Bank Verified</div><div className="text-slate-500">Reliability: 95% · Identity hidden until CONFIRMED</div></div>
            <span className="rounded-full bg-emerald-50 text-emerald-800 px-2.5 py-1 font-semibold">Trusted</span>
          </div>
        );
      case 21: // Mutual Consent Quorum Checklist
        return (
          <div className="rounded-xl border p-4 space-y-2 text-xs">
            <div className="font-bold flex justify-between"><span>Mutual Confirmation (All Must Accept)</span><span className="text-amber-700">2 / 3 Accepted</span></div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 font-semibold text-emerald-800">You ✓</div>
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 font-semibold text-emerald-800">Rider #2 ✓</div>
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-2 font-semibold text-amber-800">Rider #3 ⏳</div>
            </div>
          </div>
        );
      case 22: // Two-Step Reveal Consent Notice
        return (
          <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span>By accepting, your <b>name &amp; phone</b> will be shared only after all pool members accept.</span>
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3.5 py-1.5 font-semibold"><Check className="h-3 w-3 inline mr-1" /> Accept Pool</button>
          </div>
        );
      case 23: // Quiet-Decline & Re-Pool Toast
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span>Need to leave without notifying anyone why?</span>
            <button type="button" className="inline-flex items-center gap-1 rounded-lg border px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"><LogOut className="h-3.5 w-3.5" /> Quietly Leave Pool</button>
          </div>
        );
      case 24: // Curtain-Lift Identity Reveal
        return (
          <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50/50 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between font-bold text-emerald-900"><span className="inline-flex items-center gap-1.5"><Unlock className="h-4 w-4" /> CONFIRMED — Group Contacts Unlocked!</span><span>3 / 3</span></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg bg-white border p-2.5 flex justify-between items-center"><div><b>Rashedul Islam</b><div className="text-slate-500">01711-234567</div></div><Phone className="h-4 w-4 text-emerald-700" /></div>
              <div className="rounded-lg bg-white border p-2.5 flex justify-between items-center"><div><b>Nadia Rahman</b><div className="text-slate-500">01819-876543</div></div><Phone className="h-4 w-4 text-emerald-700" /></div>
            </div>
          </div>
        );
      case 25: // Confirmed Group Handoff Dock
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-2 text-xs bg-white">
            <div><div className="font-bold">Confirmed CNG Group · 08:45 AM Kuril Gate</div><div className="text-slate-500">3 confirmed riders · Tap after trip to split fare</div></div>
            <button type="button" className="rounded-lg bg-slate-900 text-white px-3.5 py-1.5 font-semibold">End Ride &amp; Split CNG</button>
          </div>
        );
      case 26: // One-Tap Call & Copy Phone Strip
        return (
          <div className="rounded-xl border p-3 flex items-center justify-between text-xs">
            <div><b>Rashedul Islam</b> · <span className="font-mono">01711-234567</span></div>
            <div className="flex gap-1.5"><button type="button" className="rounded border px-2 py-1 inline-flex items-center gap-1"><Copy className="h-3 w-3" /> Copy</button><button type="button" className="rounded bg-teal-700 text-white px-2.5 py-1 inline-flex items-center gap-1"><Phone className="h-3 w-3" /> Call</button></div>
          </div>
        );
      case 27: // Who's Hailing the CNG Badge
        return (
          <div className="rounded-xl border bg-teal-50/40 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">CNG Pickup Coordinator: Rashedul Islam</div><div className="text-slate-600">CONFIRMED group meeting at Kuril Flyover Bay</div></div>
            <span className="rounded-full bg-teal-700 text-white px-3 py-1 font-bold">Ready</span>
          </div>
        );
      case 28: // Dual-Theme Lock vs Reveal Split
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden border text-xs">
            <div className="bg-slate-900 text-white p-3.5"><div className="font-bold text-amber-400">Before CONFIRMED</div><div className="text-slate-400">Names &amp; phones strictly hidden</div></div>
            <div className="bg-emerald-50 p-3.5"><div className="font-bold text-emerald-900">After CONFIRMED</div><div className="text-emerald-800">All 3 names &amp; phones revealed</div></div>
          </div>
        );
      case 29: // Accordion Member Quorum List
        return (
          <div className="rounded-xl border p-3 text-xs">
            <button type="button" onClick={() => setExpandedPool(expandedPool === "p1" ? null : "p1")} className="w-full flex justify-between font-bold">
              <span>Pool #CNG-0845 (CONFIRMED · 3/3)</span><span className="text-emerald-700">Contacts Visible</span>
            </button>
            {expandedPool === "p1" && <div className="mt-2 pt-2 border-t text-slate-600">1. You · 2. Rashedul (01711-234567) · 3. Nadia (01819-876543)</div>}
          </div>
        );
      case 30: // Mobile Thumb-Dock Accept Bar
        return (
          <div className="mx-auto max-w-xs rounded-2xl border-2 border-slate-300 bg-slate-50 p-3 text-xs space-y-2">
            <div className="text-center font-bold">PROPOSED · 2/3 Riders</div>
            <div className="flex gap-2"><button type="button" className="flex-1 rounded-xl border bg-white py-2 font-semibold">Leave</button><button type="button" className="flex-1 rounded-xl bg-teal-700 text-white py-2 font-bold">Accept</button></div>
          </div>
        );
      case 31: // Metered CNG Fare Numpad Sheet
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div><div className="font-bold">Enter Actual CNG Fare (৳)</div><div className="text-slate-500">1 member enters fare after trip</div></div>
            <div className="flex items-center gap-2"><input type="number" value={fareTaka} onChange={(e) => setFareTaka(Math.max(0, Number(e.target.value)))} className="w-24 rounded-lg border px-2.5 py-1.5 font-bold" /><span className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">৳{perRider} each</span></div>
          </div>
        );
      case 32: // Equal Split + Remainder-to-Payer
        return (
          <div className="rounded-xl border p-4 space-y-2 text-xs">
            <div className="flex justify-between font-bold"><span>CNG Total: ৳{fareTaka} ÷ {seatsTarget} Riders</span><span className="text-teal-800">Remainder → Payer</span></div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-teal-50 border border-teal-200 p-2"><b>Payer</b><div>৳{perRider + remainder} (+৳{remainder})</div></div>
              <div className="rounded-lg bg-slate-50 border p-2"><b>Rider 2</b><div>৳{perRider}</div></div>
              <div className="rounded-lg bg-slate-50 border p-2"><b>Rider 3</b><div>৳{perRider}</div></div>
            </div>
          </div>
        );
      case 33: // Proportional 3-Segment Fare Bar
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="font-bold">৳{fareTaka} Visual Share Split (৳{perRider + remainder} / ৳{perRider} / ৳{perRider})</div>
            <div className="h-3.5 w-full rounded-full overflow-hidden flex">
              <div className="flex-1 bg-teal-700" title="Payer (+remainder)" />
              <div className="flex-1 bg-sky-600" />
              <div className="flex-1 bg-amber-500" />
            </div>
          </div>
        );
      case 34: // Peer Cash/bKash Settled Toggles
        return (
          <div className="space-y-1.5 text-xs">
            {Object.entries(settled).map(([name, isPaid]) => (
              <div key={name} className="rounded-lg border px-3 py-2 flex items-center justify-between">
                <span><b>{name}</b> owes ৳{perRider}</span>
                <button type="button" onClick={() => setSettled((s) => ({ ...s, [name]: !s[name] }))} className={`rounded-full px-2.5 py-0.5 font-semibold ${isPaid ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>{isPaid ? "Settled (Cash/bKash)" : "Pending"}</button>
              </div>
            ))}
          </div>
        );
      case 35: // Entered-By Audit & Edit Guard
        return (
          <div className="rounded-xl border bg-slate-50 px-4 py-3 flex items-center justify-between text-xs">
            <span>Fare <b>৳{fareTaka}</b> entered by <b>{payer}</b></span>
            <button type="button" className="text-teal-700 font-semibold hover:underline">Edit Typo</button>
          </div>
        );
      case 36: // Interactive CNG Fare Calculator
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>CNG Fare: ৳{fareTaka}</span><span>Each: ৳{perRider} · Payer: ৳{perRider + remainder}</span></div>
            <input type="range" min={60} max={500} step={10} value={fareTaka} onChange={(e) => setFareTaka(Number(e.target.value))} className="w-full accent-teal-700" />
          </div>
        );
      case 37: // Poisha-Exact Remainder Receipt
        return (
          <div className="rounded-xl border border-dashed bg-slate-50 p-4 font-mono text-xs space-y-1">
            <div className="flex justify-between font-bold"><span>CNG POOL RECEIPT (OFF-LEDGER)</span><span>৳{fareTaka}</span></div>
            <div className="flex justify-between"><span>Co-rider share (x2)</span><span>৳{perRider}</span></div>
            <div className="flex justify-between text-teal-800 font-bold"><span>Payer share (+{remainder * 100}p rem.)</span><span>৳{perRider + remainder}</span></div>
          </div>
        );
      case 38: // 2-Col Payer vs Co-Rider Split
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="text-slate-500">Each Co-Rider Pays</div><div className="text-lg font-bold">৳{perRider}</div></div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3"><div className="text-teal-800">Payer Bears (+Rem.)</div><div className="text-lg font-bold text-teal-900">৳{perRider + remainder}</div></div>
          </div>
        );
      case 39: // Payer Selector + Fare Submit
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold">Paid by:</span>
            <select value={payer} onChange={(e) => setPayer(e.target.value)} className="rounded-lg border px-2.5 py-1">
              <option>Rashedul I.</option><option>Nadia R.</option><option>You</option>
            </select>
            <span className="ml-auto font-bold text-teal-800">Split: ৳{perRider} each</span>
          </div>
        );
      case 40: // Duplicate-Fare-Entry Lock
        return (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex items-center gap-2.5 text-xs">
            <Lock className="h-4 w-4 text-emerald-700 shrink-0" />
            <span><b>Single Fare Locked:</b> ৳{fareTaka} already submitted by {payer} — duplicate entry prevented.</span>
          </div>
        );
      case 41: // Off-Ledger Explicit Guardrail
        return (
          <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5 flex items-center gap-3 text-xs">
            <Info className="h-5 w-5 text-slate-700 shrink-0" />
            <div><b>মাসিক লেজারে যুক্ত হবে না (Off-Ledger):</b> সিএনজি ভাড়া ভাগাভাগি শুধু নিজেদের মধ্যে নগদ/বিকাশে মিটিয়ে নিতে হবে; এটি CommuteSync-এর মাসিক বিলে যাবে না।</div>
          </div>
        );
      case 42: // Monthly Ledger vs CNG Comparison
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="font-bold">Host Carpool Rides</div><div className="text-slate-500">Tracked in Monthly Ledger</div></div>
            <div className="rounded-xl border bg-amber-50/40 p-3"><div className="font-bold text-amber-900">CNG Demand Pool</div><div className="text-amber-800">Direct Cash · Excluded from Ledger</div></div>
          </div>
        );
      case 43: // Recharts Pool & Split Breakdown
        return (
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={POOL_SAVINGS_CHART} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="mode" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="cost" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 44: // Searchable Pool & Filter Matrix
        return (
          <div className="space-y-2 text-xs">
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1 min-w-[160px]"><Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" /><input value={poolSearch} onChange={(e) => setPoolSearch(e.target.value)} placeholder="Search pools..." className="w-full rounded-lg border pl-8 pr-2 py-1" /></div>
              {(["ALL", "PROPOSED", "CONFIRMED"] as const).map((f) => (
                <button key={f} type="button" onClick={() => setPoolFilter(f)} className={`rounded-full px-2.5 py-1 font-semibold ${poolFilter === f ? "bg-teal-700 text-white" : "bg-slate-100"}`}><Filter className="h-3 w-3 inline mr-1" />{f}</button>
              ))}
            </div>
            <div className="rounded-lg border p-2.5 text-slate-600">Filter: <b>{poolFilter}</b> {poolSearch ? `· "${poolSearch}"` : "· Kuril → Malibag"}</div>
          </div>
        );
      case 45: // Kanban Pool State Board
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border bg-slate-50 p-2.5"><div className="font-bold mb-1">OPEN (1/3)</div><div>09:00 AM</div></div>
            <div className="rounded-xl border bg-amber-50/50 p-2.5"><div className="font-bold text-amber-800 mb-1">PROPOSED (Locked)</div><div>08:45 AM (2/3)</div></div>
            <div className="rounded-xl border bg-emerald-50/50 p-2.5"><div className="font-bold text-emerald-800 mb-1">CONFIRMED (Open)</div><div>08:15 AM (3/3)</div></div>
          </div>
        );
      case 46: // Pro 5-Col Demand Pool Table
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Time</th><th className="p-2">Members</th><th className="p-2">Privacy</th><th className="p-2 text-right">State</th></tr></thead>
            <tbody className="divide-y">
              <tr><td className="p-2">08:45 AM</td><td className="p-2">2/3</td><td className="p-2">Hidden</td><td className="p-2 text-right font-bold text-amber-700">PROPOSED</td></tr>
              <tr><td className="p-2">08:15 AM</td><td className="p-2">3/3</td><td className="p-2">Revealed</td><td className="p-2 text-right font-bold text-emerald-700">CONFIRMED</td></tr>
            </tbody>
          </table>
        );
      case 47: // WCAG AAA High-Contrast Pool Card
        return (
          <div className="border-2 border-black bg-white p-3 text-xs font-bold space-y-1">
            <div className="border-b-2 border-black pb-1 flex justify-between"><span>CNG DEMAND POOL (AAA)</span><span>OFF-LEDGER</span></div>
            <div className="flex justify-between"><span>08:45 AM · 3 Riders</span><span>৳{perRider} each (Payer ৳{perRider + remainder})</span></div>
          </div>
        );
      case 48: // Glassmorphic Floating Pool Studio
        return (
          <div className="rounded-2xl bg-gradient-to-br from-teal-500/15 via-emerald-500/10 to-slate-100 backdrop-blur-md border border-white/70 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5"><Users className="h-5 w-5 text-teal-700" /><div><div className="font-bold">Glass CNG Pool Card</div><div className="text-slate-600">Phones hidden until CONFIRMED · Off-ledger split</div></div></div>
            <span className="rounded-full bg-white px-3 py-1 font-bold text-teal-800 shadow-sm">2/3</span>
          </div>
        );
      case 49: // 4-Stage Pool State Stepper
        return (
          <div className="grid grid-cols-4 gap-2 text-xs text-center">
            {["1. OPEN", "2. PROPOSED", "3. CONFIRMED", "4. CNG SPLIT"].map((s, i) => (
              <div key={s} className={`rounded-lg border p-2 font-semibold ${i === 1 ? "bg-teal-700 text-white" : "bg-slate-50"}`}>{s}</div>
            ))}
          </div>
        );
      case 50: // Full A-11 Demand Pool Studio
      default:
        return (
          <div className="rounded-xl border border-teal-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-900 inline-flex items-center gap-1.5"><Clock className="h-4 w-4 text-teal-700" /> Full A-11 Demand Pool &amp; CNG Studio</span>
              <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 font-semibold">±15m · Privacy-Locked · Off-Ledger</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg bg-white border p-2.5">PROPOSED (2/3) — Names hidden until all accept</div>
              <div className="rounded-lg bg-white border p-2.5">CNG ৳{fareTaka} ÷ 3 = ৳{perRider} (+৳{remainder} payer)</div>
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
