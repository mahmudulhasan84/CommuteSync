"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CarFront,
  CheckCircle2,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Unlock,
  XCircle,
} from "lucide-react";
import type { A07StepVariety } from "./a07-steps-catalog";

export const A07StepsPreview = React.memo(function A07StepsPreview({
  variety,
  onSelect,
}: {
  variety: A07StepVariety;
  onSelect?: (v: A07StepVariety) => void;
}) {
  const [overdue, setOverdue] = useState(true);
  const [txnRef, setTxnRef] = useState("BKASH-A701");

  const renderUnique = () => {
    switch (variety.code) {
      case "A7-101":
        return (
          <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-rose-900">
              <AlertTriangle className="h-4 w-4 text-rose-700 shrink-0" />
              <span>
                <b>বকেয়া রয়েছে (৳240):</b> নতুন বুকিং ও ওয়েটলিস্ট বন্ধ আছে; তবে আপনার আগের <b>ACCEPTED</b> বুকিং সচল থাকবে।
              </span>
            </div>
            <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-semibold">
              ACCEPTED Safe ✓
            </span>
          </div>
        );
      case "A7-102":
        return <div className="rounded-xl border p-3.5 text-xs font-mono flex justify-between"><span>hasOverdue = (paidAt == null) &amp;&amp; (dueAt &lt; now)</span><b className="text-rose-700">TRUE</b></div>;
      case "A7-103":
        return <div className="grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3"><b>বন্ধ:</b> নতুন বুকিং ও ওয়েটলিস্ট</div><div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3"><b>সচল:</b> আগের ACCEPTED বুকিং</div></div>;
      case "A7-104":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>2026-11 Settlement Overdue</span><span className="rounded-full bg-rose-600 text-white px-2.5 py-0.5 font-bold">3 দিন বকেয়া · ৳240</span></div>;
      case "A7-105":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>OVERDUE_LOCK: NEW_BOOKING=OFF · WAITLIST=OFF</span><b className="text-emerald-400">ACCEPTED=ON</b></div>;
      case "A7-106":
        return <div className="rounded-xl border p-3 text-xs flex justify-between items-center"><span className="text-rose-700 font-medium"><Lock className="h-3.5 w-3.5 inline mr-1" />বকেয়া থাকায় নতুন সিট রিকোয়েস্ট বন্ধ</span><button type="button" disabled className="rounded-lg bg-slate-200 text-slate-500 px-3 py-1 cursor-not-allowed">Request Seat</button></div>;
      case "A7-107":
        return <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 text-xs text-amber-950">৭ দিনের মেয়াদ শেষ হওয়ায় নতুন বুকিং সাময়িকভাবে স্থগিত। বিল পরিশোধ করলেই চালু হবে।</div>;
      case "A7-108":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border border-rose-200 bg-rose-50 p-2"><b>New Booking</b><div>Locked</div></div><div className="rounded border border-rose-200 bg-rose-50 p-2"><b>Waitlist</b><div>Locked</div></div><div className="rounded border border-emerald-200 bg-emerald-50 p-2"><b>ACCEPTED</b><div>Preserved</div></div></div>;
      case "A7-109":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-rose-600 p-2.5"><b>Overdue:</b> ৳240</div><div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-2.5"><b>ACCEPTED Ride:</b> 08:00 AM ✓</div></div>;
      case "A7-110":
        return <div className="rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs text-rose-900 font-medium inline-flex items-center gap-2">বকেয়া: ৳240 · নতুন বুকিং বন্ধ · ACCEPTED সচল</div>;
      case "A7-111":
        return <div className="rounded-xl border border-rose-200 bg-gradient-to-r from-rose-50/80 to-white p-3.5 text-xs flex justify-between"><span>Overdue Guard Active</span><span className="font-bold text-teal-700 underline">Pay Now →</span></div>;
      case "A7-112":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>OVERDUE: BOOKING &amp; WAITLIST LOCKED</span><span>ACCEPTED: SAFE</span></div>;

      case "A7-201":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {overdue ? <Lock className="h-4 w-4 text-rose-600" /> : <Unlock className="h-4 w-4 text-emerald-600" />}
              <span>
                Status: <b className={overdue ? "text-rose-700" : "text-emerald-700"}>{overdue ? "বকেয়া লকড (৳240)" : "আনলকড — বুকিং চালু ✓"}</b>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOverdue((v) => !v)}
              className={`rounded-lg px-3 py-1.5 font-semibold text-white ${overdue ? "bg-teal-700 hover:bg-teal-800" : "bg-slate-700 hover:bg-slate-800"}`}
            >
              {overdue ? "দিয়েছি (Unlock Now)" : "Reset Overdue Demo"}
            </button>
          </div>
        );
      case "A7-202":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border border-rose-200 bg-rose-50 p-2">1. বকেয়া (Locked)</div><div className="rounded border border-teal-300 bg-teal-50 p-2 font-bold">2. দিয়েছি চাপুন</div><div className="rounded border border-emerald-300 bg-emerald-50 p-2 font-bold">3. সাথে সাথে চালু ✓</div></div>;
      case "A7-203":
        return <div className="rounded-xl border p-3 text-xs flex flex-wrap items-center gap-2"><input value={txnRef} onChange={(e) => setTxnRef(e.target.value)} className="rounded-lg border px-2.5 py-1 font-mono" /><button type="button" onClick={() => setOverdue(false)} className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">দিয়েছি ({overdue ? "Locked" : "Unlocked ✓"})</button></div>;
      case "A7-204":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-700" /><span><b>Zero-Wait Unlock:</b> &apos;দিয়েছি&apos; চাপার সাথে সাথেই নতুন বুকিং ও ওয়েটলিস্ট চালু হয়।</span></div>;
      case "A7-205":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>CLICK &apos;দিয়েছি&apos; -&gt; paidAt=NOW() -&gt; hasOverdue=false</span><b className="text-emerald-400">UNLOCKED</b></div>;
      case "A7-206":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border border-rose-200 p-2.5"><b>আগে:</b> বুকিং ও ওয়েটলিস্ট বন্ধ</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>&apos;দিয়েছি&apos; পর:</b> সব বুকিং চালু ✓</div></div>;
      case "A7-207":
        return <div className="rounded-xl bg-slate-900 text-white p-3 text-xs flex justify-between items-center"><span>৳240 Overdue · Pay to restore booking</span><button type="button" onClick={() => setOverdue(false)} className="rounded-lg bg-teal-500 px-3 py-1 font-bold">দিয়েছি</button></div>;
      case "A7-208":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>৳0</b><div>Overdue</div></div><div className="rounded border p-2"><b>Open</b><div>Booking</div></div><div className="rounded border p-2"><b>Open</b><div>Waitlist</div></div></div>;
      case "A7-209":
        return <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-xs text-emerald-900 font-medium">পেমেন্ট চিহ্নিত হয়েছে — আপনার বুকিং ও ওয়েটলিস্ট সুবিধা পুনরায় চালু হয়েছে!</div>;
      case "A7-210":
        return <details className="rounded-xl border p-3 text-xs" open><summary className="font-semibold cursor-pointer">Overdue ৳240 — Click দিয়েছি to Unlock</summary><div className="mt-2"><button type="button" onClick={() => setOverdue(false)} className="rounded bg-teal-700 text-white px-3 py-1 font-semibold">দিয়েছি</button></div></details>;
      case "A7-211":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Instant Re-Enablement</span><b className="text-emerald-700">paidAt != null → Open ✓</b></div>;
      case "A7-212":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>ACTION: দিয়েছি</span><span>RESULT: LOCK LIFTED IMMEDIATELY</span></div>;

      case "A7-301":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 flex items-center gap-2">
              <CarFront className="h-4 w-4 text-emerald-700 shrink-0" />
              <div><b>Host রাইড দেওয়া</b><div className="text-emerald-800">বকেয়া থাকলেও সচল ✓</div></div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-emerald-700 shrink-0" />
              <div><b>SOS এলার্ট</b><div className="text-emerald-800">সবসময় সচল ✓</div></div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 flex items-center gap-2">
              <XCircle className="h-4 w-4 text-emerald-700 shrink-0" />
              <div><b>রাইড বাতিল</b><div className="text-emerald-800">সবসময় সচল ✓</div></div>
            </div>
          </div>
        );
      case "A7-302":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex items-center gap-2"><ShieldAlert className="h-4 w-4 text-rose-600" /><span><b>SOS Priority Bypass:</b> বকেয়া থাকলেও জরুরি SOS কখনোই বন্ধ হবে না।</span></div>;
      case "A7-303":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span><CarFront className="h-3.5 w-3.5 inline mr-1.5 text-teal-700" />Host হিসেবে রাইড অফার করা বকেয়া অবস্থাতেও অনুমোদিত।</span><b className="text-emerald-700">Allowed ✓</b></div>;
      case "A7-304":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border border-rose-200 p-2.5"><b>Blocked:</b> New Booking, Waitlist</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>Allowed:</b> Host Ride, SOS, Cancel</div></div>;
      case "A7-305":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>OVERDUE_EXEMPT: HOST_CREATE · SOS · CANCEL</span><b className="text-emerald-400">ALL ONLINE</b></div>;
      case "A7-306":
        return <table className="w-full text-xs text-left"><tbody><tr className="border-b"><td className="py-1">New Booking / Waitlist</td><td className="text-rose-700 font-bold">Blocked</td></tr><tr className="border-b"><td className="py-1">Host Ride / SOS / Cancel</td><td className="text-emerald-700 font-bold">Allowed ✓</td></tr></tbody></table>;
      case "A7-307":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Overdue: <b>{overdue ? "ON" : "OFF"}</b> · Host/SOS/Cancel: <b className="text-emerald-700">ENABLED</b></span><button type="button" onClick={() => setOverdue((v) => !v)} className="rounded border px-2.5 py-1">Toggle Overdue</button></div>;
      case "A7-308":
        return <div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-3 text-xs"><b>Safety Guarantee:</b> SOS, Ride Cancellation, and Host Rides stay active regardless of overdue balance.</div>;
      case "A7-309":
        return <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs text-emerald-900 font-medium inline-flex">Host রাইড ✓ · SOS ✓ · বাতিল ✓ (বকেয়া থাকলেও সচল)</div>;
      case "A7-310":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border border-emerald-200 bg-emerald-50 p-2"><b>Host</b><div>Active</div></div><div className="rounded border border-emerald-200 bg-emerald-50 p-2"><b>SOS</b><div>Active</div></div><div className="rounded border border-emerald-200 bg-emerald-50 p-2"><b>Cancel</b><div>Active</div></div></div>;
      case "A7-311":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">নিরাপত্তা ও জরুরি সেবা (SOS) এবং বিদ্যমান রাইড বাতিল কখনোই বকেয়ার কারণে বন্ধ করা হয় না।</div>;
      case "A7-312":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>OVERDUE EXEMPTIONS:</span><span>HOST RIDE · SOS · CANCEL = ALWAYS ON</span></div>;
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
