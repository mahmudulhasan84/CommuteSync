"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bell,
  Bus,
  CheckCircle2,
  Clock,
  Filter,
  Footprints,
  Info,
  Lock,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Ticket,
  Timer,
  TrainFront,
  Zap,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A10VarietyConfig } from "./a10-catalog";

const ALT_RIDES = [
  { id: "r1", host: "Tanvir A.", rating: "4.9 ★ (64)", time: "08:20 AM", delta: "+5 min", walk: "140m", fare: "৳120" },
  { id: "r2", host: "Nadia R.", rating: "4.8 ★ (41)", time: "08:30 AM", delta: "+15 min", walk: "260m", fare: "৳130" },
];

const OUTCOME_CHART = [
  { name: "Notified", count: 18 },
  { name: "Booked <15m", count: 14 },
  { name: "Passed Next", count: 4 },
  { name: "Bus/Metro", count: 7 },
];

export const A10LivePreview = React.memo(function A10LivePreview({
  variety,
  onSelect,
}: {
  variety: A10VarietyConfig;
  onSelect?: (v: A10VarietyConfig) => void;
}) {
  const [joined, setJoined] = useState(false);
  const [autoCancel, setAutoCancel] = useState(true);
  const [leftToast, setLeftToast] = useState(false);
  const [relaxedTime, setRelaxedTime] = useState(true);
  const [transitFilter, setTransitFilter] = useState<"Walk Less" | "Main Roads" | "Fewest Transfers">("Walk Less");
  const [expandedAlt, setExpandedAlt] = useState<string | null>("r1");
  const [modeQuery, setModeQuery] = useState("");
  const [modeTab, setModeTab] = useState<"ALL" | "CARPOOL" | "TRANSIT">("ALL");

  const renderUnique = () => {
    switch (variety.id) {
      case 1: // Inline Full-Ride Recovery Split
        return (
          <div className="rounded-xl border p-4 space-y-2.5 text-xs bg-slate-50/70">
            <div className="flex items-center justify-between font-bold"><span>08:15 AM Kuril → Malibag · 0/3 Seats Left</span><span className="text-amber-700">2 waiting</span></div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setJoined((j) => !j)} className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">{joined ? "Joined (#3)" : "Join Waitlist & Auto-Notify"}</button>
              <button type="button" className="rounded-lg border bg-white px-3 py-1.5 font-medium">View 08:30 AM (+15m)</button>
            </div>
          </div>
        );
      case 2: // Perforated Waitlist Ticket Stub
        return (
          <div className="rounded-xl border-2 border-dashed border-teal-600/50 bg-teal-50/30 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3"><Ticket className="h-6 w-6 text-teal-700" /><div><div className="font-bold text-slate-900">WAITLIST PASS #WL-04 · 2 ahead</div><div className="text-[11px] text-slate-600">Seats are NOT held — 15m window on notify</div></div></div>
            <span className="rounded bg-amber-100 text-amber-900 px-2.5 py-1 font-bold">STANDBY</span>
          </div>
        );
      case 3: // 15-Min Rule Policy Opt-In Card
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-amber-950"><Info className="h-4 w-4 text-amber-700" /> সিট ধরে রাখা হয় না (Seats Are Not Held)</div>
            <p className="text-amber-900/80">সিট খালি হলে নোটিশ পাওয়ার <b>১৫ মিনিটের মধ্যে</b> বুক না করলে সুযোগটি স্বয়ংক্রিয়ভাবে পরের জনের কাছে চলে যাবে।</p>
          </div>
        );
      case 4: // Single-Ride Notify Sheet
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div><div className="font-bold">Notify only for 08:15 AM Kuril → Malibag</div><div className="text-slate-500">Zero spam — alerts stop once ride departs</div></div>
            <div className="flex gap-1.5">{["Push ✓", "SMS ✓", "In-App ✓"].map((ch) => <span key={ch} className="rounded-full bg-teal-50 border border-teal-200 text-teal-800 px-2.5 py-1 font-semibold">{ch}</span>)}</div>
          </div>
        );
      case 5: // Full-Segment Eligibility Meter
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Required Path: Seg 0 (Kuril) → Seg 5 (Notun Bazar)</span><span className="text-emerald-700">Full Path Checked</span></div>
            <div className="grid grid-cols-5 gap-1">{["S0-1", "S1-2", "S2-3", "S3-4", "S4-5"].map((s) => <div key={s} className="rounded bg-teal-700 text-white text-center py-1 font-mono text-[10px]">{s}</div>)}</div>
          </div>
        );
      case 6: // Zero-Seats-Left Lock Indicator
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs bg-slate-50">
            <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-slate-600" /><span><b>0 / 3 Seats Left</b> — Waitlist Unlocked</span></div>
            <span className="rounded-lg bg-slate-900 text-white px-3 py-1 font-semibold">Eligible to Join</span>
          </div>
        );
      case 7: // Multi-Ride Standby Watchlist
        return (
          <div className="rounded-xl border p-3.5 space-y-2 text-xs">
            <div className="flex justify-between items-center font-bold"><span>Multi-Ride Standby (3 Rides)</span><label className="inline-flex items-center gap-1.5 font-normal cursor-pointer"><input type="checkbox" checked={autoCancel} onChange={() => setAutoCancel((v) => !v)} /> Auto-cancel others on book</label></div>
            <div className="grid grid-cols-3 gap-2">{["08:00 (#3)", "08:15 (#1)", "08:30 (#4)"].map((w) => <div key={w} className="rounded-lg border bg-teal-50/40 p-2 text-center font-semibold">{w}</div>)}</div>
          </div>
        );
      case 8: // Historical Fill-Chance Pill
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Position #2 on Morning Express</div><div className="text-slate-500">1–2 seats usually open before 07:45 AM</div></div>
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 font-bold">High Chance (78%)</span>
          </div>
        );
      case 9: // Departure-Expiry Guard Strip
        return (
          <div className="rounded-xl border border-slate-200 bg-slate-100/70 px-4 py-3 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium"><Clock className="h-4 w-4 text-slate-600" /> Waitlist automatically closes at <b>08:15 AM departure</b></span>
            <span className="text-slate-500">42m left</span>
          </div>
        );
      case 10: // Minimalist 1-Tap Join Bar
        return (
          <div className="rounded-xl border px-4 py-2.5 flex items-center justify-between text-xs">
            <span>Kuril → Malibag (08:15 AM) · Full</span>
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">+ Join Waitlist</button>
          </div>
        );
      case 11: // Airline Pinned Standby Board
        return (
          <div className="rounded-xl border overflow-hidden text-xs">
            <div className="bg-slate-900 text-white px-3.5 py-2 flex justify-between font-bold"><span>Your Position: #2 of 6</span><span className="text-emerald-400">Seats Open: 0 / 4</span></div>
            <div className="divide-y px-3.5">
              <div className="py-1.5 flex justify-between"><span>1. Rashedul I.</span><span className="text-emerald-700 font-bold">Cleared ✓</span></div>
              <div className="py-1.5 flex justify-between bg-teal-50/70 font-bold"><span>2. You</span><span className="text-amber-700">Waiting</span></div>
              <div className="py-1.5 flex justify-between text-slate-500"><span>3. Sadia K.</span><span>Waiting</span></div>
            </div>
          </div>
        );
      case 12: // Progressive Color-Shift Card
        return (
          <div className="rounded-xl border-2 border-amber-400 bg-amber-50/70 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold text-amber-950">State: #1 NEXT IN LINE</div><div className="text-amber-800">Card shifts Slate → Amber → Emerald when seat opens</div></div>
            <span className="rounded-full bg-amber-500 text-white px-3 py-1 font-bold">#1</span>
          </div>
        );
      case 13: // Wait-Progress Ring + Stepper
        return (
          <div className="rounded-xl border p-4 flex items-center gap-4 text-xs">
            <div className="h-12 w-12 rounded-full border-4 border-teal-700 flex items-center justify-center font-bold text-teal-800 shrink-0">#2</div>
            <div className="flex-1 grid grid-cols-4 gap-1.5 text-center">{["Joined", "Next Up", "15m Alert", "Booked"].map((s, i) => <div key={s} className={`rounded py-1.5 font-semibold border ${i === 0 ? "bg-teal-700 text-white" : "bg-slate-50"}`}>{s}</div>)}</div>
          </div>
        );
      case 14: // Live Freshness Status Pill
        return (
          <div className="inline-flex items-center gap-2.5 rounded-full border border-teal-300 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-900">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Waitlist #2 · 08:15 AM Express · Updated 12s ago</span>
          </div>
        );
      case 15: // Pre-Turn Almost-Up Nudge
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 flex items-center gap-3 text-xs">
            <Bell className="h-5 w-5 text-amber-700 animate-bounce shrink-0" />
            <div><b>You are #1 Next in Line!</b> Keep notifications on — if a seat opens, you will have 15 minutes to book.</div>
          </div>
        );
      case 16: // Two-Tap Undo-Protected Leave
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <span>{leftToast ? "Left waitlist (#2) — position held 6s for Undo" : "Active on 08:15 AM Waitlist (#2)"}</span>
            <button type="button" onClick={() => setLeftToast((v) => !v)} className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-semibold ${leftToast ? "bg-slate-900 text-white" : "border text-rose-700"}`}>
              {leftToast ? <><RotateCcw className="h-3.5 w-3.5" /> Undo Leave</> : "Leave Waitlist"}
            </button>
          </div>
        );
      case 17: // Self-Service Pass-Turn Control
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Not ready for 08:15 AM opening?</div><div className="text-slate-500">Pass this turn to #2 without losing your spot.</div></div>
            <button type="button" className="rounded-lg border border-slate-300 px-3 py-1.5 font-semibold hover:bg-slate-50">Pass Turn Once</button>
          </div>
        );
      case 18: // 4-Tile Bento Waitlist Hub
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl border p-3"><div>Queue Rank</div><b className="text-teal-800 text-base">#2</b></div>
            <div className="rounded-xl border p-3"><div>Riders Ahead</div><b className="text-base">1</b></div>
            <div className="rounded-xl border p-3"><div>Claim Window</div><b className="text-amber-700 text-base">15 min</b></div>
            <div className="rounded-xl border p-3"><div>Seat Hold</div><b className="text-rose-700 text-base">None</b></div>
          </div>
        );
      case 19: // Vertical Queue Timeline Rail
        return (
          <div className="relative pl-5 space-y-2.5 text-xs before:absolute before:left-2 before:top-1 before:bottom-1 before:w-0.5 before:bg-slate-200">
            <div className="relative"><span className="absolute -left-4 h-2.5 w-2.5 rounded-full bg-teal-600" /><b>07:40 AM</b> Joined Waitlist (#4)</div>
            <div className="relative"><span className="absolute -left-4 h-2.5 w-2.5 rounded-full bg-amber-500" /><b>07:52 AM</b> Moved up to #2 (2 ahead)</div>
          </div>
        );
      case 20: // Dark Telemetry Standby HUD
        return (
          <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 flex items-center justify-between text-xs font-mono">
            <div><div className="text-emerald-400 font-bold">STANDBY_ACTIVE // RANK #2</div><div className="text-slate-400">WINDOW=15m · SEAT_HOLD=FALSE</div></div>
            <span className="rounded bg-cyan-600 px-2.5 py-1 text-white font-sans font-bold">Live</span>
          </div>
        );
      case 21: // Persistent 15m Claim Banner
        return (
          <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2.5"><Timer className="h-5 w-5 text-emerald-700 animate-pulse" /><div><div className="font-bold text-emerald-950">Seat Opened! 08:15 AM Kuril → Malibag</div><div className="text-emerald-800"><b>14:42 remaining</b> to book before passing to #2</div></div></div>
            <div className="flex gap-2"><button type="button" className="rounded-lg border bg-white px-3 py-1.5 font-semibold">Pass</button><button type="button" className="rounded-lg bg-emerald-700 text-white px-3.5 py-1.5 font-bold">Book Seat Now</button></div>
          </div>
        );
      case 22: // Split-Action Turn Decision Card
        return (
          <div className="rounded-xl border p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs items-center">
            <div><div className="font-bold text-sm">It&apos;s Your Turn! (14:15 left)</div><div className="text-slate-500">Host: Tanvir A. (4.9 ★) · ৳120 · Notun Bazar</div></div>
            <div className="flex gap-2 justify-end"><button type="button" className="rounded-lg border px-3 py-2 font-semibold">Decline &amp; Pass</button><button type="button" className="rounded-lg bg-teal-700 text-white px-4 py-2 font-bold">1-Click Confirm</button></div>
          </div>
        );
      case 23: // Hold-Timer Progress Bar Chip
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold text-emerald-800"><span>15-Minute Claim Window</span><span>11:30 left</span></div>
            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden"><div className="h-full w-3/4 bg-emerald-600 rounded-full" /></div>
          </div>
        );
      case 24: // 15-Min Cascade Relay Diagram
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-xl border bg-emerald-50 border-emerald-300 p-2.5 font-bold">1. You (15:00)</div>
            <div className="rounded-xl border bg-amber-50 p-2.5 font-semibold">2. If Expired →</div>
            <div className="rounded-xl border bg-slate-50 p-2.5 font-semibold">3. Next Eligible #2</div>
          </div>
        );
      case 25: // Expired-Offer Recovery Card
        return (
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div><div className="font-bold text-rose-900">15-Min Window Expired at 08:05 AM</div><div className="text-rose-700">Offer passed to #2 rider automatically.</div></div>
            <div className="flex gap-2"><button type="button" className="rounded-lg border bg-white px-2.5 py-1 font-semibold">Rejoin Back (#5)</button><button type="button" className="rounded-lg bg-slate-900 text-white px-2.5 py-1 font-semibold">Next Ride (08:30)</button></div>
          </div>
        );
      case 26: // Mobile Thumb-Dock Claim Bar
        return (
          <div className="mx-auto max-w-sm rounded-2xl border-2 border-slate-300 bg-slate-50 p-3 text-xs space-y-2">
            <div className="text-center font-semibold">Seat Available · 14:20 left</div>
            <div className="flex items-center justify-between rounded-xl bg-emerald-700 text-white px-3.5 py-2 font-bold"><span>৳120 · Kuril Gate</span><span>Tap to Book →</span></div>
          </div>
        );
      case 27: // Urgent Escalation Bell Card
        return (
          <div className="rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 text-white p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5"><Zap className="h-5 w-5 text-amber-300" /><div><div className="font-bold">Seat Alert Triggered!</div><div className="opacity-90">A rider cancelled — claim within 15 minutes</div></div></div>
            <button type="button" className="rounded-lg bg-white text-teal-900 px-3 py-1.5 font-bold">Claim</button>
          </div>
        );
      case 28: // Segment-Match Proof Badge
        return (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex items-center gap-2.5 text-xs">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" />
            <span><b>Eligible Match Verified:</b> Seats are free across your entire requested segment (Notun Bazar → Malibag).</span>
          </div>
        );
      case 29: // Dual-Theme Timer Split
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden border text-xs">
            <div className="bg-white p-4"><div className="font-bold">08:15 AM · Tanvir A.</div><div className="text-slate-500">Kuril → Malibag · ৳120</div></div>
            <div className="bg-slate-900 text-emerald-400 p-4 flex items-center justify-between font-mono"><span>CLAIM_TTL</span><b className="text-base">14:58</b></div>
          </div>
        );
      case 30: // Toast-Stack Waitlist Alerts
        return (
          <div className="space-y-2 text-xs">
            <div className="rounded-xl border bg-white shadow-sm p-2.5 flex justify-between"><span><b>07:50</b> Moved to #1 on 08:15 AM</span><span className="text-amber-700 font-bold">Ready</span></div>
            <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-2.5 flex justify-between"><span><b>07:54</b> Seat opened! Book in 15m</span><span className="text-emerald-800 font-bold">Action</span></div>
          </div>
        );
      case 31: // Host-Cancel Recovery Banner
        return (
          <div className="rounded-xl border border-rose-300 bg-rose-50/60 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div><div className="font-bold text-rose-950">Host Canceled 08:15 AM Ride · ৳0 Charged</div><div className="text-rose-800">2 matching alternative carpools found along Kuril → Malibag.</div></div>
            <button type="button" className="rounded-lg bg-rose-700 text-white px-3.5 py-1.5 font-semibold">View Alternatives</button>
          </div>
        );
      case 32: // Auto-Rematch Timeline Pill
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex items-center justify-between gap-2 text-center">
              <span className="flex-1 rounded bg-rose-100 text-rose-800 py-1 font-semibold">Host Canceled</span>
              <span>→</span>
              <span className="flex-1 rounded bg-amber-100 text-amber-800 py-1 font-semibold">Matching Route</span>
              <span>→</span>
              <span className="flex-1 rounded bg-emerald-100 text-emerald-800 py-1 font-semibold">2 Backups Found</span>
            </div>
          </div>
        );
      case 33: // Near-Match Relaxed Chips
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="font-bold">Expand Search After Cancellation:</div>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setRelaxedTime((v) => !v)} className={`rounded-full px-3 py-1 font-semibold border ${relaxedTime ? "bg-teal-700 text-white" : "bg-white"}`}>±30 min (+4 rides)</button>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">Pickup ≤ 1.5km (+2)</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">CNG Pool (+1)</span>
            </div>
          </div>
        );
      case 34: // Trust-Sorted Alternative Hosts
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {ALT_RIDES.map((r) => (
              <div key={r.id} className="rounded-xl border p-3 flex items-center justify-between">
                <div><div className="font-bold">{r.host} · {r.rating}</div><div className="text-slate-500">{r.time} ({r.delta}) · {r.walk} walk</div></div>
                <button type="button" className="rounded-lg bg-teal-700 text-white px-2.5 py-1 font-semibold">{r.fare}</button>
              </div>
            ))}
          </div>
        );
      case 35: // Multimodal Price Matrix
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs text-center">
            <div className="rounded-xl border border-teal-300 bg-teal-50/40 p-2.5"><div className="font-bold">Alt Carpool</div><div className="text-teal-800 font-bold">৳120 · +5m</div></div>
            <div className="rounded-xl border p-2.5"><div className="font-bold">CNG Pool</div><div className="text-slate-700 font-bold">৳50 · Share</div></div>
            <div className="rounded-xl border bg-slate-50 p-2.5"><div className="font-bold">Bus / Metro</div><div className="text-slate-600">~৳30 (No Guar.)</div></div>
          </div>
        );
      case 36: // One-Tap Ride Alert Capture
        return (
          <div className="rounded-xl border border-dashed p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">No Backup Carpools at 08:15 AM Yet</div><div className="text-slate-500">Get notified instantly if another host posts.</div></div>
            <button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1.5 font-semibold">Notify Me</button>
          </div>
        );
      case 37: // Broken-Segment Pivot Sheet
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border bg-rose-50/40 p-3 line-through text-slate-500">Original: 08:15 AM (Canceled)</div>
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/40 p-3 font-bold text-emerald-900">Backup: 08:20 AM (+5m · 140m walk)</div>
          </div>
        );
      case 38: // Priority Rebook Window Timer
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 flex items-center justify-between text-xs">
            <span className="font-bold text-amber-900">Priority Rebooking Active (Host Canceled)</span>
            <span className="rounded-full bg-amber-200 text-amber-950 px-2.5 py-0.5 font-mono font-bold">14:10</span>
          </div>
        );
      case 39: // Accordion Alternative Rides
        return (
          <div className="space-y-1.5 text-xs">
            {ALT_RIDES.map((r) => (
              <div key={r.id} className="rounded-xl border p-2.5">
                <button type="button" onClick={() => setExpandedAlt(expandedAlt === r.id ? null : r.id)} className="w-full flex justify-between font-bold">
                  <span>{r.host} · {r.time}</span><span>{r.fare}</span>
                </button>
                {expandedAlt === r.id && <div className="mt-1 text-[11px] text-slate-500">{r.rating} · Walk {r.walk} to pickup · {r.delta} from original</div>}
              </div>
            ))}
          </div>
        );
      case 40: // Departure-Closed Lock Card
        return (
          <div className="rounded-xl border bg-slate-100 p-4 flex items-center justify-between text-xs text-slate-600">
            <span className="inline-flex items-center gap-2 font-semibold"><Lock className="h-4 w-4" /> 08:15 AM Ride Departed — Waitlist Closed</span>
            <span>Closed</span>
          </div>
        );
      case 41: // No-Guarantee Transit Advisory
        return (
          <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 flex items-start gap-3 text-xs">
            <Bus className="h-5 w-5 text-slate-700 shrink-0 mt-0.5" />
            <div><div className="font-bold text-slate-900">কোনো বিকল্প রাইড পাওয়া যায়নি — বাস বা মেট্রোরেল বিবেচনা করতে পারেন</div><div className="text-slate-600 mt-0.5">সতর্কতা: এটি শুধুই সাধারণ পরামর্শ; বাস/মেট্রোর আসন বা সময়ের কোনো <b>নিশ্চয়তা নেই (No Guarantee)</b>।</div></div>
          </div>
        );
      case 42: // Citymapper Transit Micro-Timeline
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2.5">
            <div className="flex justify-between font-bold"><span>Fallback Transit Estimate · ~35 min</span><span className="text-slate-500">No Guarantee</span></div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="rounded bg-slate-100 px-2 py-1 inline-flex items-center gap-1"><Footprints className="h-3 w-3" /> 5m</span>
              <span>→</span>
              <span className="rounded bg-amber-100 text-amber-900 px-2 py-1 inline-flex items-center gap-1"><Bus className="h-3 w-3" /> BRTC / Bus</span>
              <span>→</span>
              <span className="rounded bg-teal-100 text-teal-900 px-2 py-1 inline-flex items-center gap-1"><TrainFront className="h-3 w-3" /> Metro</span>
            </div>
          </div>
        );
      case 43: // Context-Constraint Transit Pills
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex flex-wrap gap-2">
              {(["Walk Less", "Main Roads", "Fewest Transfers"] as const).map((p) => (
                <button key={p} type="button" onClick={() => setTransitFilter(p)} className={`rounded-full px-3 py-1 font-semibold border ${transitFilter === p ? "bg-teal-700 text-white" : "bg-white"}`}>{p}</button>
              ))}
            </div>
            <div className="text-slate-600">Showing transit suggestion optimized for: <b>{transitFilter}</b> (unverified estimate).</div>
          </div>
        );
      case 44: // Live vs Timetable Badge Split
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><span className="text-emerald-700 font-bold">● Carpool Waitlist</span><div className="text-slate-500 mt-1">Live seat tracking via pg-boss</div></div>
            <div className="rounded-xl border bg-slate-50 p-3"><span className="text-slate-700 font-bold">◷ Bus / Metro Fallback</span><div className="text-slate-500 mt-1">Advisory only · No guarantee</div></div>
          </div>
        );
      case 45: // Last-Service Stranding Guard
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 flex items-center gap-3 text-xs">
            <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0" />
            <div><b>Late-Evening Advisory:</b> Last Metro departs ~22:30. Bus/Metro schedules are not guaranteed — check CNG pool if needed.</div>
          </div>
        );
      case 46: // Recharts Waitlist vs Fallback
        return (
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={OUTCOME_CHART} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 47: // Searchable Alternative Matrix
        return (
          <div className="space-y-2 text-xs">
            <div className="flex flex-wrap gap-2">
              <div className="relative flex-1 min-w-[160px]"><Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2" /><input value={modeQuery} onChange={(e) => setModeQuery(e.target.value)} placeholder="Filter alternatives..." className="w-full rounded-lg border pl-8 pr-2 py-1" /></div>
              {(["ALL", "CARPOOL", "TRANSIT"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setModeTab(t)} className={`rounded-full px-2.5 py-1 font-semibold ${modeTab === t ? "bg-teal-700 text-white" : "bg-slate-100"}`}><Filter className="h-3 w-3 inline mr-1" />{t}</button>
              ))}
            </div>
            <div className="rounded-lg border p-2.5 text-slate-600">Showing <b>{modeTab}</b> backup options {modeQuery ? `matching "${modeQuery}"` : "along Kuril → Malibag"}</div>
          </div>
        );
      case 48: // WCAG AAA Waitlist Ledger
        return (
          <div className="border-2 border-black bg-white p-3 text-xs font-bold space-y-1">
            <div className="border-b-2 border-black pb-1 flex justify-between"><span>WAITLIST LEDGER (AAA)</span><span>NO SEAT HOLD</span></div>
            <div className="flex justify-between"><span>08:15 AM · Kuril → Malibag</span><span>RANK #2 · 15M WINDOW</span></div>
          </div>
        );
      case 49: // Glassmorphic Floating Waitlist
        return (
          <div className="rounded-2xl bg-gradient-to-br from-teal-500/15 via-cyan-500/10 to-slate-100 backdrop-blur-md border border-white/70 p-4 flex items-center justify-between text-xs">
            <div><div className="font-bold">Glass Waitlist &amp; Transit Card</div><div className="text-slate-600">Seats not held · 15m claim · Bus/Metro fallback</div></div>
            <span className="rounded-full bg-white px-3 py-1 font-bold text-teal-800 shadow-sm">#2 Active</span>
          </div>
        );
      case 50: // Full A-10 Waitlist & Transit Studio
      default:
        return (
          <div className="rounded-xl border border-teal-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-slate-900">Full A-10 Waitlist &amp; Transit Studio</span>
              <span className="rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 font-semibold">Seats Not Held · 15m Claim</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="rounded-lg bg-white border p-2.5 flex justify-between items-center"><span>08:15 AM Waitlist (#2)</span><RefreshCw className="h-3.5 w-3.5 text-teal-700" /></div>
              <div className="rounded-lg bg-white border p-2.5 flex justify-between items-center"><span>Bus / Metro Fallback (No Guarantee)</span><TrainFront className="h-3.5 w-3.5 text-slate-600" /></div>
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
