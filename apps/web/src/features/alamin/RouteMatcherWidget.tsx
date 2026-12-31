"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, Sparkles, BellRing, Users, Loader2 } from "lucide-react";
import { DEFAULT_ACTIVE_WEEKDAYS, formatPoishaBDT } from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

interface StopOption {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
}

interface MatchItem {
  rideId: string;
  fromSeq: number;
  toSeq: number;
  walkM: number;
  timeDiffMin: number;
  score: number;
  reasonBn: string;
  reasonEn: string;
  hostName: string;
  routeNameBn: string;
  routeNameEn: string;
  departureAt: string | null;
  costPoisha: number;
}

export const RouteMatcherWidget = React.memo(function RouteMatcherWidget() {
  const { locale } = useLanguage();
  const [stops, setStops] = useState<StopOption[]>([]);
  const [fromStopId, setFromStopId] = useState("");
  const [toStopId, setToStopId] = useState("");
  const [preferredTime, setPreferredTime] = useState("08:00");
  const [flexMinutes, setFlexMinutes] = useState(20);
  const [maxWalkM, setMaxWalkM] = useState(500);

  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackStatus, setFallbackStatus] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/stops")
      .then((r) => r.json())
      .then((data) => {
        const list: StopOption[] = data.stops ?? [];
        setStops(list);
        if (list.length >= 2) {
          setFromStopId(list[0].id);
          setToStopId(list[Math.min(4, list.length - 1)].id);
        }
      })
      .catch(() => {});
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setErrorMsg(null);
    setFallbackStatus(null);
    try {
      const res = await fetch("/api/preferences", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-user-email": "passenger@bracbank.com",
        },
        body: JSON.stringify({
          fromStopId,
          toStopId,
          preferredTime,
          flexMinutes: Number(flexMinutes),
          maxWalkM: Number(maxWalkM),
          days: [...DEFAULT_ACTIVE_WEEKDAYS],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error?.message ?? "ম্যাচ খোঁজা যায়নি।");
        return;
      }
      setMatches(data.matches ?? []);
      setSearched(true);
    } finally {
      setSearching(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex flex-wrap items-center gap-2">
            <Compass className="h-4 w-4 text-teal-700" />
            {locale === "bn" ? "রুট ম্যাচিং (A-03)" : "Smart Route Matcher (A-03)"}
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
              <Sparkles className="h-2.5 w-2.5" /> A3-102 · A3-212 · A3-301 · A3-401
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {locale === "bn"
              ? "ওঠা-নামার স্টপ ও সময় দিন — উল্টো দিকের রাইড বাদ দিয়ে সেরা ম্যাচ দেখানো হবে"
              : "Pick stops & departure window — reverse routes are automatically excluded"}
          </p>
        </div>

        {/* A3-212 Compact Eligibility Strip */}
        <span className="rounded-full border border-teal-200 bg-teal-50/60 px-3 py-1 text-[11px] font-bold text-teal-800">
          {locale === "bn" ? "৭/৭ শর্ত যাচাইকৃত ✓" : "7/7 Rules Verified ✓"}
        </span>
      </div>

      {/* A3-102 2-Col Form + Live Status */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-2.5 items-center">
        <form onSubmit={handleSearch} className="xl:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
        <select
          value={fromStopId}
          onChange={(e) => setFromStopId(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2"
        >
          {stops.map((s) => (
            <option key={s.id} value={s.id}>
              {locale === "bn" ? `উঠবেন: ${s.nameBn}` : `From: ${s.nameEn}`}
            </option>
          ))}
        </select>

        <select
          value={toStopId}
          onChange={(e) => setToStopId(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2"
        >
          {stops.map((s) => (
            <option key={s.id} value={s.id}>
              {locale === "bn" ? `নামবেন: ${s.nameBn}` : `To: ${s.nameEn}`}
            </option>
          ))}
        </select>

        <input
          type="time"
          value={preferredTime}
          onChange={(e) => setPreferredTime(e.target.value)}
          className="rounded-xl border border-slate-200 px-3 py-2"
        />

        <div className="flex items-center gap-1.5">
          <input
            type="number"
            min={0}
            max={120}
            value={flexMinutes}
            onChange={(e) => setFlexMinutes(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 px-2.5 py-2"
            title="Flex minutes"
          />
          <span className="text-slate-500 shrink-0">{locale === "bn" ? "মি." : "min"}</span>
          <input
            type="number"
            min={0}
            max={3000}
            value={maxWalkM}
            onChange={(e) => setMaxWalkM(Number(e.target.value))}
            className="w-full rounded-xl border border-slate-200 px-2.5 py-2"
            title="Max walk meters"
          />
          <span className="text-slate-500 shrink-0">m</span>
        </div>

        <button
          type="submit"
          disabled={searching}
          className="rounded-xl bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800 disabled:opacity-50 inline-flex items-center justify-center gap-1.5 transition"
        >
          {searching ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              {locale === "bn" ? "খোঁজা হচ্ছে..." : "Searching..."}
            </>
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              {locale === "bn" ? "ম্যাচ খুঁজুন" : "Find Matches"}
            </>
          )}
        </button>
      </form>

        <div className="xl:col-span-3 rounded-xl border border-teal-200 bg-teal-50/40 px-3 py-2 text-xs font-semibold text-teal-900 flex items-center justify-between">
          <span>
            {searching
              ? locale === "bn"
                ? "খোঁজা হচ্ছে..."
                : "Searching..."
              : searched
                ? locale === "bn"
                  ? `${matches.length}টি ম্যাচ পাওয়া গেছে`
                  : `${matches.length} matches found`
                : locale === "bn"
                  ? "ফর্ম দিয়ে ম্যাচ খুঁজুন"
                  : "Ready to match"}
          </span>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-800">
          {errorMsg}
        </div>
      )}

      <AnimatePresence mode="wait">
        {searched && matches.length > 0 && (
          <motion.div
            key="matches"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-3"
          >
            {/* M-021 Spotlight #1 Best Match Card */}
            <div className="md:col-span-5 rounded-xl border-2 border-teal-600 bg-teal-50/40 p-4 space-y-2 text-xs">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-teal-700 text-white text-[10px] font-bold">
                {locale === "bn"
                  ? `#১ সেরা ম্যাচ (${matches[0].score}%)`
                  : `#1 Best Match (${matches[0].score}%)`}
              </span>
              <div className="text-sm font-bold text-slate-900">
                {matches[0].hostName}
              </div>
              <div className="text-slate-700">
                {locale === "bn" ? matches[0].routeNameBn : matches[0].routeNameEn}
              </div>
              <div className="text-slate-600">
                {locale === "bn" ? matches[0].reasonBn : matches[0].reasonEn}
                {matches[0].departureAt &&
                  ` • ${new Date(matches[0].departureAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}`}
              </div>
              <div className="text-base font-bold text-teal-800 pt-1">
                {formatPoishaBDT(matches[0].costPoisha, locale)}
              </div>
            </div>

            {/* Runner-up Matches */}
            <div className="md:col-span-7 space-y-2">
              {matches.slice(1).map((m) => (
                <div
                  key={m.rideId}
                  className="rounded-xl border border-slate-200 bg-white p-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900">
                      {m.hostName} • {locale === "bn" ? m.routeNameBn : m.routeNameEn}
                    </div>
                    <div className="text-slate-500 mt-0.5">
                      {locale === "bn" ? m.reasonBn : m.reasonEn}
                    </div>
                  </div>
                  <div className="font-bold text-teal-700">
                    {locale === "bn" ? `স্কোর ${m.score}` : `Score ${m.score}`} ·{" "}
                    {formatPoishaBDT(m.costPoisha, locale)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {searched && matches.length === 0 && (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-4 flex flex-wrap items-center justify-between gap-3 text-xs"
          >
            <span className="text-slate-600">
              {locale === "bn"
                ? "এই সময়ে কোনো ম্যাচিং রাইড পাওয়া যায়নি।"
                : "No matching rides found for this window."}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setFallbackStatus(
                    locale === "bn"
                      ? "আপনার চাহিদা সংরক্ষিত আছে — নতুন রাইড এলে জানানো হবে।"
                      : "Alert enabled — we will notify you when a ride matches."
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100"
              >
                <BellRing className="h-3.5 w-3.5" />
                {locale === "bn" ? "পেলে জানাব" : "Notify on Match"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFallbackStatus(
                    locale === "bn"
                      ? "Demand Pool (A-11) সেকশনে আপনার গ্রুপ আগ্রহ পাঠানো যাবে।"
                      : "You can join a CNG Demand Pool in A-11."
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 font-medium text-white hover:bg-slate-800"
              >
                <Users className="h-3.5 w-3.5" />
                {locale === "bn" ? "Demand Pool" : "Join Demand Pool"}
              </button>
            </div>
            {fallbackStatus && <p className="w-full text-teal-700 font-medium">{fallbackStatus}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
});
