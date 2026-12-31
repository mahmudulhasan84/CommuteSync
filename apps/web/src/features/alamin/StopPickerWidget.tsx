"use client";

import React, { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Search, AlertTriangle, Activity, Send, CheckCircle2, Sparkles } from "lucide-react";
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

interface JobRow {
  id: string;
  name: string;
  state: string;
  created_on: string;
  completed_on: string | null;
  retry_count: number;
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
  const [needsCheckCursor, setNeedsCheckCursor] = useState(0);

  const [workerHealthy, setWorkerHealthy] = useState<boolean>(false);
  const [recentJobs, setRecentJobs] = useState<JobRow[]>([]);
  const [sendingJob, setSendingJob] = useState(false);
  const [wakeStage, setWakeStage] = useState<number>(0); // 0=idle, 1=Trigger, 2=/wake, 3=pg-boss, 4=Completed
  const [jobMessage, setJobMessage] = useState<string | null>(null);

  const fetchStops = useCallback(async (q: string) => {
    const res = await fetch(`/api/stops?q=${encodeURIComponent(q)}`);
    if (!res.ok) return;
    const data = await res.json();
    setStops(data.stops ?? []);
    setNeedsCheck(data.needsCheck ?? []);
    setRoutes(data.routes ?? []);
  }, []);

  const fetchWorkerStatus = useCallback(async () => {
    const res = await fetch("/api/worker/test");
    if (!res.ok) return;
    const data = await res.json();
    setWorkerHealthy(Boolean(data.workerHealthy));
    setRecentJobs(data.recentJobs ?? []);
  }, []);

  useEffect(() => {
    void fetchStops(deferredQuery);
  }, [deferredQuery, fetchStops]);

  useEffect(() => {
    void fetchWorkerStatus();
  }, [fetchWorkerStatus]);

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

  const selectedStop = useMemo(
    () => mapStops.find((s) => s.id === selectedStopId) ?? mapStops[0] ?? null,
    [mapStops, selectedStopId]
  );

