"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";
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

  const hostTaka = Math.round(exampleSplit.hostShare / 100);
  const fullTaka = Math.round((exampleSplit.shares[0]?.amountPoisha ?? 0) / 100);
  const partTaka = Math.round((exampleSplit.shares[1]?.amountPoisha ?? 0) / 100);
  const totalTaka = Math.max(1, hostTaka + fullTaka + partTaka);

  const hostPct = Math.round((hostTaka / totalTaka) * 100);
  const fullPct = Math.round((fullTaka / totalTaka) * 100);
  const partPct = Math.max(0, 100 - hostPct - fullPct);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Calculator className="h-4 w-4 text-teal-700" />
            {locale === "bn"
              ? "বুকিংয়ের আগে সর্বোচ্চ ভাগের হিসাব (A-04)"
              : "Pre-Booking Max Share Estimator (A-04)"}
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

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 space-y-2.5 text-xs">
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
          <div className="grid grid-cols-2 gap-2">
            <select
              value={fromSeq}
              onChange={(e) => {
                const v = Number(e.target.value);
                setFromSeq(v);
                if (toSeq <= v) setToSeq(v + 1);
              }}
              className="rounded-xl border border-slate-200 px-3 py-2"
            >
              <option value={0}>{locale === "bn" ? "শুরু: অংশ ০ (৪ কিমি)" : "From: Seg 0 (4km)"}</option>
              <option value={1}>{locale === "bn" ? "শুরু: অংশ ১ (৬ কিমি)" : "From: Seg 1 (6km)"}</option>
            </select>
            <select
              value={toSeq}
              onChange={(e) => setToSeq(Number(e.target.value))}
              className="rounded-xl border border-slate-200 px-3 py-2"
            >
              {fromSeq < 1 && <option value={1}>{locale === "bn" ? "নামা: ১ম অংশ শেষ" : "To: End Seg 0"}</option>}
              <option value={2}>{locale === "bn" ? "নামা: গন্তব্য (মোট ১০ কিমি)" : "To: End (10km)"}</option>
            </select>
          </div>
        </div>

        {/* C-011 SVG Donut Share Ring */}
        <div className="md:col-span-6 flex flex-wrap items-center justify-center gap-5 py-1">
          <div
            className="h-28 w-28 rounded-full flex items-center justify-center shadow-inner"
            style={{
              background: `conic-gradient(#0f766e 0% ${hostPct}%, #0284c7 ${hostPct}% ${
                hostPct + fullPct
              }%, #f59e0b ${hostPct + fullPct}% 100%)`,
            }}
          >
            <div className="h-16 w-16 rounded-full bg-white flex flex-col items-center justify-center text-xs font-bold text-slate-900 shadow-sm">
              <span>{formatPoishaBDT(tripCostPoisha, locale)}</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-700" />
              <span>
                {locale === "bn" ? "হোস্ট:" : "Host:"} <b>{formatPoishaBDT(exampleSplit.hostShare, locale)}</b> ({hostPct}%)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-600" />
              <span>
                {locale === "bn" ? "পুরো পথ:" : "Full Rider:"} <b>{formatPoishaBDT(exampleSplit.shares[0]?.amountPoisha ?? 0, locale)}</b> ({fullPct}%)
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span>
                {locale === "bn" ? "২য় অংশ:" : "2nd Seg Rider:"} <b>{formatPoishaBDT(exampleSplit.shares[1]?.amountPoisha ?? 0, locale)}</b> ({partPct}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
});
