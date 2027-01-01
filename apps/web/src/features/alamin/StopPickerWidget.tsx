"use client";

import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import type { MapStopPoint } from "./LeafletMapCanvas";

const LeafletMapCanvas = dynamic(() => import("./LeafletMapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="h-72 w-full rounded-xl border border-slate-200 bg-slate-50 animate-pulse flex items-center justify-center text-xs text-slate-500">
      Loading interactive map...
    </div>
  ),
});

interface RouteStopRow {
  id: string;
  seq: number;
  distanceMeters: number;
  stop: MapStopPoint & { landmarkEn?: string | null; landmarkBn?: string | null; isApproved: boolean };
}

interface RouteRow {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
  totalMeters: number;
  stops: RouteStopRow[];
}

export const StopPickerWidget = React.memo(function StopPickerWidget() {
  const { locale } = useLanguage();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [stops, setStops] = useState<MapStopPoint[]>([]);
  const [needsCheck, setNeedsCheck] = useState<MapStopPoint[]>([]);
  const [routes, setRoutes] = useState<RouteRow[]>([]);
  const [selectedRouteCode, setSelectedRouteCode] = useState<string>("TO-KURIL-MALIBAG");
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);

  const fetchStops = useCallback(async (q: string) => {
    const res = await fetch(`/api/stops?q=${encodeURIComponent(q)}`);
    if (!res.ok) return;
    const data = await res.json();
    setStops(data.stops ?? []);
    setNeedsCheck(data.needsCheck ?? []);
    setRoutes(data.routes ?? []);
  }, []);

  useEffect(() => {
    void fetchStops(deferredQuery);
  }, [deferredQuery, fetchStops]);

  const activeRoute = useMemo(
    () => routes.find((r) => r.code === selectedRouteCode) ?? routes[0] ?? null,
    [routes, selectedRouteCode]
  );

  const mapStops: MapStopPoint[] = useMemo(() => {
    if (query.trim()) return stops;
    if (activeRoute) {
      return activeRoute.stops.map((rs) => ({
        ...rs.stop,
        needsCheck:
          rs.stop.lat === null ||
          rs.stop.lng === null ||
          Boolean(rs.stop.landmarkEn?.includes("[needsCheck]")),
      }));
    }
    return stops;
  }, [query, stops, activeRoute]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <MapPin className="h-4 w-4 text-teal-700" />
            {locale === "bn" ? "পাইলট রুট ও স্টপ বাছাই" : "Pilot Corridor & Stop Picker"}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {activeRoute
              ? locale === "bn"
                ? `${activeRoute.nameBn} — ম্যাপে ক্লিক করে স্টপ দেখুন`
                : `${activeRoute.nameEn} — click pins or search stops`
              : locale === "bn"
                ? "ম্যাপে ক্লিক করে স্টপ দেখুন"
                : "Click pins or search stops"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {routes.map((r) => (
            <button
              key={r.code}
              type="button"
              onClick={() => setSelectedRouteCode(r.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                activeRoute?.code === r.code
                  ? "bg-teal-700 text-white border-teal-700"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {locale === "bn" ? r.nameBn : r.nameEn}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <LeafletMapCanvas
            stops={mapStops}
            selectedStopId={selectedStopId}
            onSelectStop={setSelectedStopId}
            locale={locale}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="relative">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={locale === "bn" ? "স্টপ খুঁজুন (যেমন: বাড্ডা, কুড়িল)..." : "Search stops (e.g. Badda, Kuril)..."}
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            />
          </div>

          <div className="max-h-56 overflow-y-auto divide-y divide-slate-100 rounded-xl border border-slate-200">
            <AnimatePresence initial={false}>
              {mapStops.map((stop) => {
                const isSelected = stop.id === selectedStopId;
                return (
                  <motion.button
                    key={stop.id}
                    type="button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedStopId(stop.id)}
                    className={`w-full text-left px-3 py-2.5 flex items-center justify-between text-xs transition ${
                      isSelected ? "bg-teal-50 text-teal-900 font-medium" : "hover:bg-slate-50 text-slate-700"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {/* T-031 Pulsing Live Beacon Dot */}
                      <span className="relative flex h-2.5 w-2.5 shrink-0">
                        {isSelected && (
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                        )}
                        <span
                          className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                            isSelected ? "bg-rose-600" : "bg-teal-600"
                          }`}
                        />
                      </span>
                      {locale === "bn" ? stop.nameBn : stop.nameEn}
                    </span>
                    {stop.needsCheck ? (
                      <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                        {locale === "bn" ? "যাচাই বাকি" : "Pending"}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-teal-700">
                        <CheckCircle2 className="h-3 w-3" />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {needsCheck.length > 0 && (
            <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-3 py-2 text-[11px] text-amber-800">
              {locale === "bn"
                ? `${needsCheck.length}টি স্টপের স্থানাঙ্ক ম্যাপে মিলিয়ে যাচাই করা বাকি আছে।`
                : `${needsCheck.length} stops are pending coordinate verification on the map.`}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
});