  const handleSendTestJob = async () => {
    setSendingJob(true);
    setWakeStage(1);
    setJobMessage(null);
    try {
      setWakeStage(2);
      const res = await fetch("/api/worker/test", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({}),
      });
      setWakeStage(3);
      const data = await res.json();
      if (data.ok) {
        setWakeStage(4);
        setJobMessage(
          locale === "bn"
            ? `জব কিউতে পাঠানো হয়েছে (${data.mode === "worker_wake" ? "Worker সক্রিয়" : "Worker ঘুমন্ত — DB কিউতে অপেক্ষমাণ"})`
            : `Test job queued (${data.mode === "worker_wake" ? "Worker awake" : "Queued in DB while worker asleep"})`
        );
      }
      await fetchWorkerStatus();
    } finally {
      setSendingJob(false);
    }
  };

  const handleVerifyNextOnMap = () => {
    if (needsCheck.length === 0) return;
    const target = needsCheck[needsCheckCursor % needsCheck.length];
    setSelectedStopId(target.id);
    setNeedsCheckCursor((c) => c + 1);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex flex-wrap items-center gap-2">
            <MapPin className="h-4 w-4 text-teal-700" />
            {locale === "bn" ? "পাইলট রুট ও স্টপ বাছাই (A-01)" : "Pilot Corridor & Stop Picker (A-01)"}
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
              <Sparkles className="h-2.5 w-2.5" /> A1-101 · A1-209 · A1-302 · A1-401
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {activeRoute
              ? locale === "bn"
                ? `${activeRoute.nameBn} — ম্যাপ বা নিচের রেল থেকে স্টপ সিলেক্ট করুন`
                : `${activeRoute.nameEn} — click pins or rail stops`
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

      {/* A1-101 Pulsing Live Beacon Strip */}
      {mapStops.length > 0 && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            {mapStops.slice(0, 8).map((stop) => {
              const isSelected = selectedStop?.id === stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => setSelectedStopId(stop.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 transition ${
                    isSelected
                      ? "bg-white border-rose-300 font-semibold text-slate-900 shadow-sm"
                      : "bg-white/80 border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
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
                </button>
              );
            })}
          </div>
          {selectedStop && (
            <span className="font-semibold text-teal-800">
              {locale === "bn" ? "নির্বাচিত:" : "Selected:"}{" "}
              {locale === "bn" ? selectedStop.nameBn : selectedStop.nameEn}
            </span>
          )}
        </div>
      )}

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

          {/* A1-302 Metro Vertical Corridor Rail */}
          <div className="max-h-56 overflow-y-auto rounded-xl border border-slate-200 p-3">
            <div className="relative pl-5 space-y-2 before:absolute before:left-2 before:top-1.5 before:bottom-1.5 before:w-0.5 before:bg-teal-600">
              <AnimatePresence initial={false}>
                {mapStops.map((stop, idx) => {
                  const isSelected = selectedStop?.id === stop.id;
                  return (
                    <motion.button
                      key={stop.id}
                      type="button"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setSelectedStopId(stop.id)}
                      className={`relative w-full text-left px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs transition ${
                        isSelected ? "bg-teal-50 text-teal-900 font-semibold" : "hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <span
                        className={`absolute -left-4 h-2.5 w-2.5 rounded-full ${
                          isSelected ? "bg-rose-600 ring-2 ring-rose-200" : "bg-teal-700"
                        }`}
                      />
                      <span>
                        {idx + 1}. {locale === "bn" ? stop.nameBn : stop.nameEn}
                      </span>
                      {stop.needsCheck ? (
                        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                          <AlertTriangle className="h-3 w-3" />
                          needsCheck
                        </span>
                      ) : (
                        <CheckCircle2 className="h-3.5 w-3.5 text-teal-700" />
                      )}
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>

          {/* A1-401 Amber needsCheck Alert Strip + Interactive Verify on Map */}
          {needsCheck.length > 0 && (
            <div className="rounded-xl bg-amber-50/70 border border-amber-300 px-3 py-2.5 flex items-center justify-between gap-2 text-xs text-amber-900">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0" />
                <span>
                  {locale === "bn"
                    ? `${needsCheck.length}টি স্টপ needsCheck-এ আছে`
                    : `${needsCheck.length} stops flagged needsCheck`}
                </span>
              </div>
              <button
                type="button"
                onClick={handleVerifyNextOnMap}
                className="rounded-lg bg-amber-700 text-white px-2.5 py-1 text-[11px] font-semibold hover:bg-amber-800 shrink-0"
              >
                {locale === "bn" ? "ম্যাপে দেখুন" : "Verify on Map"}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* A1-209 4-Stage Wake Pipeline + Health Bridge */}
      <div className="pt-3 border-t border-slate-100 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <Activity className={`h-4 w-4 ${workerHealthy ? "text-emerald-600" : "text-amber-500"}`} />
            <span className="font-medium text-slate-700">
              {locale === "bn" ? "Worker অবস্থা:" : "Worker Status:"}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                workerHealthy
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-700 border border-amber-200"
              }`}
            >
              {workerHealthy
                ? locale === "bn"
                  ? "সক্রিয়"
                  : "Online"
                : locale === "bn"
                  ? "ঘুমন্ত (DB কিউ চালু)"
                  : "Asleep (DB queue active)"}
            </span>
            {recentJobs.length > 0 && (
              <span className="text-[11px] text-slate-500">
                • {recentJobs[0].name} ({recentJobs[0].state})
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {jobMessage && <span className="text-xs text-teal-700 font-medium">{jobMessage}</span>}
            <button
              type="button"
              disabled={sendingJob}
              onClick={handleSendTestJob}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 disabled:opacity-50 transition"
            >
              <Send className="h-3.5 w-3.5" />
              {locale === "bn" ? "Worker টেস্ট জব পাঠান" : "Send Test Job"}
            </button>
          </div>
        </div>

        {/* A1-209 4-Stage Wake Pipeline */}
        <div className="grid grid-cols-4 gap-2 text-xs text-center">
          {[
            { id: 1, label: "1. Trigger" },
            { id: 2, label: "2. POST /wake" },
            { id: 3, label: "3. pg-boss" },
            { id: 4, label: "4. Completed" },
          ].map((stage) => {
            const done = wakeStage >= stage.id || (wakeStage === 0 && recentJobs.length > 0 && stage.id === 4);
            return (
              <div
                key={stage.id}
                className={`rounded-lg border p-2 font-semibold transition ${
                  done
                    ? "border-teal-600 bg-teal-50 text-teal-900"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                {stage.label}
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
});
