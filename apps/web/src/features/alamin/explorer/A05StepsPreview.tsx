"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, Lock, Receipt, ShieldCheck, Sparkles, UserCheck, UserX } from "lucide-react";
import type { A05StepVariety } from "./a05-steps-catalog";

export const A05StepsPreview = React.memo(function A05StepsPreview({
  variety,
  onSelect,
}: {
  variety: A05StepVariety;
  onSelect?: (v: A05StepVariety) => void;
}) {
  const [r1, setR1] = useState<"BOARDED" | "NO_SHOW">("BOARDED");
  const [r2, setR2] = useState<"BOARDED" | "NO_SHOW">("NO_SHOW");
  const [adjNote, setAdjNote] = useState("Network glitch correction");

  const netHost = (r1 === "BOARDED" ? 120 : 60) + (r2 === "BOARDED" ? 60 : 50);

  const renderUnique = () => {
    switch (variety.code) {
      case "A5-101":
        return (
          <div className="space-y-2 text-xs">
            <div className="rounded-xl border p-2.5 flex justify-between items-center">
              <span><b>Rashedul Islam</b></span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setR1("BOARDED")} className={`rounded-lg px-2.5 py-1 font-semibold ${r1 === "BOARDED" ? "bg-emerald-600 text-white" : "border"}`}><UserCheck className="h-3 w-3 inline mr-1" />উঠেছেন</button>
                <button type="button" onClick={() => setR1("NO_SHOW")} className={`rounded-lg px-2.5 py-1 font-semibold ${r1 === "NO_SHOW" ? "bg-rose-600 text-white" : "border"}`}><UserX className="h-3 w-3 inline mr-1" />আসেননি</button>
              </div>
            </div>
            <div className="rounded-xl border p-2.5 flex justify-between items-center">
              <span><b>Sadia Islam</b></span>
              <div className="flex gap-1.5">
                <button type="button" onClick={() => setR2("BOARDED")} className={`rounded-lg px-2.5 py-1 font-semibold ${r2 === "BOARDED" ? "bg-emerald-600 text-white" : "border"}`}>উঠেছেন</button>
                <button type="button" onClick={() => setR2("NO_SHOW")} className={`rounded-lg px-2.5 py-1 font-semibold ${r2 === "NO_SHOW" ? "bg-rose-600 text-white" : "border"}`}>আসেননি</button>
              </div>
            </div>
          </div>
        );
      case "A5-102":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs"><b>Pre-Departure Lock:</b> End Ride unlocks only after scheduled departure time.</div>;
      case "A5-103":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Auto-Expire:</b> Unanswered <code>REQUESTED</code> bookings automatically become <code>EXPIRED</code>.</div>;
      case "A5-104":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs"><b>CHECKED_IN → COMPLETED:</b> Checked-in riders auto-mark as completed.</div>;
      case "A5-105":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1.5"><div className="flex justify-between font-bold"><span>2 / 2 ACCEPTED Riders Marked</span><span className="text-emerald-700">Ready to Settle</span></div><div className="h-2 rounded-full bg-emerald-600" /></div>;
      case "A5-106":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 text-xs flex justify-between"><span>ATTENDANCE_GATE: 2/2 MARKED</span><b className="text-emerald-400">UNLOCKED</b></div>;
      case "A5-107":
        return <div className="rounded-xl border p-3 text-xs flex justify-between"><span>Rashedul: Boarded ✓ · Sadia: No-Show ✕</span><button type="button" className="rounded bg-slate-900 text-white px-3 py-1 font-semibold">রাইড শেষ</button></div>;
      case "A5-108":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-2.5"><b>Rashedul:</b> উঠেছেন</div><div className="rounded-r-lg border border-l-4 border-l-rose-600 p-2.5"><b>Sadia:</b> আসেননি</div></div>;
      case "A5-109":
        return <div className="rounded-xl border p-3.5 flex items-center gap-2 text-xs"><ShieldCheck className="h-4 w-4 text-teal-700" /><span>Only the Ride <b>Host</b> can complete &amp; trigger settlement.</span></div>;
      case "A5-110":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>1</b><div>Boarded</div></div><div className="rounded border p-2"><b>1</b><div>No-Show</div></div><div className="rounded border p-2"><b>0</b><div>Pending</div></div></div>;
      case "A5-111":
        return <div className="mx-auto max-w-xs rounded-xl bg-slate-900 text-white px-4 py-2.5 flex justify-between text-xs"><span>2 Marked</span><b>রাইড শেষ →</b></div>;
      case "A5-112":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>ATTENDANCE: 2/2 VERIFIED</span><span>END RIDE</span></div>;

      // Step 2
      case "A5-201":
        return (
          <div className="rounded-xl border border-dashed bg-slate-50 p-3.5 font-mono text-xs space-y-1">
            <div className="flex justify-between font-bold"><span className="inline-flex items-center gap-1"><Receipt className="h-3.5 w-3.5" /> SETTLEMENT RECEIPT</span><span>৳300</span></div>
            <div className="flex justify-between"><span>Boarded Shares</span><span>৳{r1 === "BOARDED" ? 120 : 0}</span></div>
            <div className="flex justify-between text-amber-700"><span>50% No-Show Fee</span><span>৳{r2 === "NO_SHOW" ? 50 : 0}</span></div>
            <div className="flex justify-between font-bold text-emerald-700 border-t pt-1"><span>Host Net Credit</span><span>+৳{netHost}</span></div>
          </div>
        );
      case "A5-202":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Fee Cap Rule:</b> Total late/no-show fees never exceed Host share; capped by cancellation order.</div>;
      case "A5-203":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs"><b>Other Riders Protected:</b> No-show fees reduce Host share only — boarded riders&apos; shares stay unchanged.</div>;
      case "A5-204":
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">User</th><th className="p-2">Type</th><th className="p-2 text-right">Amount</th></tr></thead>
            <tbody className="divide-y"><tr><td className="p-2">Rashedul</td><td className="p-2 font-mono">SHARE</td><td className="p-2 text-right">৳120</td></tr><tr><td className="p-2">Sadia</td><td className="p-2 font-mono">LATE_FEE</td><td className="p-2 text-right">৳50</td></tr></tbody>
          </table>
        );
      case "A5-205":
        return <div className="space-y-1.5 text-xs"><div className="font-bold">Host Credit: ৳120 (Shares) + ৳50 (50% Fee) = ৳170</div><div className="h-3 rounded-full overflow-hidden flex"><div className="w-2/3 bg-teal-700" /><div className="w-1/3 bg-amber-500" /></div></div>;
      case "A5-206":
        return <div className="rounded-xl bg-slate-950 text-lime-400 font-mono p-4 text-xs">pg-boss ride.settle → SHARE(12000p) + LATE_FEE(5000p)</div>;
      case "A5-207":
        return <div className="rounded-xl border bg-slate-50 p-3.5 font-mono text-xs">Fee = maxShare (৳100) × 50% = ৳50 (Capped at Host Share)</div>;
      case "A5-208":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>৳120</b><div>Shares</div></div><div className="rounded border p-2"><b>৳50</b><div>50% Fee</div></div><div className="rounded border p-2 text-emerald-700"><b>৳170</b><div>Host Net</div></div></div>;
      case "A5-209":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Cancel-Order FIFO:</b> Earliest cancellations receive fee credit up to Host share cap.</div>;
      case "A5-210":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Sadia (NO_SHOW):</b> maxShare ৳100 × 50% = ৳50 → credited to Host.</div>;
      case "A5-211":
        return <div className="rounded-2xl bg-gradient-to-r from-teal-500/10 to-slate-100 border p-4 text-xs font-semibold">Glass Payout Studio · +৳170 Host Net</div>;
      case "A5-212":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>SETTLE: SHARES ৳120 + FEE ৳50</span><span>HOST +৳170</span></div>;

      // Step 3
      case "A5-301":
        return <div className="rounded-xl border border-amber-300 bg-amber-50/50 p-3.5 flex items-center gap-2.5 text-xs"><Bell className="h-4 w-4 text-amber-700" /><span><b>১২-ঘণ্টা রিমাইন্ডার:</b> রাইড শেষ না করলে ১২ ঘণ্টা পর Host-কে মনে করিয়ে দেওয়া হবে (স্বয়ংক্রিয় চার্জ নয়)।</span></div>;
      case "A5-302":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs"><b>No Auto-Charge:</b> Unclosed rides trigger a reminder only — never automatic charges.</div>;
      case "A5-303":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Host Canceled Ride:</b> 0 LedgerEntry rows created (no shares, no penalties).</div>;
      case "A5-304":
        return <div className="rounded-xl border p-3.5 flex justify-between text-xs"><span>Elapsed Since Departure</span><b className="text-amber-700">12h Reminder Threshold</b></div>;
      case "A5-305":
        return <div className="grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl border p-3"><b>Completed</b><div>Writes SHARE/LATE_FEE</div></div><div className="rounded-xl border bg-slate-50 p-3"><b>Host Canceled</b><div>0 Ledger Entries</div></div></div>;
      case "A5-306":
        return <div className="rounded-xl bg-slate-950 text-amber-300 font-mono p-4 text-xs">REMINDER_12H=TRUE · AUTO_CHARGE=FALSE · HOST_CANCEL_ENTRIES=0</div>;
      case "A5-307":
        return <div className="rounded-xl border bg-white shadow-sm p-3 text-xs flex justify-between"><span>Reminder: Please close your 08:00 AM ride</span><button type="button" className="text-teal-700 font-bold">Open</button></div>;
      case "A5-308":
        return <div className="rounded-xl border p-3.5 text-xs">1. Departed → 2. 12h Reminder (if open) → 3. Host Marks &amp; Settles</div>;
      case "A5-309":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 text-xs">অনুগ্রহ করে আপনার রাইডটি &quot;রাইড শেষ&quot; করুন — অটো-চার্জ করা হবে না।</div>;
      case "A5-310":
        return <div className="rounded-full border px-4 py-1.5 text-xs font-semibold inline-block">12h Reminder Only · Zero Auto-Charge</div>;
      case "A5-311":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2">12h Reminder</div><div className="rounded border p-2">No Auto-Charge</div><div className="rounded border p-2">Cancel = 0</div></div>;
      case "A5-312":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>12H REMINDER · NO AUTO-CHARGE · CANCEL = 0</span><span>SAFE</span></div>;

      // Step 4
      case "A5-401":
        return <div className="rounded-xl border p-3.5 flex items-center gap-2.5 text-xs"><Lock className="h-4 w-4 text-teal-700 shrink-0" /><span><b>অপরিবর্তনীয় লেজার:</b> এন্ট্রি মোছা বা এডিট করা যায় না; ভুল হলে মডারেটর কারণসহ <code>ADJUSTMENT</code> দেবেন।</span></div>;
      case "A5-402":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs"><b>Idempotent Settle:</b> Running <code>ride.settle</code> twice creates identical ledger entries.</div>;
      case "A5-403":
        return (
          <div className="rounded-xl border p-3 flex flex-wrap gap-2 text-xs items-center">
            <input value={adjNote} onChange={(e) => setAdjNote(e.target.value)} className="flex-1 rounded border px-2.5 py-1" />
            <button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1 font-semibold">Add ADJUSTMENT</button>
          </div>
        );
      case "A5-404":
        return <div className="rounded-xl border p-3 text-xs space-y-1"><div>SHARE · ৳120 (Locked)</div><div>ADJUSTMENT · -৳20 (Reason: {adjNote})</div></div>;
      case "A5-405":
        return <div className="rounded-xl border p-3.5 font-mono text-xs">UNIQUE(rideId, userId, type) → 0 duplicate writes</div>;
      case "A5-406":
        return <div className="rounded-xl bg-slate-950 text-emerald-400 font-mono p-4 text-xs">APPEND_ONLY_LEDGER · ADJUSTMENT_WITH_REASON</div>;
      case "A5-407":
        return <div className="grid grid-cols-2 gap-3 text-xs"><div className="rounded-xl border p-3"><b>Original (Locked)</b><div>SHARE ৳120</div></div><div className="rounded-xl border bg-amber-50/40 p-3"><b>Adjustment</b><div>-৳20 ({adjNote})</div></div></div>;
      case "A5-408":
        return <div className="rounded-xl border p-3.5 text-xs">● SHARE ৳120 (Locked) → ● ADJUSTMENT -৳20 (Moderator Note)</div>;
      case "A5-409":
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Type</th><th className="p-2">Amount</th><th className="p-2 text-right">Lock</th></tr></thead>
            <tbody className="divide-y"><tr><td className="p-2 font-mono">SHARE</td><td className="p-2">৳120</td><td className="p-2 text-right">Immutable</td></tr></tbody>
          </table>
        );
      case "A5-410":
        return <div className="rounded-r-xl border border-l-4 border-l-amber-600 p-3 text-xs"><b>ADJUSTMENT (-৳20):</b> {adjNote}</div>;
      case "A5-411":
        return <div className="rounded-2xl bg-gradient-to-r from-teal-500/10 to-slate-100 border p-4 text-xs font-semibold">Glass Immutable Ledger Shield</div>;
      case "A5-412":
      default:
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>APPEND-ONLY LEDGER · MOD ADJUSTMENT</span><span>LOCKED</span></div>;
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
