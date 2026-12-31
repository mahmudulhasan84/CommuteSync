"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  MapPin,
  Search,
  Send,
  Sparkles,
} from "lucide-react";
import type { A01VarietyConfig } from "./types-catalog";

const PILOT_STOPS = [
  { id: "kuril", nameEn: "Kuril", nameBn: "কুড়িল", km: "0.0 km", x: 14, y: 22, needsCheck: true },
  { id: "bashundhara", nameEn: "Bashundhara", nameBn: "বসুন্ধরা", km: "1.1 km", x: 24, y: 30, needsCheck: true },
  { id: "nadda", nameEn: "Nadda", nameBn: "নদ্দা", km: "2.0 km", x: 34, y: 38, needsCheck: true },
  { id: "notun-bazar", nameEn: "Notun Bazar", nameBn: "নতুন বাজার", km: "3.0 km", x: 44, y: 45, needsCheck: true },
  { id: "shahjadpur", nameEn: "Shahjadpur", nameBn: "শাহজাদপুর", km: "3.9 km", x: 52, y: 52, needsCheck: true },
  { id: "uttar-badda", nameEn: "Uttar Badda", nameBn: "উত্তর বাড্ডা", km: "4.8 km", x: 61, y: 59, needsCheck: true },
  { id: "badda-link", nameEn: "Badda Link", nameBn: "বাড্ডা লিংক", km: "5.5 km", x: 70, y: 66, needsCheck: true },
  { id: "merul-badda", nameEn: "Merul Badda", nameBn: "মেরুল বাড্ডা", km: "6.4 km", x: 78, y: 73, needsCheck: true },
  { id: "rampura", nameEn: "Rampura", nameBn: "রামপুরা ব্রিজ", km: "7.3 km", x: 84, y: 80, needsCheck: true },
  { id: "malibag", nameEn: "Malibag", nameBn: "মালিবাগ", km: "9.3 km", x: 90, y: 87, needsCheck: true },
];

