"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calculator, CheckCircle2, Receipt, Sparkles } from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  formatPoishaBDT,
  quoteMaxShare,
  splitTrip,
  takaToPoisha,
} from "@commutesync/core";
import type { A04VarietyConfig } from "./a04-catalog";

export const A04LivePreview = React.memo(function A04LivePreview({
  variety,
  onSelect,
}: {
  variety: A04VarietyConfig;
  onSelect?: (v: A04VarietyConfig) => void;
}) {
  const [tripCostTaka, setTripCostTaka] = useState(300);
  const [fromSeq, setFromSeq] = useState(0);
  const [toSeq, setToSeq] = useState(2);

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

  const split = useMemo(
    () =>
      splitTrip(tripCostPoisha, segments, [
        { userId: "full", fromSeq: 0, toSeq: 2 },
        { userId: "part", fromSeq: 1, toSeq: 2 },
      ]),
    [tripCostPoisha, segments]
  );

  const hostTaka = Math.round(split.hostShare / 100);
  const fullTaka = Math.round((split.shares[0]?.amountPoisha ?? 0) / 100);
  const partTaka = Math.round((split.shares[1]?.amountPoisha ?? 0) / 100);

  const chartData = useMemo(
    () => [
      { name: "Host", taka: hostTaka, color: "#0f766e" },
      { name: "Full Rider", taka: fullTaka, color: "#0284c7" },
      { name: "2nd Seg", taka: partTaka, color: "#f59e0b" },
    ],
    [hostTaka, fullTaka, partTaka]
  );

  const isDark = variety.theme === "dark";
  const shellClass = isDark
    ? "bg-slate-950 text-slate-100 border-slate-800"
    : variety.theme === "glass"
      ? "bg-gradient-to-br from-teal-50/80 via-white to-sky-50/70 text-slate-900 border-teal-200/80 backdrop-blur"
      : variety.theme === "warm"
        ? "bg-amber-50/70 text-stone-900 border-amber-200"
        : variety.theme === "contrast"
          ? "bg-white text-black border-2 border-slate-900"
          : "bg-white text-slate-900 border-slate-200";

  const cardClass = isDark
    ? "bg-slate-900 border-slate-800 text-slate-100"
    : variety.theme === "contrast"
      ? "bg-slate-50 border-2 border-slate-900 text-black"
      : "bg-slate-50/80 border-slate-200 text-slate-900";

  const renderVisualBody = () => {
    switch (variety.layoutMode) {
      case "proportional-bar": {
        const total = Math.max(1, hostTaka + fullTaka + partTaka);
        return (
          <div className="space-y-3">
            <div className="h-8 w-full rounded-xl overflow-hidden flex text-[11px] font-bold text-white shadow-inner">
              <div className="bg-teal-700 flex items-center justify-center" style={{ width: `${(hostTaka / total) * 100}%` }}>
                Host ৳{hostTaka}
              </div>
              <div className="bg-sky-600 flex items-center justify-center" style={{ width: `${(fullTaka / total) * 100}%` }}>
                Full ৳{fullTaka}
              </div>
              <div className="bg-amber-500 flex items-center justify-center" style={{ width: `${(partTaka / total) * 100}%` }}>
                2nd ৳{partTaka}
              </div>
            </div>
            <div className="text-xs opacity-75">
              মোট {formatPoishaBDT(tripCostPoisha, "bn")} = ৳{hostTaka} + ৳{fullTaka} + ৳{partTaka} (সর্বদা সমান)
            </div>
          </div>
        );
      }

      case "segment-matrix":
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className={`rounded-xl border p-3 ${cardClass}`}>
              <div className="font-bold">অংশ ০ (৪ কিমি · ৪০%)</div>
              <div className="text-[11px] opacity-75 mt-0.5">Host + Full Rider (২ জন)</div>
              <div className="mt-2 font-bold text-teal-600">
                মোট ৳{Math.round(tripCostTaka * 0.4)} → জনপ্রতি ৳{Math.round(tripCostTaka * 0.2)}
              </div>
            </div>
            <div className={`rounded-xl border p-3 ${cardClass}`}>
              <div className="font-bold">অংশ ১ (৬ কিমি · ৬০%)</div>
              <div className="text-[11px] opacity-75 mt-0.5">Host + Full + 2nd Seg (৩ জন)</div>
              <div className="mt-2 font-bold text-sky-600">
                মোট ৳{Math.round(tripCostTaka * 0.6)} → জনপ্রতি ৳{Math.round(tripCostTaka * 0.2)}
              </div>
            </div>
          </div>
        );

      case "donut-ring":
        return (
          <div className="flex flex-wrap items-center justify-center gap-6 py-2">
            <div
              className="h-28 w-28 rounded-full flex items-center justify-center"
              style={{
                background: "conic-gradient(#0f766e 0% 40%, #0284c7 40% 80%, #f59e0b 80% 100%)",
              }}
            >
              <div className={`h-16 w-16 rounded-full flex flex-col items-center justify-center text-xs font-bold ${isDark ? "bg-slate-950" : "bg-white"}`}>
                <span>৳{tripCostTaka}</span>
              </div>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-teal-700" /> Host: <b>৳{hostTaka}</b> (40%)</div>
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-sky-600" /> Full Rider: <b>৳{fullTaka}</b> (40%)</div>
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> 2nd Seg Rider: <b>৳{partTaka}</b> (20%)</div>
            </div>
          </div>
        );

      case "splitwise-receipt":
        return (
          <div className={`rounded-xl border border-dashed p-4 space-y-2 font-mono text-xs ${cardClass}`}>
            <div className="flex items-center justify-between border-b border-dashed pb-2">
              <span className="inline-flex items-center gap-1 font-bold"><Receipt className="h-3.5 w-3.5" /> COMMUTESYNC RECEIPT</span>
              <span>TOTAL ৳{tripCostTaka}</span>
            </div>
            <div className="flex justify-between"><span>Host Share (Driver)</span><b>৳{hostTaka}</b></div>
            <div className="flex justify-between"><span>Full-Path Rider (0→2)</span><b>৳{fullTaka}</b></div>
            <div className="flex justify-between"><span>Second-Segment Rider (1→2)</span><b>৳{partTaka}</b></div>
            <div className="flex justify-between border-t border-dashed pt-2 text-teal-600 font-bold">
              <span>Your Max Share (if solo)</span><span>{formatPoishaBDT(maxShare, "bn")}</span>
            </div>
          </div>
        );

      case "comparison-table":
        return (
          <div className="overflow-x-auto rounded-xl border border-slate-200/70">
            <table className="w-full text-left text-xs">
              <thead className={isDark ? "bg-slate-800" : "bg-slate-100"}>
                <tr>
                  <th className="px-3 py-2">Participant</th>
                  <th className="px-3 py-2">Segments</th>
                  <th className="px-3 py-2 text-right">Exact Poisha</th>
                  <th className="px-3 py-2 text-right">Amount (৳)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/40">
                <tr><td className="px-3 py-2 font-semibold">Host</td><td className="px-3 py-2">0 → 2</td><td className="px-3 py-2 text-right">{split.hostShare}</td><td className="px-3 py-2 text-right font-bold">৳{hostTaka}</td></tr>
                <tr><td className="px-3 py-2 font-semibold">Full Rider</td><td className="px-3 py-2">0 → 2</td><td className="px-3 py-2 text-right">{split.shares[0]?.amountPoisha}</td><td className="px-3 py-2 text-right font-bold">৳{fullTaka}</td></tr>
                <tr><td className="px-3 py-2 font-semibold">2nd Seg Rider</td><td className="px-3 py-2">1 → 2</td><td className="px-3 py-2 text-right">{split.shares[1]?.amountPoisha}</td><td className="px-3 py-2 text-right font-bold">৳{partTaka}</td></tr>
              </tbody>
            </table>
          </div>
        );

      case "bento-cards":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-teal-600/40 bg-teal-50/40 p-3.5">
              <div className="text-[11px] text-teal-800 font-semibold">Max Share (Before Booking)</div>
              <div className="text-xl font-bold text-teal-900 mt-1">{formatPoishaBDT(maxShare, "bn")}</div>
            </div>
            <div className={`rounded-xl border p-3.5 ${cardClass}`}>
              <div className="text-[11px] opacity-75">With 2 Riders (Full)</div>
              <div className="text-xl font-bold mt-1">৳{fullTaka}</div>
            </div>
            <div className={`rounded-xl border p-3.5 ${cardClass}`}>
              <div className="text-[11px] opacity-75">2nd Segment Only</div>
              <div className="text-xl font-bold mt-1">৳{partTaka}</div>
            </div>
          </div>
        );

      case "waterfall-steps":
        return (
          <div className="space-y-2 text-xs">
            <div className={`rounded-lg border px-3 py-2 flex justify-between ${cardClass}`}><span>১. মোট ট্রিপ খরচ (৪ কিমি + ৬ কিমি)</span><b>৳{tripCostTaka}</b></div>
            <div className={`rounded-lg border px-3 py-2 flex justify-between ${cardClass}`}><span>২. হোস্ট ও পুরো পথের যাত্রী</span><b>৳{hostTaka} + ৳{fullTaka}</b></div>
            <div className={`rounded-lg border px-3 py-2 flex justify-between ${cardClass}`}><span>৩. ২য় অংশের যাত্রী (৪০% পথ বাদ)</span><b>৳{partTaka}</b></div>
          </div>
        );

      case "slider-gauge":
        return (
          <div className={`rounded-xl border p-4 space-y-2 text-xs ${cardClass}`}>
            <div className="flex justify-between font-semibold">
              <span>ট্রিপ খরচ স্লাইডার: ৳{tripCostTaka}</span>
              <span className="text-teal-700">Max Share: {formatPoishaBDT(maxShare, "bn")}</span>
            </div>
            <input
              type="range"
              min={100}
              max={600}
              step={10}
              value={tripCostTaka}
              onChange={(e) => setTripCostTaka(Number(e.target.value))}
              className="w-full accent-teal-700"
            />
          </div>
        );

      case "mobile-pill-dock":
        return (
          <div className={`rounded-2xl border p-3 flex flex-wrap items-center justify-between gap-2 text-xs ${cardClass}`}>
            <span className="px-2.5 py-1 rounded-full bg-teal-700 text-white font-bold">Max: {formatPoishaBDT(maxShare, "bn")}</span>
            <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 font-semibold">Host ৳{hostTaka}</span>
            <span className="px-2.5 py-1 rounded-full bg-sky-100 text-sky-900 font-semibold">Full ৳{fullTaka}</span>
            <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-semibold">2nd ৳{partTaka}</span>
          </div>
        );

      default:
        return (
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 14, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="taka" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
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
      className={`rounded-2xl border p-5 shadow-sm space-y-4 ${shellClass}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-[11px] font-bold">
            <Sparkles className="h-3 w-3" />
            {variety.code}
          </span>
          <span className="ml-2 text-sm font-bold">
            {variety.nameBn} — {variety.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-200/80 text-slate-800 font-medium">
            {variety.stack}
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

      <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
        {variety.description}
      </p>

      {/* Live Controls */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <label className="inline-flex items-center gap-1.5">
          <Calculator className="h-3.5 w-3.5 text-teal-600" />
          <span>খরচ (৳):</span>
          <input
            type="number"
            min={50}
            max={2000}
            value={tripCostTaka}
            onChange={(e) => setTripCostTaka(Math.max(50, Number(e.target.value)))}
            className="w-20 rounded-lg border border-slate-300 bg-white text-slate-900 px-2 py-1"
          />
        </label>
        <select
          value={fromSeq}
          onChange={(e) => {
            const v = Number(e.target.value);
            setFromSeq(v);
            if (toSeq <= v) setToSeq(v + 1);
          }}
          className="rounded-lg border border-slate-300 bg-white text-slate-900 px-2 py-1"
        >
          <option value={0}>From: Seg 0 (4km)</option>
          <option value={1}>From: Seg 1 (6km)</option>
        </select>
        <select
          value={toSeq}
          onChange={(e) => setToSeq(Number(e.target.value))}
          className="rounded-lg border border-slate-300 bg-white text-slate-900 px-2 py-1"
        >
          {fromSeq < 1 && <option value={1}>To: End Seg 0</option>}
          <option value={2}>To: End (10km)</option>
        </select>
      </div>

      {renderVisualBody()}
    </motion.div>
  );
});
