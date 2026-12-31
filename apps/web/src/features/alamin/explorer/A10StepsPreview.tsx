"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Bus,
  CheckCircle2,
  Clock,
  Sparkles,
  TrainFront,
  Users,
} from "lucide-react";
import type { A10StepVariety } from "./a10-steps-catalog";

export const A10StepsPreview = React.memo(function A10StepsPreview({
  variety,
  onSelect,
}: {
  variety: A10StepVariety;
  onSelect?: (v: A10StepVariety) => void;
}) {
  const [joined, setJoined] = useState(false);
  const [notifiedIdx, setNotifiedIdx] = useState(0);
  const [altFound, setAltFound] = useState(false);

  const renderUnique = () => {
    switch (variety.code) {
      case "A10-101":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>Kuril → Motijheel (08:00)</b> · <span className="text-rose-700 font-semibold">0 সিট খালি</span>
              <div className="text-slate-500">সিট না থাকায় ওয়েটলিস্ট খোলা আছে (যাত্রার সময়ে বন্ধ হবে)।</div>
            </div>
            <button
              type="button"
              onClick={() => setJoined((v) => !v)}
              className={`rounded-lg px-3 py-1.5 font-semibold text-white ${joined ? "bg-emerald-600" : "bg-teal-700"}`}
            >
              {joined ? "Waitlist Joined ✓" : "ওয়েটলিস্টে যোগ দিন"}
            </button>
          </div>
        );
      case "A10-102":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>Unique <code>(rideId + userId)</code> — একই রাইডে দুবার যোগ দেওয়া যাবে না।</span><b className="text-emerald-700">Unique ✓</b></div>;
      case "A10-103":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>সিট &gt; ০:</b> সরাসরি বুকিং</div><div className="rounded border border-amber-200 bg-amber-50/40 p-2.5"><b>সিট = ০:</b> ওয়েটলিস্টে যোগ দিন</div></div>;
      case "A10-104":
        return <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs flex justify-between"><span>যাত্রার সময় (08:00) পার হলে ওয়েটলিস্ট স্বয়ংক্রিয়ভাবে বন্ধ হয়।</span><span className="rounded bg-slate-200 px-2 py-0.5 font-semibold">Cutoff: Departure</span></div>;
      case "A10-105":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>WAITLIST_ENTRY(seatsLeft=0, fromSeq=1, toSeq=3)</span><b className="text-emerald-400">QUEUED</b></div>;
      case "A10-106":
        return <div className="rounded-r-lg border border-l-4 border-l-teal-600 p-3 text-xs"><b>Waitlist Pass:</b> Segment 1 → 3 · Unique Entry Active</div>;
      case "A10-107":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>0 Seats</b><div>Required</div></div><div className="rounded border p-2"><b>1 Entry</b><div>Per User</div></div><div className="rounded border p-2"><b>Departure</b><div>Closes</div></div></div>;
      case "A10-108":
        return <div className="rounded-xl border px-3 py-2 text-xs flex justify-between items-center"><span>Full Ride · 0 Seats</span><button type="button" onClick={() => setJoined(true)} className="rounded bg-teal-700 text-white px-2.5 py-1">{joined ? "Joined ✓" : "Join Waitlist"}</button></div>;
      case "A10-109":
        return <div className="rounded-full border px-3.5 py-1.5 text-xs inline-flex font-medium">Waitlist Segment: Kuril (1) → Motijheel (3)</div>;
      case "A10-110":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">এই রাইডে এখন কোনো সিট খালি নেই — ওয়েটলিস্টে যোগ দিলে সিট খালি হওয়ামাত্র নোটিশ পাবেন।</div>;
      case "A10-111":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Waitlist Queue Entry</span><b className="text-teal-800">Seats = 0 Guard</b></div>;
      case "A10-112":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>JOIN WAITLIST: SEATS == 0 ONLY</span><span>CLOSES AT DEPARTURE</span></div>;

      case "A10-201":
        return (
          <div className="rounded-xl border p-3.5 text-xs space-y-2">
            <div className="flex justify-between items-center">
              <span><b>FIFO কিউ:</b> সিট খালি হলে ক্রমে প্রথম যাঁর পুরো পথে (1→3) সিট হয়, তিনিই নোটিশ পান।</span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-semibold">#1 Notified ✓</span>
            </div>
            <div className="text-slate-600">#1 Rashedul (1→3: Fits ✓) → <b>Notified</b> · #2 Sadia (Waiting)</div>
          </div>
        );
      case "A10-202":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>Partial Fit (1→2):</b> Skipped</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>Full Path Fit (1→3):</b> Notified ✓</div></div>;
      case "A10-203":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>FIFO_SCAN: #1 fullPathFits=true -&gt; NOTIFY(notifiedAt=NOW)</span><b className="text-emerald-400">SENT</b></div>;
      case "A10-204":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2">1. Seat Freed</div><div className="rounded border p-2">2. Full Path Fits</div><div className="rounded border border-emerald-300 bg-emerald-50 p-2 font-bold">3. #1 Notified ✓</div></div>;
      case "A10-205":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex justify-between"><span>Notified: <b>Rashedul Islam</b> · Window: <b>15 min</b></span><span className="text-emerald-700 font-bold">Active</span></div>;
      case "A10-206":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>FIFO</b><div>Order</div></div><div className="rounded border p-2"><b>Full Path</b><div>from..to</div></div><div className="rounded border p-2"><b>Notify</b><div>Instant</div></div></div>;
      case "A10-207":
        return <div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-3 text-xs"><b>#1 Rashedul:</b> Full segment fits → Notified immediately.</div>;
      case "A10-208":
        return <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs text-emerald-900 font-semibold inline-flex">#1 Rashedul · Full Path Fits · Notified</div>;
      case "A10-209":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Notified Rider: <b>#{notifiedIdx + 1}</b></span><button type="button" onClick={() => setNotifiedIdx((i) => (i + 1) % 3)} className="rounded border px-2.5 py-1">Simulate Next Free Seat</button></div>;
      case "A10-210":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">সিট খালি হয়েছে — আপনার পুরো পথে সিট পাওয়া গেছে!</div>;
      case "A10-211":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>FIFO Segment Matcher</span><b className="text-teal-800">Full Path Verified ✓</b></div>;
      case "A10-212":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>FIFO ORDER + FULL SEGMENT FIT</span><span>NOTIFY FIRST ELIGIBLE</span></div>;

      case "A10-301":
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-amber-950">
              <Clock className="h-4 w-4 text-amber-700 shrink-0" />
              <span>
                <b>সিট ধরে রাখা হবে না:</b> ১৫ মিনিটের মধ্যে বুক না করলে নোটিশ পরের জনে চলে যাবে।
              </span>
            </div>
            <span className="rounded-full bg-white border border-amber-300 px-2.5 py-0.5 font-semibold text-amber-900">
              15m Window
            </span>
          </div>
        );
      case "A10-302":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1.5"><div className="flex justify-between"><span>সিট ধরে রাখা হয় না — বাকি সময়</span><b className="text-amber-700">14:12 / 15:00</b></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 w-4/5 rounded-full bg-amber-500" /></div></div>;
      case "A10-303":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>০–১৫ মি.:</b> প্রথম জনের সুযোগ</div><div className="rounded border border-amber-200 bg-amber-50/40 p-2.5"><b>১৫ মি. পর:</b> পরের জনে রোটেশন</div></div>;
      case "A10-304":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">সতর্কতা: ওয়েটলিস্টে সিট ধরে রাখা হয় না — নোটিশ পাওয়ার ১৫ মিনিটের মধ্যে বুক না করলে পরের জন সুযোগ পাবেন।</div>;
      case "A10-305":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>NO_HOLD=true · TIMEOUT=15m -&gt; ROTATE_NEXT</span><b className="text-amber-300">LIVE</b></div>;
      case "A10-306":
        return <div className="rounded-r-lg border border-l-4 border-l-amber-500 p-3 text-xs"><b>No Seat Hold:</b> 15m expiry rotates offer to next queued rider.</div>;
      case "A10-307":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>No Hold</b><div>Disclosed</div></div><div className="rounded border p-2"><b>15 Min</b><div>Window</div></div><div className="rounded border p-2"><b>Auto-Next</b><div>Rotation</div></div></div>;
      case "A10-308":
        return <div className="rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs text-amber-900 font-semibold inline-flex">সিট ধরে রাখা হয় না · ১৫ মিনিটে বুক না করলে পরের জন</div>;
      case "A10-309":
        return <div className="rounded-xl border p-3 text-xs flex justify-between items-center"><span>সিট ধরে রাখা হয় না (১৫ মি. বাকি)</span><button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">এখনই বুক করুন</button></div>;
      case "A10-310":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Active Offer: <b>Rider #{notifiedIdx + 1}</b> (No Seat Hold)</span><button type="button" onClick={() => setNotifiedIdx((i) => (i + 1) % 3)} className="rounded border px-2.5 py-1">Expire 15m → Next</button></div>;
      case "A10-311":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>15-Min Rotation Guard</span><b className="text-amber-700">No Seat Held</b></div>;
      case "A10-312":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>NO SEAT HOLD</span><span>15M TIMEOUT → NEXT RIDER</span></div>;

      case "A10-401":
        return (
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-slate-900">Host রাইড বাতিল করেছেন — তাৎক্ষণিক বিকল্প:</span>
              <button type="button" onClick={() => setAltFound((v) => !v)} className="rounded border bg-white px-2 py-0.5 text-[11px]">
                {altFound ? "বিকল্প রাইড আছে" : "ম্যাচ নেই → বাস/মেট্রো"}
              </button>
            </div>
            {altFound ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-2.5 text-emerald-900">
                <Users className="h-3.5 w-3.5 inline mr-1" /> বিকল্প রাইড পাওয়া গেছে: <b>08:10 AM (৳120)</b>
              </div>
            ) : (
              <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 text-amber-950 flex items-center gap-2">
                <Bus className="h-4 w-4 shrink-0" />
                <span>কোনো বিকল্প কারপুল মেলেনি — <b>বাস বা মেট্রোরেল</b> বিবেচনা করতে পারেন (নিশ্চয়তা ছাড়া)।</span>
              </div>
            )}
          </div>
        );
      case "A10-402":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>ম্যাচ পেলে:</b> বিকল্প রাইড তালিকা</div><div className="rounded border border-amber-200 bg-amber-50/40 p-2.5"><b>না পেলে:</b> বাস বা মেট্রো পরামর্শ</div></div>;
      case "A10-403":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 text-xs flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-amber-700" /><span>বাস বা মেট্রোরেল শুধু বিকল্প পরামর্শ — এতে সিট বা সময়ের কোনো নিশ্চয়তা দেওয়া হয় না।</span></div>;
      case "A10-404":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>{altFound ? "Alt Carpool Found (08:10)" : "No Match -> Bus / Metro Rail Advice"}</span><button type="button" onClick={() => setAltFound((v) => !v)} className="rounded border px-2.5 py-1">Toggle Result</button></div>;
      case "A10-405":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>HOST_CANCEL -&gt; RE_MATCH -&gt; FALLBACK(BUS/METRO, NO_GUARANTEE)</span><b className="text-amber-300">READY</b></div>;
      case "A10-406":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2">1. Host Cancels</div><div className="rounded border p-2">2. Re-Run Match</div><div className="rounded border border-amber-200 bg-amber-50 p-2">3. Alt / Bus-Metro</div></div>;
      case "A10-407":
        return <div className="flex flex-wrap gap-2 text-xs"><span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-1"><Bus className="h-3.5 w-3.5" /> বাস বিবেচনা করুন</span><span className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200 px-3 py-1"><TrainFront className="h-3.5 w-3.5" /> মেট্রোরেল (নিশ্চয়তা ছাড়া)</span></div>;
      case "A10-408":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>Re-Match</b><div>Auto</div></div><div className="rounded border p-2"><b>Bus / MRT</b><div>Advisory</div></div><div className="rounded border p-2"><b>Guarantee</b><div>None</div></div></div>;
      case "A10-409":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">রাইড বাতিল হওয়ায় আমরা স্বয়ংক্রিয়ভাবে বিকল্প রাইড খুঁজেছি; না মিললে বাস বা মেট্রোরেল ব্যবহারের পরামর্শ দেওয়া হলো (নিশ্চয়তা ছাড়া)।</div>;
      case "A10-410":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-teal-600 p-2.5">Alt Ride: Re-matched</div><div className="rounded-r-lg border border-l-4 border-l-amber-500 p-2.5">Transit: Bus / Metro</div></div>;
      case "A10-411":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Host Cancel Fallback</span><b className="text-amber-800">Alt Ride or Bus/Metro</b></div>;
      case "A10-412":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>HOST CANCEL → RE-MATCH</span><span>ELSE: BUS/METRO (NO GUARANTEE)</span></div>;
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