export const A01LivePreview = React.memo(function A01LivePreview({
  variety,
  onSelectForProd,
}: {
  variety: A01VarietyConfig;
  onSelectForProd?: (v: A01VarietyConfig) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(3);
  const [direction, setDirection] = useState<"TO" | "FROM">("TO");
  const [search, setSearch] = useState("");
  const [pinging, setPinging] = useState(false);

  const stops = useMemo(() => {
    const base = direction === "TO" ? PILOT_STOPS : [...PILOT_STOPS].reverse();
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(
      (s) => s.nameEn.toLowerCase().includes(q) || s.nameBn.includes(search)
    );
  }, [direction, search]);

  const isDark = variety.basemap === "dark" || variety.basemap === "blueprint";
  const bgMapClass =
    variety.basemap === "dark"
      ? "bg-slate-950 text-slate-100 border-slate-800"
      : variety.basemap === "blueprint"
        ? "bg-[#0a192f] text-cyan-100 border-cyan-900"
        : variety.basemap === "satellite"
          ? "bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 text-white border-emerald-800"
          : variety.basemap === "warm"
            ? "bg-amber-50/70 text-stone-900 border-amber-200"
            : variety.basemap === "metro-svg"
              ? "bg-white text-slate-900 border-slate-200"
              : "bg-gradient-to-br from-slate-50 via-teal-50/30 to-sky-50 text-slate-900 border-slate-200";

  const lineStroke =
    variety.routeStyle === "neon"
      ? "#22d3ee"
      : variety.basemap === "dark"
        ? "#14b8a6"
        : "#0f766e";

  const mapCanvas = (
    <div className={`relative rounded-xl border p-4 overflow-hidden min-h-[250px] flex flex-col justify-between ${bgMapClass}`}>
      {/* Grid / Map Texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            variety.basemap === "metro-svg"
              ? "none"
              : "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* Top HUD */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/10 backdrop-blur px-2.5 py-1 text-[11px] font-semibold">
          <MapPin className="h-3.5 w-3.5" />
          {direction === "TO" ? "Kuril → Malibag" : "Malibag → Kuril"}
        </span>

        {variety.hudStyle === "telemetry" ? (
          <span className="rounded-lg bg-slate-900/80 text-emerald-300 backdrop-blur px-2.5 py-1 text-[11px] font-mono">
            pg-boss: ONLINE • 12ms
          </span>
        ) : variety.hudStyle === "terminal" ? (
          <span className="rounded bg-black text-lime-400 px-2 py-0.5 text-[10px] font-mono">
            $ worker:healthy [3x retry]
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 text-[11px] font-medium">
            <Activity className="h-3 w-3" /> Worker Online
          </span>
        )}
      </div>

      {/* SVG Route & Pins */}
      <svg viewBox="0 0 100 100" className="relative z-10 w-full h-44 my-1">
        {variety.routeStyle === "parallel" && (
          <line
            x1="12"
            y1="26"
            x2="88"
            y2="91"
            stroke="#94a3b8"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
        )}
        {variety.routeStyle === "arc" ? (
          <path
            d="M 14 22 Q 62 18 90 87"
            fill="none"
            stroke={lineStroke}
            strokeWidth="2.2"
          />
        ) : (
          <motion.polyline
            initial={{ pathLength: 0.2 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6 }}
            points={PILOT_STOPS.map((s) => `${s.x},${s.y}`).join(" ")}
            fill="none"
            stroke={lineStroke}
            strokeWidth={variety.basemap === "metro-svg" ? "3.2" : "2"}
            strokeDasharray={variety.routeStyle === "dashed-flow" ? "3 2" : undefined}
          />
        )}

        {PILOT_STOPS.map((stop, idx) => {
          const isSelected = idx === selectedIdx;
          const pinColor = isSelected
            ? "#dc2626"
            : variety.markerStyle === "warning"
              ? "#d97706"
              : lineStroke;
          return (
            <g
              key={stop.id}
              onClick={() => setSelectedIdx(idx)}
              className="cursor-pointer"
            >
              {isSelected && variety.markerStyle === "pulse" && (
                <circle cx={stop.x} cy={stop.y} r="5.5" fill="#dc2626" opacity="0.25" />
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={isSelected ? "3.6" : "2.4"}
                fill={pinColor}
                stroke="#ffffff"
                strokeWidth="0.9"
              />
              {variety.markerStyle === "numbered" && (
                <text
                  x={stop.x + 3.2}
                  y={stop.y - 1.5}
                  fontSize="3.4"
                  fill="currentColor"
                  fontWeight="700"
                >
                  {idx + 1}
                </text>
              )}
              {(isSelected || variety.markerStyle === "pill") && (
                <text
                  x={stop.x + 3.5}
                  y={stop.y + 1.5}
                  fontSize="3.6"
                  fill="currentColor"
                  fontWeight="600"
                >
                  {stop.nameEn}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Bottom Selected Pin Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-lg bg-white/85 dark:bg-slate-900/80 text-slate-900 dark:text-slate-100 backdrop-blur px-3 py-1.5 text-xs border border-black/10">
        <div>
          <span className="font-semibold">
            {PILOT_STOPS[selectedIdx]?.nameBn} ({PILOT_STOPS[selectedIdx]?.nameEn})
          </span>
          <span className="ml-2 text-[11px] text-amber-700 inline-flex items-center gap-0.5">
            <AlertTriangle className="h-3 w-3" /> needsCheck
          </span>
        </div>
        <span className="text-[11px] font-medium text-teal-700">
          {PILOT_STOPS[selectedIdx]?.km}
        </span>
      </div>
    </div>
  );

  const stopControls = (
    <div className="rounded-xl border border-slate-200 bg-white p-3.5 flex flex-col justify-between gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="relative flex-1">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stop..."
            className="w-full rounded-lg border border-slate-200 pl-8 pr-2.5 py-1.5 text-xs"
          />
        </div>
        <button
          type="button"
          onClick={() => setDirection((d) => (d === "TO" ? "FROM" : "TO"))}
          className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-teal-800"
        >
          <ArrowLeftRight className="h-3 w-3" />
          {direction}
        </button>
      </div>

      <div className="max-h-40 overflow-y-auto divide-y divide-slate-100 text-xs">
        {stops.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSelectedIdx(PILOT_STOPS.findIndex((p) => p.id === s.id))}
            className={`w-full text-left px-2.5 py-1.5 flex items-center justify-between hover:bg-slate-50 ${
              PILOT_STOPS[selectedIdx]?.id === s.id ? "bg-teal-50 font-semibold text-teal-900" : ""
            }`}
          >
            <span>
              {s.nameBn} · {s.nameEn}
            </span>
            <span className="text-[11px] text-slate-400">{s.km}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
        <button
          type="button"
          onClick={() => {
            setPinging(true);
            setTimeout(() => setPinging(false), 700);
          }}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-[11px] font-medium text-white"
        >
          <Send className="h-3 w-3" />
          {pinging ? "Queuing..." : "Send Test Job"}
        </button>
        {onSelectForProd && (
          <button
            type="button"
            onClick={() => onSelectForProd(variety)}
            className="inline-flex items-center gap-1 rounded-lg border border-teal-600 px-3 py-1.5 text-[11px] font-semibold text-teal-700 hover:bg-teal-50"
          >
            <CheckCircle2 className="h-3 w-3" />
            Select {variety.code}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0.7, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl border p-4 shadow-sm space-y-3 ${
        isDark ? "bg-slate-900/5 border-slate-300" : "bg-white border-slate-200"
      }`}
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
        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
          {variety.stack}
        </span>
      </div>
      <p className="text-xs text-slate-600">{variety.description}</p>

      {variety.layout === "split-right" ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5">{stopControls}</div>
          <div className="md:col-span-7">{mapCanvas}</div>
        </div>
      ) : variety.layout === "bottom-sheet" || variety.layout === "compact" ? (
        <div className="space-y-3">
          {mapCanvas}
          {stopControls}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7">{mapCanvas}</div>
          <div className="md:col-span-5">{stopControls}</div>
        </div>
      )}
    </motion.div>
  );
});
