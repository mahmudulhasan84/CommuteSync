"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CheckCircle2,
  EyeOff,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { A09StepVariety } from "./a09-steps-catalog";

export const A09StepsPreview = React.memo(function A09StepsPreview({
  variety,
  onSelect,
}: {
  variety: A09StepVariety;
  onSelect?: (v: A09StepVariety) => void;
}) {
  const [approved, setApproved] = useState(false);
  const [near30m, setNear30m] = useState(true);
  const [disabledStop, setDisabledStop] = useState(false);

  const renderUnique = () => {
    switch (variety.code) {
      case "A9-101":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>Nikunja-2 Gate</b>{" "}
              <span className="ml-1.5 rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-semibold">
                {approved ? "approved=true (Live)" : "approved=false (Pending)"}
              </span>
              <div className="text-slate-500 mt-0.5">অনুমোদন ছাড়া রুটে বাছাইয়ের তালিকায় আসবে না।</div>
            </div>
            <button
              type="button"
              onClick={() => setApproved((v) => !v)}
              className={`rounded-lg px-3 py-1.5 font-semibold text-white ${approved ? "bg-emerald-600" : "bg-teal-700"}`}
            >
              {approved ? "Approved ✓" : "Approve Stop"}
            </button>
          </div>
        );
      case "A9-102":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 text-xs"><b>Route Guard:</b> <code>approved=false</code> স্টপ কখনোই Stop Picker বা রাইড তৈরিতে দেখানো হয় না।</div>;
      case "A9-103":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border border-amber-200 p-2.5"><b>Pending (false):</b> Nikunja-2 Gate</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>Approved (true):</b> Kuril Flyover Gate</div></div>;
      case "A9-104":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Propose: <b>Mohakhali Bus Stand</b> → saved as <code>approved=false</code></span><span className="rounded bg-amber-100 text-amber-800 px-2 py-0.5 font-semibold">Pending Review</span></div>;
      case "A9-105":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>STOP_QUEUE: Nikunja-2 (approved=false)</span><b className="text-amber-300">MOD_APPROVAL_REQUIRED</b></div>;
      case "A9-106":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-amber-500 p-2.5">Pending: approved=false</div><div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-2.5">Live: approved=true</div></div>;
      case "A9-107":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2">1. Proposed (false)</div><div className="rounded border border-amber-300 bg-amber-50 p-2">2. Mod Review</div><div className="rounded border border-emerald-300 bg-emerald-50 p-2">3. Live on Route ✓</div></div>;
      case "A9-108":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>1</b><div>Pending</div></div><div className="rounded border p-2"><b>8</b><div>Approved</div></div><div className="rounded border p-2"><b>0</b><div>Hidden Live</div></div></div>;
      case "A9-109":
        return <div className="rounded-xl border px-3 py-2 text-xs flex justify-between items-center"><span>Nikunja-2 · 23.828, 90.419 (false)</span><button type="button" onClick={() => setApproved(true)} className="rounded bg-teal-700 text-white px-2.5 py-1">Approve</button></div>;
      case "A9-110":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">ব্যবহারকারীর প্রস্তাবিত স্টপ মডারেটর যাচাই করে অনুমোদন দিলে তবেই রুটে যুক্ত হবে।</div>;
      case "A9-111":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Pickup Point Moderation Queue</span><b className="text-teal-800">approved=false Guard</b></div>;
      case "A9-112":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>PROPOSED STOP: approved=false</span><span>EXCLUDED UNTIL MOD APPROVED</span></div>;

      case "A9-201":
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-950">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
              <span>
                <b>৫০ মিটারের মধ্যে স্টপ পাওয়া গেছে:</b> ২৮ মিটার দূরে <b>Kuril Flyover Gate</b> আগে থেকেই অনুমোদিত আছে।
              </span>
            </div>
            <span className="rounded-full bg-white border border-amber-300 px-2.5 py-0.5 font-semibold text-amber-900">
              28m &lt; 50m
            </span>
          </div>
        );
      case "A9-202":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1.5"><div className="flex justify-between"><span>Nearest Approved Stop: 28m</span><b className="text-amber-700">Within 50m Limit</b></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 w-1/2 rounded-full bg-amber-500" /></div></div>;
      case "A9-203":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>প্রস্তাবিত:</b> Kuril New Pin</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>২৮মি দূরে আছে:</b> Kuril Flyover Gate</div></div>;
      case "A9-204":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span><MapPin className="h-3.5 w-3.5 inline mr-1 text-teal-700" />৩২মি দূরে &apos;Kuril Flyover Gate&apos; পাওয়া গেছে</span><button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">Use Existing Stop</button></div>;
      case "A9-205":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>HAVERSINE_CHECK: 28.4m &lt;= 50m -&gt; SUGGEST_EXISTING</span><b className="text-amber-300">DEDUPE</b></div>;
      case "A9-206":
        return <div className="rounded-full border border-amber-300 bg-amber-50 px-3.5 py-1.5 text-xs text-amber-900 font-semibold inline-flex">50m Geo-Fence: Existing Stop Found (28m)</div>;
      case "A9-207":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>50m</b><div>Radius</div></div><div className="rounded border p-2"><b>28m</b><div>Nearest</div></div><div className="rounded border p-2"><b>Existing</b><div>Suggested</div></div></div>;
      case "A9-208":
        return <div className="rounded-r-lg border border-l-4 border-l-amber-500 p-3 text-xs"><b>50m Match:</b> &apos;Kuril Flyover Gate&apos; already exists 28m away.</div>;
      case "A9-209":
        return <div className="rounded-xl border px-3 py-2 text-xs text-amber-900 bg-amber-50/40">২৮ মিটারের মধ্যে স্টপ আছে: Kuril Flyover Gate (ডুপ্লিকেট প্রস্তাব এড়িয়ে এটি ব্যবহার করুন)</div>;
      case "A9-210":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Distance: <b>{near30m ? "28m (<50m → Existing Shown)" : "120m (>50m → New Proposal OK)"}</b></span><button type="button" onClick={() => setNear30m((v) => !v)} className="rounded border px-2.5 py-1">Toggle Distance</button></div>;
      case "A9-211":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>50m Proximity Deduplication</span><b>Kuril Gate (28m)</b></div>;
      case "A9-212":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>WITHIN 50M: EXISTING STOP SHOWN</span><span>KURIL GATE (28M)</span></div>;

      case "A9-301":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>Kuril Flyover Gate</b> · <span className="text-slate-500">২টি ভবিষ্যৎ রাইডে ব্যবহৃত</span>
              <div className="text-slate-600 mt-0.5">
                {disabledStop
                  ? "নতুন রাইডে ব্যবহার বন্ধ করা হয়েছে (ভবিষ্যতের রাইড অক্ষত) ✓"
                  : "ভবিষ্যতের রাইডে ব্যবহৃত স্টপ মোছা যাবে না; শুধু নতুন ব্যবহারে বন্ধ করা যাবে।"}
              </div>
            </div>
            <div className="flex gap-1.5">
              <button type="button" disabled title="Cannot delete stop used in future rides" className="rounded-lg border px-2.5 py-1 text-slate-400 cursor-not-allowed">Delete (Blocked)</button>
              <button type="button" onClick={() => setDisabledStop((v) => !v)} className={`rounded-lg px-2.5 py-1 font-semibold text-white ${disabledStop ? "bg-emerald-600" : "bg-amber-600"}`}>
                {disabledStop ? "Re-Enable" : "Disable New Use"}
              </button>
            </div>
          </div>
        );
      case "A9-302":
        return <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-3.5 text-xs"><b>409 Delete Blocked:</b> ভবিষ্যতের রাইডে যুক্ত থাকায় স্টপটি মোছা যাবে না — শুধু নতুন ব্যবহারে বন্ধ করা যাবে।</div>;
      case "A9-303":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>ভবিষ্যতের রাইড:</b> আগের মতোই চলবে</div><div className="rounded border border-amber-200 bg-amber-50/40 p-2.5"><b>নতুন রাইড:</b> বন্ধ স্টপ বাছা যাবে না</div></div>;
      case "A9-304":
        return <div className="flex gap-2 text-xs"><span className="rounded-full bg-emerald-100 text-emerald-800 px-3 py-1 font-semibold">Active</span><span className="rounded-full bg-amber-100 text-amber-800 px-3 py-1 font-semibold">Disabled for New Use</span></div>;
      case "A9-305":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>DELETE_STOP(usedInFuture=true) -&gt; 409 · SOFT_DISABLE -&gt; 200</span><b className="text-emerald-400">SAFE</b></div>;
      case "A9-306":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>Banani Chairman Bari</span><span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-amber-800 font-semibold">3 Future Rides · Soft-Disable Only</span></div>;
      case "A9-307":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">ভবিষ্যতের নির্ধারিত রাইড সুরক্ষিত রাখতে স্টপ ডিলিট না করে শুধু নতুন রাইডের জন্য বন্ধ রাখা হয়।</div>;
      case "A9-308":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>Delete</b><div>Blocked</div></div><div className="rounded border p-2"><b>Disable</b><div>Allowed</div></div><div className="rounded border p-2"><b>Future Rides</b><div>Intact</div></div></div>;
      case "A9-309":
        return <div className="rounded-r-lg border border-l-4 border-l-amber-500 p-3 text-xs flex justify-between"><span>Used in Future Rides → Soft-Disable</span><button type="button" onClick={() => setDisabledStop((v) => !v)} className="rounded bg-amber-600 text-white px-2.5 py-1">{disabledStop ? "Disabled" : "Disable"}</button></div>;
      case "A9-310":
        return <div className="rounded-xl border px-3 py-2 text-xs flex justify-between"><span>Mohakhali · 2 future rides</span><span className="text-amber-700 font-semibold">Disable Only</span></div>;
      case "A9-311":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Future-Ride Integrity Protection</span><b>Soft-Disable Enabled</b></div>;
      case "A9-312":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>FUTURE RIDE STOP: DELETE BLOCKED</span><span>DISABLE FOR NEW USE: ALLOWED</span></div>;

      case "A9-401":
        return (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex items-center gap-2.5">
            <EyeOff className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              <b>প্রাইভেসি সুরক্ষা:</b> বাসার ঠিকানা কখনোই সংরক্ষণ করা হয় না; আপনার উৎস বিন্দু শুধু নিজের হাঁটার দূরত্ব হিসাবে ব্যবহার হয় — অন্য কাউকে দেখানো হয় না।
            </span>
          </div>
        );
      case "A9-402":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>আপনি:</b> নিজের উৎস বিন্দু দিয়ে হাঁটার হিসাব</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>অন্যরা দেখে:</b> শুধু পাবলিক পিকআপ স্টপ</div></div>;
      case "A9-403":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>HOME_ADDRESS: NOT_STORED · ORIGIN: SELF_ONLY_EPHEMERAL</span><b className="text-emerald-400">PRIVATE</b></div>;
      case "A9-404":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>Public: <b>Kuril Flyover Gate</b></span><span className="text-emerald-700 font-semibold"><Lock className="h-3 w-3 inline mr-1" />Home Address: Never Stored</span></div>;
      case "A9-405":
        return <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs text-emerald-900 font-semibold inline-flex">Home Address: Not Stored · Origin: Private</div>;
      case "A9-406":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>Home Addr</b><div>0 Stored</div></div><div className="rounded border p-2"><b>Origin</b><div>Self-Only</div></div><div className="rounded border p-2"><b>Shared</b><div>Public Stop</div></div></div>;
      case "A9-407":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">আপনার ব্যক্তিগত অবস্থান ও বাসার ঠিকানা সম্পূর্ণ গোপন থাকে; সহযাত্রীরা শুধু নির্ধারিত পাবলিক স্টপ দেখতে পান।</div>;
      case "A9-408":
        return <div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-3 text-xs"><b>Privacy Proof:</b> Origin coordinates never leave your matching request.</div>;
      case "A9-409":
        return <div className="rounded-xl border p-3.5 text-xs font-mono flex justify-between"><span>&#123; pickupStop: &quot;Kuril Gate&quot;, homeAddress: undefined &#125;</span><ShieldCheck className="h-4 w-4 text-emerald-600" /></div>;
      case "A9-410":
        return <div className="rounded-xl border p-3.5 text-xs flex flex-wrap gap-3"><span>✓ বাসার ঠিকানা সংরক্ষণ নয়</span><span>✓ উৎস বিন্দু শুধু নিজের হিসাবে</span><span>✓ অন্যকে দেখানো হয় না</span></div>;
      case "A9-411":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Self-Only Origin Privacy</span><b className="text-emerald-700">Zero Home Storage ✓</b></div>;
      case "A9-412":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>HOME ADDRESS: NEVER STORED</span><span>ORIGIN: SELF-ONLY PRIVATE</span></div>;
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
