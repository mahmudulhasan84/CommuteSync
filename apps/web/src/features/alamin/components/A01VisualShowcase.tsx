"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Navigation,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Users,
  Compass,
  Layers,
  Search,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { DhakaCorridorMap, type MapStopPoint } from "./DhakaCorridorMap";

const PILOT_CORRIDORS: Record<
  string,
  { nameEn: string; nameBn: string; activeHosts: number; stops: MapStopPoint[] }
> = {
  "uttara-motijheel": {
    nameEn: "Uttara — Banani — Motijheel",
    nameBn: "উত্তরা — বনানী — মতিঝিল",
    activeHosts: 14,
    stops: [
      { id: "uttara-s7", nameEn: "Uttara Sector 7", nameBn: "উত্তরা সেক্টর ৭", landmarkEn: "House Building", lat: 23.8759, lng: 90.3996, kmFromStart: 0 },
      { id: "airport", nameEn: "Airport", nameBn: "এয়ারপোর্ট", landmarkEn: "Terminal 1 Gate", lat: 23.8433, lng: 90.4029, kmFromStart: 4.1 },
      { id: "banani", nameEn: "Banani", nameBn: "বনানী", landmarkEn: "Kamal Ataturk Ave", lat: 23.7937, lng: 90.4066, kmFromStart: 10.6 },
      { id: "gulshan-1", nameEn: "Gulshan 1", nameBn: "গুলশান ১", landmarkEn: "DCC Market", lat: 23.7809, lng: 90.4161, kmFromStart: 13.8 },
      { id: "motijheel", nameEn: "Motijheel", nameBn: "মতিঝিল", landmarkEn: "Shapla Chattar", lat: 23.733, lng: 90.4172, kmFromStart: 22.4 },
    ],
  },
  "mirpur-buet": {
    nameEn: "Mirpur 10 — Farmgate — BUET",
    nameBn: "মিরপুর ১০ — ফার্মগেট — বুয়েট",
    activeHosts: 11,
    stops: [
      { id: "mirpur-10", nameEn: "Mirpur 10", nameBn: "মিরপুর ১০", landmarkEn: "Metro Station", lat: 23.8069, lng: 90.3687, kmFromStart: 0 },
      { id: "agargaon", nameEn: "Agargaon", nameBn: "আগারগাঁও", landmarkEn: "IDB Bhaban", lat: 23.7786, lng: 90.3797, kmFromStart: 4.2 },
      { id: "farmgate", nameEn: "Farmgate", nameBn: "ফার্মগেট", landmarkEn: "Ananda Cinema", lat: 23.7572, lng: 90.39, kmFromStart: 7.4 },
      { id: "shahbagh", nameEn: "Shahbagh", nameBn: "শাহবাগ", landmarkEn: "National Museum", lat: 23.7389, lng: 90.3958, kmFromStart: 10.1 },
      { id: "buet", nameEn: "BUET Campus", nameBn: "বুয়েট ক্যাম্পাস", landmarkEn: "Palashi Gate", lat: 23.7266, lng: 90.3927, kmFromStart: 12.2 },
    ],
  },
};

type DesignOption = "option-a" | "option-b" | "option-c";

