"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  BellRing,
  CheckCircle2,
  Clock,
  Compass,
  Footprints,
  MapPin,
  Search,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import type { A03VarietyConfig } from "./a03-catalog";

const MOCK_MATCHES = [
  {
    id: "r1",
    host: "Tanvir Ahmed",
    route: "কুড়িল → মালিবাগ (প্রগতি সরণি)",
    depart: "08:02 AM",
    arrive: "08:28 AM",
    walkM: 120,
    diffMin: 2,
    rel: 0.95,
    score: 94,
    cost: "৳120",
    tier: "Strong",
  },
  {
    id: "r2",
    host: "Nadia Rahman",
    route: "কুড়িল → মালিবাগ (মহিলা রাইড)",
    depart: "08:08 AM",
    arrive: "08:35 AM",
    walkM: 250,
    diffMin: 8,
    rel: 0.85,
    score: 79,
    cost: "৳135",
    tier: "Good",
  },
  {
    id: "r3",
    host: "Fahim Hasan",
    route: "কুড়িল → মালিবাগ (এক্সপ্রেস)",
    depart: "08:14 AM",
    arrive: "08:40 AM",
    walkM: 420,
    diffMin: 14,
    rel: 0.8,
    score: 61,
    cost: "৳110",
    tier: "Fair",
  },
];

