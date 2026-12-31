"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  Calendar,
  CarFront,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { A02StepVariety } from "./a02-steps-catalog";

export const A02StepsPreview = React.memo(function A02StepsPreview({
  variety,
  onSelect,
}: {
  variety: A02StepVariety;
  onSelect?: (v: A02StepVariety) => void;
}) {
  const [vType, setVType] = useState<"CAR" | "MICROBUS" | "CNG">("CAR");
  const [seats, setSeats] = useState(3);
  const [fare, setFare] = useState(250);
  const [gapMin, setGapMin] = useState(45);

  const renderUnique = () => {
    switch (variety.code) {
      case "A2-101":
        return (
          <div className="space-y-2.5 text-xs">
            <div className="grid grid-cols-3 gap-2">
              {(["CAR", "MICROBUS", "CNG"] as const).map((t) => (
                <button key={t} type="button" onClick={() => setVType(t)} className={`rounded-xl border py-2 font-semibold ${vType === t ? "bg-teal-700 text-white" : "bg-white"}`}>{t}</button>
              ))}
            </div>
            <div className="flex items-center gap-2"><span>Passenger Seats:</span><button type="button" onClick={() => setSeats((s) => Math.max(1, s - 1))} className="h-7 w-7 rounded border font-bold">-</button><b>{seats}</b><button type="button" onClick={() => setSeats((s) => Math.min(12, s + 1))} className="h-7 w-7 rounded border font-bold">+</button></div>
          </div>
        );
      case "A2-102":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            {[{ t: "CAR", s: "1–4 seats" }, { t: "MICROBUS", s: "1–12 seats" }, { t: "CNG", s: "1–3 seats" }].map((c) => (
              <div key={c.t} className="rounded-xl border p-2.5 bg-slate-50"><CarFront className="h-4 w-4 mx-auto text-teal-700 mb-1" /><b>{c.t}</b><div className="text-slate-500">{c.s}</div></div>
            ))}
          </div>
        );
      case "A2-103":
        return (
          <div className="grid grid-cols-2 gap-2 text-xs">
            <input defaultValue="Toyota Axio" className="rounded-lg border px-2.5 py-1.5" />
            <input defaultValue="DHAKA-GA-42-1190" className="rounded-lg border px-2.5 py-1.5 font-mono" />
          </div>
        );
      case "A2-104":
        return <div className="rounded-xl border bg-teal-50/40 p-3.5 text-xs"><b>Driver Excluded:</b> 3 passenger seats (driver seat never counted).</div>;
      case "A2-105":
        return <div className="rounded-xl border-2 border-slate-800 bg-amber-50 px-4 py-2 font-mono font-bold text-xs inline-block">DHAKA METRO-GA 42-1190</div>;
      case "A2-106":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 text-xs flex justify-between"><span>CAR · Toyota Axio · Silver</span><b className="text-emerald-400">3 Seats</b></div>;
      case "A2-107":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl border p-2.5"><div>Type</div><b>CAR</b></div>
            <div className="rounded-xl border p-2.5"><div>Plate</div><b>GA-42</b></div>
            <div className="rounded-xl border p-2.5"><div>Seats</div><b>3</b></div>
          </div>
        );
      case "A2-108":
        return <div className="rounded-xl border p-3 flex justify-between items-center text-xs"><span>CAR · Axio · 3 Seats</span><button type="button" className="rounded-lg bg-slate-900 text-white px-3 py-1 font-semibold">Add Vehicle</button></div>;
      case "A2-109":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex items-center gap-2 text-xs"><ShieldCheck className="h-4 w-4 text-emerald-700" /><span><b>HOST Role Verified:</b> Non-hosts receive 403 Forbidden.</span></div>;
      case "A2-110":
        return <div className="rounded-xl border p-3 text-xs flex justify-between"><b>Toyota Axio (DHAKA-GA-42)</b><span className="text-teal-700 font-semibold">3 passenger seats</span></div>;
      case "A2-111":
        return <div className="rounded-2xl bg-gradient-to-r from-teal-500/10 to-slate-100 border p-4 text-xs font-semibold">Glass Fleet Card · CAR (3 Seats)</div>;
      case "A2-112":
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>VEHICLE: CAR (3 SEATS)</span><span>READY</span></div>;

      // Step 2
      case "A2-201":
        return (
          <div className="space-y-2 text-xs">
            <div className="flex gap-1.5">{["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহঃ"].map((d) => <span key={d} className="rounded-lg bg-teal-700 text-white px-2.5 py-1 font-semibold">{d}</span>)}</div>
            <div className="text-teal-800 font-semibold">Trip Cost: ৳{fare} (Max Limit: ৳465)</div>
          </div>
        );
      case "A2-202":
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Trip Cost: ৳{fare}</span><span className={fare > 465 ? "text-rose-700" : "text-emerald-700"}>{fare > 465 ? "Exceeds Max ৳465!" : "Within AppConfig Cap"}</span></div>
            <input type="range" min={100} max={600} step={10} value={fare} onChange={(e) => setFare(Number(e.target.value))} className="w-full accent-teal-700" />
          </div>
        );
      case "A2-203":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><b>08:00 AM</b> · TO-KURIL-MALIBAG</div>
            <div className="rounded-xl border bg-teal-50/40 p-3"><b>Max Cap:</b> 8.5 km × Rate = ৳465</div>
          </div>
        );
      case "A2-204":
        return <div className="rounded-xl border p-3.5 flex justify-between items-center text-xs"><span>Active Days: Sun–Thu</span><span className="rounded-full bg-rose-50 text-rose-800 px-2.5 py-0.5 font-semibold">Women-Only: Off</span></div>;
      case "A2-205":
        return <div className="rounded-xl border bg-slate-50 p-3.5 font-mono text-xs">Max Trip Cost = Total km (8.5) × Car Rate (৳54.7) = ৳465</div>;
      case "A2-206":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 text-xs"><b>Validation:</b> At least 1 weekday must be selected (default: Sun–Thu).</div>;
      case "A2-207":
        return <div className="rounded-xl bg-slate-950 text-emerald-400 font-mono p-4 text-xs">TEMPLATE: 08:00 AM · SEATS=3 · COST=৳250/৳465</div>;
      case "A2-208":
        return <div className="rounded-xl border p-3.5 text-xs"><b>Seat Clamp:</b> Ride seats (3) ≤ Vehicle passengerSeats (3) ✓</div>;
      case "A2-209":
        return <div className="flex gap-2 text-xs"><span className="rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold">Morning 08:00</span><span className="rounded-lg border px-3 py-1">Evening 17:30</span></div>;
      case "A2-210":
        return (
          <div className="grid grid-cols-4 gap-2 text-xs text-center">
            <div className="rounded-lg border p-2"><b>Kuril→Malibag</b></div>
            <div className="rounded-lg border p-2"><b>08:00 AM</b></div>
            <div className="rounded-lg border p-2"><b>3 Seats</b></div>
            <div className="rounded-lg border p-2"><b>৳250</b></div>
          </div>
        );
      case "A2-211":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/30 p-3.5 text-xs">Weekly routine template active for Sun–Thu at 08:00 AM.</div>;
      case "A2-212":
        return <div className="rounded-xl border px-4 py-2.5 flex justify-between text-xs"><span>08:00 AM · 3 Seats · ৳250</span><button type="button" className="rounded bg-teal-700 text-white px-3 py-1 font-semibold">Save</button></div>;

      // Step 3
      case "A2-301":
        return (
          <div className="grid grid-cols-7 gap-1.5 text-center text-[11px]">
            {[{ d: "Thu", s: "Active" }, { d: "Fri", s: "Holiday" }, { d: "Sat", s: "Off" }, { d: "Sun", s: "Active" }, { d: "Mon", s: "Active" }, { d: "Tue", s: "Active" }, { d: "Wed", s: "Active" }].map((x) => (
              <div key={x.d} className={`rounded-lg border p-2 ${x.s === "Active" ? "bg-teal-50 border-teal-300 font-bold" : "bg-slate-50 text-slate-400"}`}>{x.d}<div>{x.s}</div></div>
            ))}
          </div>
        );
      case "A2-302":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs"><b>Idempotent Job:</b> Running <code>ride.generate</code> twice creates 0 duplicates.</div>;
      case "A2-303":
        return <div className="rounded-xl border p-3.5 text-xs"><b>9 Segments Initialized:</b> Every segment starts with <code>seatsLeft = 3</code>.</div>;
      case "A2-304":
        return <div className="rounded-xl border p-3.5 flex items-center gap-2 text-xs"><Clock className="h-4 w-4 text-amber-600" /><span>Today skipped automatically if 08:00 AM already passed in Asia/Dhaka.</span></div>;
      case "A2-305":
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Date</th><th className="p-2">Segments</th><th className="p-2 text-right">Fare</th></tr></thead>
            <tbody className="divide-y"><tr><td className="p-2">03 Jan (Sun)</td><td className="p-2">9 segs (3 left)</td><td className="p-2 text-right font-bold">৳250</td></tr></tbody>
          </table>
        );
      case "A2-306":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-xl border bg-emerald-50/40 p-2.5"><b>Scheduled (5)</b></div>
            <div className="rounded-xl border bg-amber-50/40 p-2.5"><b>Holiday Skip (1)</b></div>
            <div className="rounded-xl border bg-slate-50 p-2.5"><b>Off Day (1)</b></div>
          </div>
        );
      case "A2-307":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1"><div>● 31 Dec · 08:00 AM (Scheduled)</div><div>● 03 Jan · 08:00 AM (Scheduled)</div></div>;
      case "A2-308":
        return (
          <div className="grid grid-cols-4 gap-2 text-xs text-center">
            {["1. Holiday?", "2. Past?", "3. Exists?", "4. Create Ride"].map((s) => <div key={s} className="rounded-lg border bg-teal-50/40 p-2 font-semibold">{s}</div>)}
          </div>
        );
      case "A2-309":
        return <div className="rounded-r-xl border border-l-4 border-l-teal-700 p-3 text-xs flex justify-between"><b>03 Jan (Sun) · 08:00 AM</b><span>9 segments · ৳250</span></div>;
      case "A2-310":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 text-xs font-mono">GENERATED_7D: 5 RIDES · 0 DUPLICATES</div>;
      case "A2-311":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-3.5 flex items-center gap-2 text-xs"><Calendar className="h-4 w-4 text-amber-700" /><span>Holiday dates automatically skipped by <code>ride.generate</code>.</span></div>;
      case "A2-312":
        return <div className="flex gap-2 text-xs">{["31 Dec", "03 Jan", "04 Jan", "05 Jan"].map((d) => <span key={d} className="rounded-full border bg-teal-50 px-3 py-1 font-semibold">{d}</span>)}</div>;

      // Step 4
      case "A2-401":
        return <div className="rounded-xl border border-rose-300 bg-rose-50/60 p-3.5 flex items-center gap-2 text-xs text-rose-900"><AlertTriangle className="h-4 w-4 shrink-0" /><span><b>60-Minute Conflict:</b> Two active templates cannot be within 60 minutes on overlapping days.</span></div>;
      case "A2-402":
        return <div className="rounded-xl border border-amber-300 bg-amber-50/50 p-3.5 flex items-center gap-2 text-xs"><Lock className="h-4 w-4 text-amber-700 shrink-0" /><span><b>Booking Guard:</b> Future rides with active bookings stay unchanged; unbooked rides regenerate.</span></div>;
      case "A2-403":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border bg-emerald-50/40 p-3"><b>Unbooked Rides (4)</b><div>Auto-regenerated</div></div>
            <div className="rounded-xl border bg-amber-50/40 p-3"><b>Booked Rides (1)</b><div>Protected (Host notified)</div></div>
          </div>
        );
      case "A2-404":
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Gap Between Templates: {gapMin} min</span><span className={gapMin < 60 ? "text-rose-700" : "text-emerald-700"}>{gapMin < 60 ? "Rejected (<60m)" : "Allowed (≥60m)"}</span></div>
            <input type="range" min={15} max={120} step={15} value={gapMin} onChange={(e) => setGapMin(Number(e.target.value))} className="w-full accent-teal-700" />
          </div>
        );
      case "A2-405":
        return <div className="rounded-xl border p-3.5 flex justify-between items-center text-xs"><span>1 future ride has active bookings</span><button type="button" className="rounded-lg border border-rose-300 text-rose-700 px-3 py-1 font-semibold">Cancel Booked Ride</button></div>;
      case "A2-406":
        return (
          <div className="grid grid-cols-3 gap-2 text-xs text-center">
            <div className="rounded-lg border bg-teal-50 p-2 font-semibold">1. Save Edit</div>
            <div className="rounded-lg border bg-teal-50 p-2 font-semibold">2. Rebuild Free</div>
            <div className="rounded-lg border bg-amber-50 p-2 font-semibold">3. Keep Booked</div>
          </div>
        );
      case "A2-407":
        return <div className="rounded-xl border p-3 flex justify-between text-xs"><span>03 Jan · 08:00 AM (2 Bookings)</span><span className="inline-flex items-center gap-1 rounded bg-amber-100 text-amber-900 px-2 py-0.5 font-bold"><Lock className="h-3 w-3" /> Protected</span></div>;
      case "A2-408":
        return <div className="rounded-xl bg-slate-950 text-amber-300 font-mono p-4 text-xs">GUARD: 60M_CONFLICT_CHECK=ON · BOOKED_RIDE_LOCK=ON</div>;
      case "A2-409":
        return <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">একই দিনে ৬০ মিনিটের মধ্যে দুটি রাইড টেমপ্লেট রাখা যাবে না।</div>;
      case "A2-410":
        return (
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-lg border p-2"><b>60m Gap</b> · Enforced</div>
            <div className="rounded-lg border p-2"><b>Booked Rides</b> · Protected</div>
          </div>
        );
      case "A2-411":
        return <div className="rounded-xl border p-3 text-xs space-y-1"><div>✓ Seats ≤ vehicle.passengerSeats</div><div>✓ Cost ≤ AppConfig cap</div><div>✓ ≥60m gap between templates</div></div>;
      case "A2-412":
      default:
        return <div className="border-2 border-black p-3 text-xs font-bold flex justify-between"><span>60-MIN CONFLICT &amp; BOOKING GUARD</span><span>ACTIVE</span></div>;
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