export function A01VisualShowcase() {
  const { locale } = useLanguage();
  const [activeOption, setActiveOption] = useState<DesignOption>("option-a");
  const [corridorKey, setCorridorKey] = useState<string>("mirpur-buet");
  const [fromId, setFromId] = useState<string>("mirpur-10");
  const [toId, setToId] = useState<string>("buet");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChoice, setSelectedChoice] = useState<DesignOption | null>(null);

  const corridor = PILOT_CORRIDORS[corridorKey];
  const stops = corridor.stops;

  const handleCorridorChange = (key: string) => {
    setCorridorKey(key);
    const list = PILOT_CORRIDORS[key].stops;
    setFromId(list[0].id);
    setToId(list[list.length - 1].id);
  };

  const handleMapStopClick = (stopId: string) => {
    const clickedIdx = stops.findIndex((s) => s.id === stopId);
    const fromIdx = stops.findIndex((s) => s.id === fromId);
    if (clickedIdx <= fromIdx) {
      setFromId(stopId);
    } else {
      setToId(stopId);
    }
  };

  const fromStop = stops.find((s) => s.id === fromId) ?? stops[0];
  const toStop = stops.find((s) => s.id === toId) ?? stops[stops.length - 1];
  const distanceKm = Math.max(0, Number((toStop.kmFromStart - fromStop.kmFromStart).toFixed(1)));

  const filteredStops = stops.filter((s) =>
    `${s.nameEn} ${s.nameBn} ${s.landmarkEn}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const options = [
    {
      id: "option-a" as const,
      title: locale === "en" ? "Option A: Split Glassmorphic Map" : "অপশন A: স্প্লিট গ্লাসমরফিক ম্যাপ",
      tag: "Uber / Citymapper Style",
    },
    {
      id: "option-b" as const,
      title: locale === "en" ? "Option B: Kinetic Metro Timeline" : "অপশন B: কাইনেটিক মেট্রো টাইমলাইন",
      tag: "BlaBlaCar / Linear Style",
    },
    {
      id: "option-c" as const,
      title: locale === "en" ? "Option C: Bento Corridor Explorer" : "অপশন C: বেন্টো করিডোর এক্সপ্লোরার",
      tag: "Vercel / Modern SaaS Style",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mt-8 rounded-3xl border border-line-strong bg-surface p-6 shadow-sm"
    >
      {/* Header & Option Selector */}
      <div className="flex flex-col gap-4 border-b border-line pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-3 py-1 text-xs font-semibold text-emerald-dark">
            <Sparkles className="h-3.5 w-3.5" />
            <span>A-01 Visual Design Preview · Alamin</span>
          </div>
          <h2 className="mt-2 text-xl font-bold text-ink">
            {locale === "en"
              ? "Interactive Stop Picker & Corridor Map — Choose Your Style"
              : "ইন্টারঅ্যাক্টিভ স্টপ পিকার ও করিডোর ম্যাপ — আপনার পছন্দের ডিজাইন বেছে নিন"}
          </h2>
        </div>

        {/* Corridor Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {Object.entries(PILOT_CORRIDORS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleCorridorChange(key)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                corridorKey === key
                  ? "bg-ink text-white shadow-sm"
                  : "border border-line bg-canvas text-ink-secondary hover:border-line-strong"
              }`}
            >
              {locale === "en" ? item.nameEn : item.nameBn}
            </button>
          ))}
        </div>
      </div>

      {/* Animated Tab Switcher */}
      <div className="mt-5 flex flex-wrap gap-2 rounded-2xl bg-tint p-1.5">
        {options.map((opt) => {
          const isActive = activeOption === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setActiveOption(opt.id)}
              className={`relative flex-1 min-w-[200px] rounded-xl px-4 py-2.5 text-left transition ${
                isActive ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="a01-option-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-surface shadow-sm border border-line"
                />
              )}
              <div className="relative z-10 flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold">{opt.title}</p>
                  <p className="text-[11px] text-ink-muted">{opt.tag}</p>
                </div>
                {selectedChoice === opt.id && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-brand shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Preview Stage */}
      <div className="mt-6">
        <AnimatePresence mode="wait">
          {activeOption === "option-a" && (
            <motion.div
              key="option-a"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-5 lg:grid-cols-12"
            >
              {/* Left: Live Map */}
              <div className="relative lg:col-span-7">
                <DhakaCorridorMap
                  stops={stops}
                  selectedFromId={fromId}
                  selectedToId={toId}
                  onSelectStop={handleMapStopClick}
                  heightClass="h-[360px]"
                />
                <div className="pointer-events-none absolute left-4 top-4 z-10 rounded-xl border border-white/60 bg-white/85 px-3.5 py-2 backdrop-blur-md shadow-sm">
                  <p className="text-[11px] font-medium text-ink-muted">Selected Route Segment</p>
                  <p className="text-sm font-bold text-ink">
                    {fromStop.nameEn} <ArrowRight className="inline h-3.5 w-3.5 text-emerald-brand" /> {toStop.nameEn}
                  </p>
                  <p className="text-xs font-semibold text-emerald-dark tabular-nums">
                    {distanceKm} km · Est. {Math.max(12, Math.round(distanceKm * 3.2))} mins
                  </p>
                </div>
              </div>

              {/* Right: Floating Glassmorphic Drawer */}
              <div className="flex flex-col justify-between rounded-2xl border border-line bg-canvas/80 p-4 backdrop-blur-sm lg:col-span-5">
                <div>
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-ink-muted" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={locale === "en" ? "Filter stops or landmarks..." : "স্টপ বা ল্যান্ডমার্ক খুঁজুন..."}
                      className="w-full rounded-xl border border-line bg-surface py-2 pl-9 pr-3 text-sm text-ink outline-none focus:border-emerald-brand"
                    />
                  </div>

                  <div className="mt-3 space-y-2 max-h-[235px] overflow-y-auto pr-1">
                    {filteredStops.map((stop, idx) => {
                      const isFrom = stop.id === fromId;
                      const isTo = stop.id === toId;
                      return (
                        <motion.button
                          key={stop.id}
                          type="button"
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.04 }}
                          onClick={() => handleMapStopClick(stop.id)}
                          className={`w-full flex items-center justify-between rounded-xl border p-3 text-left transition ${
                            isFrom
                              ? "border-emerald-brand bg-emerald-soft/70"
                              : isTo
                                ? "border-amber-brand bg-amber-soft/60"
                                : "border-line bg-surface hover:border-line-strong"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                                isFrom
                                  ? "bg-emerald-brand text-white"
                                  : isTo
                                    ? "bg-amber-brand text-white"
                                    : "bg-tint text-ink-secondary"
                              }`}
                            >
                              {isFrom ? "A" : isTo ? "B" : idx + 1}
                            </span>
                            <div>
                              <p className="text-sm font-semibold text-ink">
                                {locale === "en" ? stop.nameEn : stop.nameBn}
                              </p>
                              <p className="text-xs text-ink-muted">{stop.landmarkEn}</p>
                            </div>
                          </div>
                          <span className="text-xs font-medium text-ink-secondary tabular-nums">
                            {stop.kmFromStart} km
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-xl bg-surface p-3 border border-line">
                  <span className="text-xs text-ink-muted">Click any stop to set Pickup (A) / Dropoff (B)</span>
                  <span className="rounded-lg bg-emerald-soft px-2.5 py-1 text-xs font-bold text-emerald-dark">
                    {corridor.activeHosts} Hosts
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeOption === "option-b" && (
            <motion.div
              key="option-b"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* Kinetic Horizontal Metro Rail */}
              <div className="rounded-2xl border border-line bg-canvas p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Interactive Corridor Rail (Forward Direction Locked)
                  </span>
                  <span className="text-xs font-bold text-emerald-dark tabular-nums">
                    {distanceKm} km Selected
                  </span>
                </div>

                <div className="relative flex items-center justify-between gap-2 overflow-x-auto pb-2">
                  <div className="absolute left-4 right-4 top-5 h-1 rounded-full bg-line" />
                  {stops.map((stop, idx) => {
                    const isFrom = stop.id === fromId;
                    const isTo = stop.id === toId;
                    const fromIdx = stops.findIndex((s) => s.id === fromId);
                    const toIdx = stops.findIndex((s) => s.id === toId);
                    const inRange = idx >= fromIdx && idx <= toIdx;

                    return (
                      <motion.button
                        key={stop.id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleMapStopClick(stop.id)}
                        className="relative z-10 flex min-w-[110px] flex-col items-center text-center"
                      >
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full border-4 transition ${
                            isFrom
                              ? "border-emerald-soft bg-emerald-brand text-white shadow-md"
                              : isTo
                                ? "border-amber-soft bg-amber-brand text-white shadow-md"
                                : inRange
                                  ? "border-emerald-brand bg-surface text-emerald-dark"
                                  : "border-line bg-surface text-ink-muted"
                          }`}
                        >
                          <MapPin className="h-4 w-4" />
                        </div>
                        <span className="mt-2 text-xs font-bold text-ink">
                          {locale === "en" ? stop.nameEn : stop.nameBn}
                        </span>
                        <span className="text-[11px] text-ink-muted tabular-nums">
                          {stop.kmFromStart} km
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Map + Details */}
              <div className="grid gap-4 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <DhakaCorridorMap
                    stops={stops}
                    selectedFromId={fromId}
                    selectedToId={toId}
                    onSelectStop={handleMapStopClick}
                    heightClass="h-[250px]"
                  />
                </div>
                <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 lg:col-span-4">
                  <div className="space-y-3">
                    <div className="rounded-xl bg-emerald-soft/60 p-3">
                      <p className="text-[11px] font-semibold text-emerald-dark">PICKUP POINT</p>
                      <p className="text-sm font-bold text-ink">{fromStop.nameEn}</p>
                      <p className="text-xs text-ink-muted">{fromStop.landmarkEn}</p>
                    </div>
                    <div className="rounded-xl bg-amber-soft/60 p-3">
                      <p className="text-[11px] font-semibold text-amber-brand">DROPOFF POINT</p>
                      <p className="text-sm font-bold text-ink">{toStop.nameEn}</p>
                      <p className="text-xs text-ink-muted">{toStop.landmarkEn}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold text-ink-secondary">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-emerald-brand" /> ~{Math.max(12, Math.round(distanceKm * 3.2))} min
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5 text-emerald-brand" /> {corridor.activeHosts} hosts
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeOption === "option-c" && (
            <motion.div
              key="option-c"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid gap-4 lg:grid-cols-12"
            >
              {/* Dark Emerald Bento Map Card */}
              <div className="rounded-2xl bg-slate-950 p-4 text-white lg:col-span-7">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Compass className="h-4 w-4 text-emerald-400" />
                    <span className="text-sm font-bold">Live Corridor Telemetry</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Worker Ready
                  </span>
                </div>
                <DhakaCorridorMap
                  stops={stops}
                  selectedFromId={fromId}
                  selectedToId={toId}
                  onSelectStop={handleMapStopClick}
                  heightClass="h-[290px]"
                  theme="dark"
                />
              </div>

              {/* Bento KPIs & Magnetic Chips */}
              <div className="flex flex-col gap-4 lg:col-span-5">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-line bg-canvas p-4">
                    <p className="text-xs text-ink-muted">Distance</p>
                    <p className="mt-1 text-2xl font-bold text-ink tabular-nums">{distanceKm} km</p>
                  </div>
                  <div className="rounded-2xl border border-line bg-emerald-soft/50 p-4">
                    <p className="text-xs text-emerald-dark">Active Hosts</p>
                    <p className="mt-1 text-2xl font-bold text-emerald-dark tabular-nums">
                      {corridor.activeHosts}
                    </p>
                  </div>
                </div>

                <div className="flex-1 rounded-2xl border border-line bg-canvas p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Layers className="h-4 w-4 text-emerald-brand" />
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                      Tap Stops to Adjust Segment
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {stops.map((stop) => {
                      const isFrom = stop.id === fromId;
                      const isTo = stop.id === toId;
                      return (
                        <motion.button
                          key={stop.id}
                          type="button"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => handleMapStopClick(stop.id)}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                            isFrom
                              ? "bg-emerald-brand text-white shadow-sm"
                              : isTo
                                ? "bg-amber-brand text-white shadow-sm"
                                : "border border-line bg-surface text-ink hover:border-emerald-brand"
                          }`}
                        >
                          {isFrom ? "From: " : isTo ? "To: " : ""}
                          {locale === "en" ? stop.nameEn : stop.nameBn}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Footer */}
      <div className="mt-5 flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-ink-muted">
          {selectedChoice
            ? `Selected: ${options.find((o) => o.id === selectedChoice)?.title}`
            : locale === "en"
              ? "Switch between Option A, B, and C above, then tell me which one you prefer!"
              : "উপরের অপশন A, B, C দেখে আপনার পছন্দেরটি সিলেক্ট করে আমাকে বলুন!"}
        </p>
        <button
          type="button"
          onClick={() => setSelectedChoice(activeOption)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-brand px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-dark"
        >
          <Navigation className="h-3.5 w-3.5" />
          {selectedChoice === activeOption
            ? locale === "en"
              ? "Selected This Option"
              : "এই অপশনটি সিলেক্ট করা হয়েছে"
            : locale === "en"
              ? "Preview & Mark Preferred"
              : "এই ডিজাইনটি পছন্দ করুন"}
        </button>
      </div>
    </motion.section>
  );
}