export const A03LivePreview = React.memo(function A03LivePreview({
  variety,
  onSelect,
}: {
  variety: A03VarietyConfig;
  onSelect?: (v: A03VarietyConfig) => void;
}) {
  const [showEmpty, setShowEmpty] = useState(Boolean(variety.defaultEmpty));
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    setShowEmpty(Boolean(variety.defaultEmpty));
  }, [variety.code, variety.defaultEmpty]);

  const isDark = variety.theme === "dark";
  const shellClass = isDark
    ? "bg-slate-950 text-slate-100 border-slate-800"
    : variety.theme === "glass"
      ? "bg-gradient-to-br from-teal-50/80 via-white to-indigo-50/70 text-slate-900 border-teal-200/80 backdrop-blur"
      : variety.theme === "warm"
        ? "bg-amber-50/70 text-stone-900 border-amber-200"
        : variety.theme === "contrast"
          ? "bg-white text-black border-2 border-slate-900"
          : "bg-white text-slate-900 border-slate-200";

  const cardClass = isDark
    ? "bg-slate-900 border-slate-800 text-slate-100"
    : variety.theme === "contrast"
      ? "bg-slate-50 border-2 border-slate-900 text-black"
      : "bg-slate-50/70 border-slate-200 text-slate-900";

  const renderEmptyState = () => (
    <div
      className={`rounded-2xl border-2 border-dashed p-5 text-center space-y-3 ${
        isDark ? "border-slate-700 bg-slate-900/60" : "border-slate-300 bg-slate-50/80"
      }`}
    >
      <div className="text-xs font-semibold">
        কোনো ম্যাচিং রাইড পাওয়া যায়নি — আপনি নিচের রিকভারি অপশন ব্যবহার করতে পারেন:
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-600 bg-white px-3 py-1.5 font-semibold text-teal-800"
        >
          <BellRing className="h-3.5 w-3.5" /> পেলে জানাব (Notify)
        </button>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-3 py-1.5 font-semibold text-white"
        >
          <Users className="h-3.5 w-3.5" /> Demand Pool-এ যোগ দিন
        </button>
      </div>
    </div>
  );

  const renderMatches = () => {
    if (showEmpty) return renderEmptyState();

    switch (variety.layoutMode) {
      case "flight-cards":
        return (
          <div className="space-y-3 pt-2">
            {MOCK_MATCHES.map((m) => (
              <div key={m.id} className={`relative rounded-2xl border p-4 flex flex-wrap items-center justify-between gap-3 ${cardClass}`}>
                <span className="absolute -top-2.5 left-4 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold text-white shadow">
                  <Zap className="h-3 w-3" /> {m.score}% Match
                </span>
                <div className="pt-1">
                  <div className="text-xs font-bold">{m.host}</div>
                  <div className="text-[11px] opacity-75">{m.route}</div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-semibold">{m.depart}</span>
                  <div className="w-20 h-0.5 bg-teal-600/40 relative flex justify-between items-center">
                    <span className="h-2 w-2 rounded-full bg-teal-600" />
                    <span className="h-2 w-2 rounded-full bg-teal-600" />
                  </div>
                  <span className="font-semibold">{m.arrive}</span>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded bg-teal-500/15 text-teal-700 font-semibold">{m.walkM}m walk</span>
                  <span className="font-bold text-sm">{m.cost}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case "rank-bars":
        return (
          <div className="space-y-2.5">
            {MOCK_MATCHES.map((m) => (
              <div key={m.id} className={`rounded-xl border p-3 flex items-center gap-4 ${cardClass}`}>
                <div className="w-28 shrink-0 space-y-1">
                  <div className="flex justify-between text-[11px] font-bold">
                    <span>Score</span>
                    <span>{m.score}/100</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div className="h-full bg-teal-600 rounded-full" style={{ width: `${m.score}%` }} />
                  </div>
                </div>
                <div className="flex-1 text-xs">
                  <div className="font-bold">{m.host} · {m.depart}</div>
                  <div className="text-[11px] opacity-75">{m.walkM} মিটার হাঁটা, {m.diffMin} মিনিট পার্থক্য</div>
                </div>
                <span className="text-xs font-bold text-teal-600">{m.cost}</span>
              </div>
            ))}
          </div>
        );

      case "radial-gauge":
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MOCK_MATCHES.map((m) => (
              <div key={m.id} className={`rounded-xl border p-3.5 flex items-center gap-3 ${cardClass}`}>
                <div className="relative h-12 w-12 shrink-0 flex items-center justify-center rounded-full border-4 border-teal-600 text-xs font-bold">
                  {m.score}%
                </div>
                <div className="text-xs min-w-0">
                  <div className="font-bold truncate">{m.host}</div>
                  <div className="text-[11px] opacity-75">{m.walkM}m · +{m.diffMin}m</div>
                  <div className="font-semibold text-teal-600 mt-0.5">{m.cost}</div>
                </div>
              </div>
            ))}
          </div>
        );

      case "spotlight-compare":
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-5 rounded-xl border-2 border-teal-600 bg-teal-50/40 p-4 space-y-2 text-xs">
              <span className="px-2 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-bold">
                #1 Best Match ({MOCK_MATCHES[0].score}%)
              </span>
              <div className="text-sm font-bold text-slate-900">{MOCK_MATCHES[0].host}</div>
              <div className="text-slate-600">{MOCK_MATCHES[0].walkM}m walk • {MOCK_MATCHES[0].diffMin} min diff</div>
              <div className="text-base font-bold text-teal-800">{MOCK_MATCHES[0].cost}</div>
            </div>
            <div className="md:col-span-7 space-y-2">
              {MOCK_MATCHES.slice(1).map((m) => (
                <div key={m.id} className={`rounded-xl border p-3 flex items-center justify-between text-xs ${cardClass}`}>
                  <div>
                    <div className="font-bold">{m.host}</div>
                    <div className="text-[11px] opacity-75">{m.walkM}m walk · +{m.diffMin}m</div>
                  </div>
                  <span className="font-bold text-teal-600">Score {m.score} · {m.cost}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case "kanban-tiers":
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            {(["Strong (90+)", "Good (75–89)", "Fair (<75)"] as const).map((col, idx) => {
              const m = MOCK_MATCHES[idx];
              return (
                <div key={col} className={`rounded-xl border p-3 space-y-2 ${cardClass}`}>
                  <div className="font-bold text-[11px] uppercase tracking-wide opacity-75">{col}</div>
                  <div className={`rounded-lg border p-2.5 ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
                    <div className="font-bold">{m.host}</div>
                    <div className="text-[11px] opacity-75">{m.walkM}m · {m.diffMin}m diff</div>
                    <div className="mt-1 font-bold text-teal-600">{m.score}% · {m.cost}</div>
                  </div>
                </div>
              );
            })}
          </div>
        );

      case "data-table":
        return (
          <div className="overflow-x-auto rounded-xl border border-slate-200/70">
            <table className="w-full text-left text-xs">
              <thead className={isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-700"}>
                <tr>
                  <th className="px-3 py-2">Host</th>
                  <th className="px-3 py-2">Depart</th>
                  <th className="px-3 py-2">Walk / Diff</th>
                  <th className="px-3 py-2">Score</th>
                  <th className="px-3 py-2 text-right">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/40">
                {MOCK_MATCHES.map((m) => (
                  <tr key={m.id}>
                    <td className="px-3 py-2 font-semibold">{m.host}</td>
                    <td className="px-3 py-2">{m.depart}</td>
                    <td className="px-3 py-2">{m.walkM}m / +{m.diffMin}m</td>
                    <td className="px-3 py-2 font-bold text-teal-600">{m.score}</td>
                    <td className="px-3 py-2 text-right font-bold">{m.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "split-map-list":
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-7 space-y-2">
              {MOCK_MATCHES.map((m) => (
                <div key={m.id} className={`rounded-xl border p-2.5 flex items-center justify-between text-xs ${cardClass}`}>
                  <div>
                    <div className="font-bold">{m.host}</div>
                    <div className="text-[11px] opacity-75">{m.walkM}m walk · {m.diffMin}m diff</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-teal-600 text-white font-bold">{m.score}%</span>
                </div>
              ))}
            </div>
            <div className={`md:col-span-5 rounded-xl border p-3 flex flex-col justify-between min-h-[150px] ${cardClass}`}>
              <span className="text-[11px] font-semibold inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-teal-600" /> Corridor Overlap Map
              </span>
              <svg viewBox="0 0 100 50" className="w-full h-24">
                <line x1="10" y1="35" x2="90" y2="15" stroke="#0f766e" strokeWidth="3" strokeDasharray="4 2" />
                <circle cx="10" cy="35" r="4" fill="#0f766e" />
                <circle cx="50" cy="25" r="4" fill="#dc2626" />
                <circle cx="90" cy="15" r="4" fill="#0f766e" />
              </svg>
              <span className="text-[10px] opacity-70">Reverse routes automatically excluded</span>
            </div>
          </div>
        );

      case "bento-grid":
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {MOCK_MATCHES.map((m, idx) => (
              <div
                key={m.id}
                className={`rounded-xl border p-3.5 space-y-1.5 text-xs ${
                  idx === 0 ? "md:col-span-2 border-teal-600/50 bg-teal-50/40" : cardClass
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold">{m.host}</span>
                  <span className="px-2 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-bold">{m.score} pts</span>
                </div>
                <div className="text-[11px] opacity-75">{m.route}</div>
                <div className="flex gap-3 text-[11px] pt-1">
                  <span className="inline-flex items-center gap-1"><Footprints className="h-3 w-3" /> {m.walkM}m</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> +{m.diffMin}m</span>
                  <span className="ml-auto font-bold text-teal-700">{m.cost}</span>
                </div>
              </div>
            ))}
          </div>
        );

      case "timeline-rail":
        return (
          <div className="relative pl-5 space-y-3 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-teal-600/30">
            {MOCK_MATCHES.map((m) => (
              <div key={m.id} className={`relative rounded-xl border p-3 flex items-center justify-between text-xs ${cardClass}`}>
                <span className="absolute -left-4 h-3 w-3 rounded-full bg-teal-600 ring-2 ring-white" />
                <div>
                  <span className="font-bold">{m.depart}</span> · {m.host}
                  <div className="text-[11px] opacity-75">{m.walkM}m walk, {m.diffMin}m diff</div>
                </div>
                <span className="font-bold text-teal-600">Score {m.score}</span>
              </div>
            ))}
          </div>
        );

      case "mobile-deck":
        return (
          <div className="flex gap-3 overflow-x-auto pb-1">
            {MOCK_MATCHES.map((m) => (
              <div key={m.id} className={`shrink-0 w-60 rounded-2xl border p-3.5 space-y-2 text-xs ${cardClass}`}>
                <div className="flex justify-between items-center">
                  <span className="font-bold">{m.host}</span>
                  <span className="px-2 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-bold">{m.score}%</span>
                </div>
                <div className="text-[11px] opacity-75">{m.depart} · {m.walkM}m walk</div>
                <div className="font-bold text-sm text-teal-700">{m.cost}</div>
              </div>
            ))}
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
          <button
            type="button"
            onClick={() => setShowEmpty((e) => !e)}
            className="rounded-lg border border-slate-300 bg-white/90 text-slate-800 px-2.5 py-1 text-[11px] font-medium hover:bg-slate-100"
          >
            {showEmpty ? "Show Matches" : "Preview Empty State"}
          </button>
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

      {/* Search Bar */}
      <div className={`rounded-xl border p-2.5 grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs ${cardClass}`}>
        <div className="rounded-lg border border-slate-200/60 bg-white/80 text-slate-800 px-2.5 py-1.5 flex items-center gap-1.5">
          <Compass className="h-3.5 w-3.5 text-teal-700" /> কুড়িল (Kuril)
        </div>
        <div className="rounded-lg border border-slate-200/60 bg-white/80 text-slate-800 px-2.5 py-1.5">
          মালিবাগ (Malibag)
        </div>
        <div className="rounded-lg border border-slate-200/60 bg-white/80 text-slate-800 px-2.5 py-1.5">
          08:00 AM (±15m)
        </div>
        <div className="rounded-lg border border-slate-200/60 bg-white/80 text-slate-800 px-2.5 py-1.5">
          Max Walk: 500m
        </div>
        <button
          type="button"
          onClick={() => {
            setSearching(true);
            setTimeout(() => setSearching(false), 450);
          }}
          className="col-span-2 sm:col-span-1 rounded-lg bg-teal-700 text-white font-semibold py-1.5 px-3 inline-flex items-center justify-center gap-1"
        >
          <Search className="h-3.5 w-3.5" />
          {searching ? "খোঁজা হচ্ছে..." : "ম্যাচ খুঁজুন"}
        </button>
      </div>

      {renderMatches()}
    </motion.div>
  );
});
