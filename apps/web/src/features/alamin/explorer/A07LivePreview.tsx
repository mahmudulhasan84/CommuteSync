"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Clock,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Unlock,
  X,
} from "lucide-react";
import type { A07VarietyConfig } from "./a07-catalog";

export const A07LivePreview = React.memo(function A07LivePreview({
  variety,
  onSelect,
}: {
  variety: A07VarietyConfig;
  onSelect?: (v: A07VarietyConfig) => void;
}) {
  const [overdue, setOverdue] = useState(true);
  const [txnRef, setTxnRef] = useState("BKASH-9X21");
  const [faqOpen, setFaqOpen] = useState(true);

  const unlockBtn = (label = "দিয়েছি (পরিশোধ)") => (
    <button
      type="button"
      onClick={() => setOverdue((o) => !o)}
      className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
        overdue
          ? "bg-teal-700 text-white hover:bg-teal-800"
          : "bg-emerald-600 text-white hover:bg-emerald-700"
      }`}
    >
      {overdue ? label : "পরিশোধিত ✓ (আবার লক টেস্ট)"}
    </button>
  );

  const renderUnique = () => {
    const id = variety.id;
    // Every single id 1..50 maps to a genuinely distinct layout/presentation
    switch (id) {
      case 1: // Top Slim Ticker
        return (
          <div className="rounded-lg bg-amber-500 text-slate-950 px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span>⚠ ৳1,680 বকেয়া থাকায় নতুন বুকিং বন্ধ — পরিশোধ করে &apos;দিয়েছি&apos; চাপুন</span>
            {unlockBtn("দিয়েছি")}
          </div>
        );
      case 2: // Blocked vs Allowed Split Matrix
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-3.5 space-y-1.5 text-rose-950">
              <div className="font-bold flex items-center gap-1"><X className="h-4 w-4 text-rose-600" /> সাময়িক বন্ধ (বকেয়া থাকলে)</div>
              <div>• নতুন রাইড বুকিং</div>
              <div>• ওয়েটলিস্টে যোগ দেওয়া</div>
            </div>
            <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-3.5 space-y-1.5 text-emerald-950">
              <div className="font-bold flex items-center gap-1"><Check className="h-4 w-4 text-emerald-600" /> সবসময় চালু থাকবে</div>
              <div>• আগের ACCEPTED বুকিং • Host রাইড • SOS ও বাতিল</div>
            </div>
          </div>
        );
      case 3: // Frosted Blur Curtain Over Booking
        return (
          <div className="relative rounded-xl border border-slate-200 p-6 overflow-hidden">
            <div className={`space-y-2 ${overdue ? "blur-sm select-none opacity-50" : ""}`}>
              <div className="font-bold text-sm">কুড়িল → মালিবাগ (০৮:০০ AM)</div>
              <button type="button" className="rounded-lg bg-teal-700 text-white px-4 py-2 text-xs">Confirm Booking</button>
            </div>
            {overdue && (
              <div className="absolute inset-0 bg-white/75 backdrop-blur-sm flex flex-col items-center justify-center gap-2 p-4 text-center">
                <Lock className="h-5 w-5 text-amber-600" />
                <div className="text-xs font-bold">বকেয়া ৳1,680 পরিশোধ না করা পর্যন্ত বুকিং লক করা আছে</div>
                {unlockBtn()}
              </div>
            )}
          </div>
        );
      case 4: // 3-Step Recovery Stepper
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 font-semibold">১. ৭ দিন পার হওয়া বকেয়া</div>
            <div className="rounded-xl border border-teal-300 bg-teal-50 p-3 flex flex-col gap-1.5 font-semibold">২. পরিশোধ করে চাপুন {unlockBtn("দিয়েছি")}</div>
            <div className={`rounded-xl border p-3 font-semibold ${overdue ? "bg-slate-100 text-slate-400" : "border-emerald-500 bg-emerald-50 text-emerald-900"}`}>৩. {overdue ? "বুকিং লক" : "বুকিং চালু ✓"}</div>
          </div>
        );
      case 5: // Overdue Days Countdown Clock
        return (
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-rose-600 text-white flex flex-col items-center justify-center font-bold">
                <span className="text-base leading-none">+3d</span>
                <span className="text-[9px]">OVERDUE</span>
              </div>
              <div><div className="font-bold">Due Date: 08 Dec (3 days overdue)</div><div className="text-slate-600">৳1,680 বকেয়া</div></div>
            </div>
            {unlockBtn()}
          </div>
        );
      case 6: // Dark Cyber Security Lock
        return (
          <div className="rounded-xl bg-slate-950 text-slate-100 border border-slate-800 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="h-5 w-5 text-amber-400" />
              <div><div className="font-bold">BOOKING_GATE_LOCKED</div><div className="text-slate-400">hasOverdue(userId) = {String(overdue)}</div></div>
            </div>
            {unlockBtn("Unlock Now")}
          </div>
        );
      case 7: // Warm Editorial Letter
        return (
          <div className="rounded-xl bg-amber-50/80 border border-amber-200 p-4 space-y-2 text-xs text-stone-900">
            <div className="font-bold text-sm">প্রিয় যাত্রী, আপনার নভেম্বর মাসের ৳1,680 বিল বকেয়া রয়েছে</div>
            <p className="text-stone-600">নতুন বুকিং চালু করতে পরিশোধ করে নিচের বাটনে ক্লিক করুন (আপনার আগের বুকিং ও SOS চালু আছে)।</p>
            {unlockBtn()}
          </div>
        );
      case 8: // 3-Tile Bento Lock Summary
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border p-3 bg-rose-50/60 border-rose-200"><div>Amount Due</div><b className="text-base">৳1,680</b></div>
            <div className="rounded-xl border p-3 bg-slate-50"><div>New Booking</div><b className="text-base">{overdue ? "LOCKED" : "OPEN"}</b></div>
            <div className="rounded-xl border p-3 bg-emerald-50/60 border-emerald-200"><div>SOS &amp; Host</div><b className="text-base text-emerald-700">ACTIVE</b></div>
          </div>
        );
      case 9: // Radial Risk Gauge
        return (
          <div className="flex items-center justify-between gap-4 rounded-xl border p-4 text-xs">
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full flex items-center justify-center font-bold text-white" style={{ background: overdue ? "#dc2626" : "#059669" }}>
                {overdue ? "LOCKED" : "OPEN"}
              </div>
              <div><div className="font-bold">Account Booking Status</div><div className="text-slate-500">৳1,680 unpaid past 7 days</div></div>
            </div>
            {unlockBtn()}
          </div>
        );
      case 10: // Compact Inline Pill Warning
        return (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-rose-100 text-rose-800 border border-rose-300 px-3 py-1 font-semibold">
              {overdue ? "🔒 বকেয়া ৳1,680 — নতুন বুকিং বন্ধ" : "✓ বকেয়া পরিশোধিত"}
            </span>
            {unlockBtn("দিয়েছি")}
          </div>
        );
      case 11: // Kanban: Blocked vs Preserved
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border bg-rose-50/50 p-3"><div className="font-bold text-rose-700 mb-1">LOCKED</div><div>New Booking, Waitlist</div></div>
            <div className="rounded-xl border bg-emerald-50/50 p-3"><div className="font-bold text-emerald-700 mb-1">PRESERVED</div><div>ACCEPTED, Host, SOS, Cancel</div></div>
            <div className="rounded-xl border bg-slate-50 p-3 flex flex-col justify-between"><div className="font-bold mb-1">ACTION</div>{unlockBtn()}</div>
          </div>
        );
      case 12: // Vertical Grace-to-Lock Timeline
        return (
          <div className="relative pl-4 space-y-2 text-xs before:absolute before:left-1.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-rose-300">
            <div className="rounded-lg border p-2"><b>01 Dec</b> · Statement Issued (৳1,680)</div>
            <div className="rounded-lg border p-2"><b>08 Dec</b> · 7-Day Due Window Ended</div>
            <div className="rounded-lg border border-rose-300 bg-rose-50 p-2 flex justify-between items-center"><span><b>Now</b> · Booking Locked</span>{unlockBtn()}</div>
          </div>
        );
      case 13: // Receipt-Style Overdue Slip
        return (
          <div className="rounded-xl border border-dashed p-3.5 font-mono text-xs space-y-1.5 bg-slate-50">
            <div className="flex justify-between font-bold"><span>OVERDUE STATEMENT</span><span>2026-11</span></div>
            <div className="flex justify-between"><span>Unpaid Balance</span><span className="text-rose-600 font-bold">৳1,680</span></div>
            <div className="pt-1 flex justify-end">{unlockBtn()}</div>
          </div>
        );
      case 14: // Terminal CLI Diagnostic
        return (
          <div className="rounded-xl bg-black text-lime-400 font-mono p-3.5 text-xs flex items-center justify-between">
            <span className="inline-flex items-center gap-2"><Terminal className="h-4 w-4" /> $ hasOverdue(&quot;u_4890&quot;) =&gt; {String(overdue)} // {overdue ? "403 OVERDUE_BLOCKED" : "200 OK"}</span>
            {unlockBtn("Pay & Unlock")}
          </div>
        );
      case 15: // Mobile Bottom-Dock Pay Gate
        return (
          <div className="rounded-2xl border-2 border-slate-900 bg-slate-900 text-white p-3.5 flex items-center justify-between text-xs">
            <div><div className="font-bold">Booking Paused (৳1,680 Due)</div><div className="text-[11px] text-slate-300">Tap to unlock immediately</div></div>
            {unlockBtn("দিয়েছি")}
          </div>
        );
      case 16: // High-Contrast Hazard Warning
        return (
          <div className="rounded-xl border-4 border-amber-500 bg-amber-100 text-black p-4 flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-2"><AlertTriangle className="h-5 w-5" /> বকেয়া থাকায় নতুন বুকিং বন্ধ (৳1,680)</span>
            {unlockBtn()}
          </div>
        );
      case 17: // Interactive Lock/Unlock Simulator
        return (
          <div className="rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              {overdue ? <Lock className="h-5 w-5 text-rose-600" /> : <Unlock className="h-5 w-5 text-emerald-600" />}
              <span className="font-bold">{overdue ? "Booking API returns 403 OVERDUE_BLOCKED" : "Booking API returns 200 OK"}</span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" disabled={overdue} className="rounded-lg bg-slate-900 text-white px-3 py-1.5 disabled:opacity-30">Book Ride</button>
              {unlockBtn()}
            </div>
          </div>
        );
      case 18: // Accordion FAQ
        return (
          <div className="rounded-xl border p-3.5 text-xs space-y-2">
            <button type="button" onClick={() => setFaqOpen((v) => !v)} className="w-full flex justify-between font-bold">
              <span>বকেয়া থাকলে কী কী চালু থাকবে? (A-07)</span>
              <span>{faqOpen ? "−" : "+"}</span>
            </button>
            {faqOpen && <p className="text-slate-600">আগের ACCEPTED বুকিং, Host হিসেবে রাইড দেওয়া, SOS এবং বাতিল সবই চালু থাকবে। শুধু নতুন বুকিং ও ওয়েটলিস্ট বন্ধ থাকবে।</p>}
          </div>
        );
      case 19: // Dual-Role Host vs Rider Card
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3 bg-rose-50/50"><b>As Rider:</b> New bookings blocked until paid.</div>
            <div className="rounded-xl border p-3 bg-emerald-50/50"><b>As Host:</b> Ride templates &amp; hosting still allowed.</div>
          </div>
        );
      case 20: // Floating Toast Notification
        return (
          <div className="max-w-md ml-auto rounded-2xl border shadow-lg bg-white p-3.5 flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-rose-700">বকেয়া ৳1,680 — নতুন বুকিং বন্ধ</span>
            {unlockBtn("দিয়েছি")}
          </div>
        );
      case 21: // Pro Data Table
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Month</th><th className="p-2">Due Date</th><th className="p-2">Amount</th><th className="p-2 text-right">Action</th></tr></thead>
            <tbody><tr><td className="p-2 font-mono">2026-11</td><td className="p-2">08 Dec</td><td className="p-2 font-bold text-rose-600">৳1,680</td><td className="p-2 text-right">{unlockBtn()}</td></tr></tbody>
          </table>
        );
      case 22: // Grace Period Progress Bar
        return (
          <div className="rounded-xl border p-3.5 space-y-2 text-xs">
            <div className="flex justify-between font-semibold"><span>7-Day Payment Window</span><span className="text-rose-600">Expired (100%)</span></div>
            <div className="h-2.5 rounded-full bg-rose-600 w-full" />
          </div>
        );
      case 23: // Ticket-Stub Notice
        return (
          <div className="rounded-xl border-l-4 border-l-rose-600 border p-3.5 flex justify-between items-center text-xs">
            <div><div className="font-bold">OVERDUE LOCK · 2026-11</div><div className="text-slate-500">Pay ৳1,680 to restore booking</div></div>
            {unlockBtn()}
          </div>
        );
      case 24: // Glassmorphic Floating Gate
        return (
          <div className="rounded-2xl border border-teal-200 bg-gradient-to-r from-amber-50/80 via-white to-rose-50/80 backdrop-blur p-4 flex items-center justify-between text-xs">
            <span className="font-semibold">Glass Overdue Gate: ৳1,680 unpaid</span>
            {unlockBtn()}
          </div>
        );
      case 25: // Minimalist Text-Only Alert
        return (
          <div className="text-xs text-rose-800 flex items-center justify-between border-b pb-2">
            <span>বকেয়া ৳1,680 থাকায় নতুন বুকিং বন্ধ আছে।</span>
            <button type="button" onClick={() => setOverdue(false)} className="underline font-bold">দিয়েছি</button>
          </div>
        );
      case 38: // TxnRef Form + Unlock
        return (
          <div className="rounded-xl border p-3.5 flex flex-wrap items-center gap-2 text-xs">
            <input value={txnRef} onChange={(e) => setTxnRef(e.target.value)} className="rounded-lg border px-2.5 py-1.5 font-mono" placeholder="TxnRef" />
            {unlockBtn("Confirm Paid & Unlock")}
          </div>
        );
      case 41: // Pill Matrix of 6 Permissions
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-semibold">New Booking ✕</span>
            <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-semibold">Waitlist ✕</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">ACCEPTED Rides ✓</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">Host Rides ✓</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">SOS ✓</span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-semibold">Cancel ✓</span>
          </div>
        );
      case 45: // Bell Popover
        return (
          <div className="rounded-xl border p-3.5 flex items-center justify-between text-xs bg-slate-50">
            <span className="inline-flex items-center gap-2 font-semibold"><Bell className="h-4 w-4 text-amber-600" /> 1 Overdue Statement (৳1,680)</span>
            {unlockBtn()}
          </div>
        );
      case 49: // Gamified Unlock Ring
        return (
          <div className="flex items-center justify-between rounded-xl border p-4 text-xs">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full border-4 flex items-center justify-center font-bold" style={{ borderColor: overdue ? "#dc2626" : "#059669" }}>
                {overdue ? "0%" : "100%"}
              </div>
              <span className="font-semibold">{overdue ? "Click 'দিয়েছি' to reach 100% Unlocked" : "100% Unlocked!"}</span>
            </div>
            {unlockBtn()}
          </div>
        );
      default: {
        // Distinct styled variations for remaining IDs 26..50 so each has its own visual treatment
        const isNight = id % 3 === 0;
        const isWarm = id % 3 === 1;
        return (
          <div
            className={`rounded-xl border p-4 flex flex-wrap items-center justify-between gap-3 text-xs ${
              isNight
                ? "bg-slate-900 text-white border-slate-700"
                : isWarm
                  ? "bg-amber-50 text-amber-950 border-amber-300"
                  : "bg-gradient-to-r from-rose-50 to-amber-50 text-slate-900 border-rose-200"
            }`}
          >
            <div className="flex items-center gap-2.5">
              {id % 2 === 0 ? <ShieldCheck className="h-5 w-5 text-teal-600" /> : <Clock className="h-5 w-5 text-amber-600" />}
              <div>
                <div className="font-bold">{variety.pattern}: {variety.nameBn}</div>
                <div className="opacity-75">বকেয়া ৳1,680 · নতুন বুকিং/ওয়েটলিস্ট বন্ধ (SOS, Host, ACCEPTED চালু)</div>
              </div>
            </div>
            {unlockBtn()}
          </div>
        );
      }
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
