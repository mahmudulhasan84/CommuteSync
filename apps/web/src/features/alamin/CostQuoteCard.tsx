"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Sparkles } from "lucide-react";
import {
  formatPoishaBDT,
  quoteMaxShare,
  splitTrip,
  takaToPoisha,
} from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

export const CostQuoteCard = React.memo(function CostQuoteCard() {
  const { locale } = useLanguage();
  const [tripCostTaka, setTripCostTaka] = useState(300);
  const [fromSeq, setFromSeq] = useState(0);
  const [toSeq, setToSeq] = useState(2);

  // Pilot 4km + 6km segment example for transparent pre-booking preview
  const segments = useMemo(
    () => [
      { seq: 0, meters: 4000 },
      { seq: 1, meters: 6000 },
    ],
    []
  );

  const tripCostPoisha = takaToPoisha(tripCostTaka);
  const maxShare = useMemo(
    () => quoteMaxShare(tripCostPoisha, segments, fromSeq, toSeq),
    [tripCostPoisha, segments, fromSeq, toSeq]
  );

  const exampleSplit = useMemo(
    () =>
      splitTrip(tripCostPoisha, segments, [
        { userId: "rider-full", fromSeq: 0, toSeq: 2 },
        { userId: "rider-part", fromSeq: 1, toSeq: 2 },
      ]),
    [tripCostPoisha, segments]
  );

  const hostPoisha = exampleSplit.hostShare;
  const r1Poisha = exampleSplit.shares[0]?.amountPoisha ?? 0;
  const r2Poisha = exampleSplit.shares[1]?.amountPoisha ?? 0;
  const minEstPoisha = Math.round(maxShare * 0.6);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex flex-wrap items-center gap-2">
            <Calculator className="h-4 w-4 text-teal-700" />
            {locale === "bn"
              ? "বুকিংয়ের আগে সর্বোচ্চ ভাগের হিসাব (A-04)"
              : "Pre-Booking Max Share Estimator (A-04)"}
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
              <Sparkles className="h-2.5 w-2.5" /> A4-108 · A4-202 · A4-305
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {locale === "bn"
              ? "অংশভিত্তিক সমান ভাগ — অতিরিক্ত যাত্রী যোগ হলে আপনার ভাগ আরও কমবে"
              : "Segment-based equal split — your share drops further as more riders join"}
          </p>
        </div>

        <div className="rounded-xl bg-teal-50 border border-teal-200 px-3 py-1.5 text-xs font-semibold text-teal-900">
          {locale === "bn" ? "আপনার সর্বোচ্চ ভাগ:" : "Your Max Share:"}{" "}
          {formatPoishaBDT(maxShare, locale)}
        </div>
      </div>

      {/* Interactive Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
        <label className="block">
          <span className="text-slate-600">
            {locale === "bn" ? "মোট রাইড খরচ (৳):" : "Total Trip Cost (৳):"}
          </span>
          <input
            type="number"
            min={50}
            max={5000}
            value={tripCostTaka}
            onChange={(e) => setTripCostTaka(Math.max(0, Number(e.target.value)))}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-slate-600">
            {locale === "bn" ? "শুরুর অংশ:" : "From Segment:"}
          </span>
          <select
            value={fromSeq}
            onChange={(e) => {
              const v = Number(e.target.value);
              setFromSeq(v);
              if (toSeq <= v) setToSeq(v + 1);
            }}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
          >
            <option value={0}>{locale === "bn" ? "শুরু: অংশ ০ (৪ কিমি)" : "From: Seg 0 (4km)"}</option>
            <option value={1}>{locale === "bn" ? "শুরু: অংশ ১ (৬ কিমি)" : "From: Seg 1 (6km)"}</option>
          </select>
        </label>
        <label className="block">
          <span className="text-slate-600">
            {locale === "bn" ? "নামার অংশ:" : "To Segment:"}
          </span>
          <select
            value={toSeq}
            onChange={(e) => setToSeq(Number(e.target.value))}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2"
          >
            {fromSeq < 1 && <option value={1}>{locale === "bn" ? "নামা: ১ম অংশ শেষ" : "To: End Seg 0"}</option>}
            <option value={2}>{locale === "bn" ? "নামা: গন্তব্য (মোট ১০ কিমি)" : "To: End (10km)"}</option>
          </select>
        </label>
      </div>

      {/* A4-108 Ticket-Stub Share Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="rounded-r-xl border border-slate-200 border-l-4 border-l-teal-700 p-3">
          <div className="font-bold text-slate-900">{locale === "bn" ? "হোস্ট (Host)" : "Host"}</div>
          <div className="text-sm font-semibold text-teal-800 mt-0.5">{formatPoishaBDT(hostPoisha, locale)}</div>
        </div>
        <div className="rounded-r-xl border border-slate-200 border-l-4 border-l-sky-600 p-3">
          <div className="font-bold text-slate-900">{locale === "bn" ? "যাত্রী ১ (পুরো পথ)" : "Rider 1 (Full)"}</div>
          <div className="text-sm font-semibold text-sky-700 mt-0.5">{formatPoishaBDT(r1Poisha, locale)}</div>
        </div>
        <div className="rounded-r-xl border border-slate-200 border-l-4 border-l-amber-500 p-3">
          <div className="font-bold text-slate-900">{locale === "bn" ? "যাত্রী ২ (২য় অংশ)" : "Rider 2 (2nd Seg)"}</div>
          <div className="text-sm font-semibold text-amber-700 mt-0.5">{formatPoishaBDT(r2Poisha, locale)}</div>
        </div>
      </div>

      {/* A4-202 Actual vs Max-Share Range */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-slate-700">
          {locale === "bn" ? "সম্ভাব্য ভাগ:" : "Estimated:"}{" "}
          <b>{formatPoishaBDT(minEstPoisha, locale)} – {formatPoishaBDT(maxShare, locale)}</b>
        </span>
        <span className="font-bold text-teal-800">
          {locale === "bn" ? "সর্বোচ্চ গ্যারান্টি:" : "Max Guaranteed:"} {formatPoishaBDT(maxShare, locale)}
        </span>
      </div>

      {/* A4-305 Pro Reconciliation Table */}
      <table className="w-full text-left text-xs border border-slate-200 rounded-xl overflow-hidden">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            <th className="p-2">{locale === "bn" ? "অংশগ্রহণকারী" : "Role"}</th>
            <th className="p-2">{locale === "bn" ? "ভাগ (৳)" : "Share"}</th>
            <th className="p-2 text-right">{locale === "bn" ? "পয়সা (Exact)" : "Poisha"}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          <tr>
            <td className="p-2 font-medium">Host</td>
            <td className="p-2">{formatPoishaBDT(hostPoisha, locale)}</td>
            <td className="p-2 text-right font-mono">{hostPoisha}</td>
          </tr>
          <tr>
            <td className="p-2 font-medium">Rider 1 (0→2)</td>
            <td className="p-2">{formatPoishaBDT(r1Poisha, locale)}</td>
            <td className="p-2 text-right font-mono">{r1Poisha}</td>
          </tr>
          <tr>
            <td className="p-2 font-medium">Rider 2 (1→2)</td>
            <td className="p-2">{formatPoishaBDT(r2Poisha, locale)}</td>
            <td className="p-2 text-right font-mono">{r2Poisha}</td>
          </tr>
          <tr className="bg-emerald-50/50 font-bold text-emerald-900">
            <td className="p-2">{locale === "bn" ? "মোট (নির্ভুল যোগফল ✓)" : "Total (Exact Sum ✓)"}</td>
            <td className="p-2">{formatPoishaBDT(hostPoisha + r1Poisha + r2Poisha, locale)}</td>
            <td className="p-2 text-right font-mono">{hostPoisha + r1Poisha + r2Poisha}</td>
          </tr>
        </tbody>
      </table>
    </motion.section>
  );
});
