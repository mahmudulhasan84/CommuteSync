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
  const [bookingRideId, setBookingRideId] = useState<string | null>(null);
  const [bookedRideIds, setBookedRideIds] = useState<string[]>([]);
  const [bookingMsg, setBookingMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [joiningPool, setJoiningPool] = useState(false);

  const handleBookMatch = async (m: MatchItem) => {
    setBookingRideId(m.rideId);
    setBookingMsg(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rideId: m.rideId,
          fromSeq: m.fromSeq,
          toSeq: m.toSeq,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setBookingMsg({
          type: "err",
          text:
            data.error?.message ??
            (locale === "bn" ? "বুকিং করা যায়নি।" : "Could not request booking."),
        });
        return;
      }
      setBookedRideIds((prev) => (prev.includes(m.rideId) ? prev : [...prev, m.rideId]));
      setBookingMsg({
        type: "ok",
        text:
          locale === "bn"
            ? "সিট বুকিংয়ের অনুরোধ পাঠানো হয়েছে! হোস্ট অনুমোদন করলে জানিয়ে দেওয়া হবে।"
            : "Booking request sent! You will be notified when the host approves.",
      });
    } catch {
      setBookingMsg({
        type: "err",
        text: locale === "bn" ? "নেটওয়ার্ক সমস্যা হয়েছে।" : "Network error. Please try again.",
      });
    } finally {
      setBookingRideId(null);
    }
  };

  const handleJoinDemandPool = async () => {
    setJoiningPool(true);
    setFallbackStatus(null);
    try {
      const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
      const dateStr = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" }).format(
        tomorrow
      );
      const res = await fetch("/api/demand-pools", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          fromStopId,
          toStopId,
          dateStr,
          timeHHmm: preferredTime,
          womenOnly: false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFallbackStatus(
          data.error?.message ??
            (locale === "bn" ? "গ্রুপে যোগ দেওয়া যায়নি।" : "Could not join Demand Pool.")
        );
        return;
      }
      setFallbackStatus(
        locale === "bn"
          ? `Demand Pool-এ যোগ দেওয়া হয়েছে (${dateStr})!`
          : `Joined CNG Demand Pool for ${dateStr}!`
      );
    } catch {
      setFallbackStatus(
        locale === "bn" ? "নেটওয়ার্ক সমস্যা হয়েছে।" : "Network error. Please try again."
      );
    } finally {
      setJoiningPool(false);
    }
  };

  useEffect(() => {
    setErrorMsg(null);
  }, [locale]);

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
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (res.status === 401) {
          setErrorMsg(
            locale === "bn"
              ? "ম্যাচ খুঁজতে আগে লগইন করো।"
              : "Please sign in to search for matching rides."
          );
        } else if (res.status === 400) {
          setErrorMsg(
            locale === "bn"
              ? "ওঠা-নামার স্টপ, সময় ও ফ্লেক্স সঠিকভাবে নির্বাচন করো।"
              : "Please pick valid boarding and drop-off stops and departure time."
          );
        } else {
          setErrorMsg(
            data.error?.message ??
              (locale === "bn" ? "ম্যাচ খোঁজা যায়নি।" : "Could not search for matches.")
          );
        }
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
      <div>
        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
          <Compass className="h-4 w-4 text-teal-700" />
          {locale === "bn" ? "স্মার্ট রুট ম্যাচিং" : "Smart Route Matcher"}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          {locale === "bn"
            ? "ওঠা-নামার স্টপ ও সময় দিন — উল্টো দিকের রাইড বাদ দিয়ে সেরা ম্যাচ দেখানো হবে"
            : "Pick stops & departure window — reverse routes are automatically excluded"}
        </p>
      </div>

      <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs items-end">
        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-slate-600">
            {locale === "bn" ? "ওঠার স্টপ" : "Boarding stop"}
          </label>
          <select
            value={fromStopId}
            onChange={(e) => setFromStopId(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
          >
            {stops.map((s) => (
              <option key={s.id} value={s.id} className="text-slate-900 bg-white">
                {locale === "bn" ? s.nameBn : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-slate-600">
            {locale === "bn" ? "নামার স্টপ" : "Drop-off stop"}
          </label>
          <select
            value={toStopId}
            onChange={(e) => setToStopId(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
          >
            {stops.map((s) => (
              <option key={s.id} value={s.id} className="text-slate-900 bg-white">
                {locale === "bn" ? s.nameBn : s.nameEn}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-slate-600">
            {locale === "bn" ? "যাত্রার সময়" : "Preferred time"}
          </label>
          <input
            type="time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-600">
              {locale === "bn" ? "সময় ফ্লেক্স (মি.)" : "Time flex (min)"}
            </label>
            <input
              type="number"
              min={0}
              max={120}
              value={flexMinutes}
              onChange={(e) => setFlexMinutes(Number(e.target.value))}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-600">
              {locale === "bn" ? "সর্বোচ্চ হাঁটা (মি.)" : "Max walk (m)"}
            </label>
            <input
              type="number"
              min={0}
              max={3000}
              value={maxWalkM}
              onChange={(e) => setMaxWalkM(Number(e.target.value))}
              className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={searching}
          className="min-h-[42px] rounded-xl bg-teal-700 px-4 py-2 font-medium text-white hover:bg-teal-800 disabled:opacity-50 inline-flex items-center justify-center gap-1.5 transition"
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

      {errorMsg && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-800">
          {errorMsg}
        </div>
      )}

      {bookingMsg && (
        <div
          className={`rounded-xl border px-3 py-2 text-xs ${
            bookingMsg.type === "ok"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {bookingMsg.text}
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
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="text-base font-bold text-teal-800">
                  {formatPoishaBDT(matches[0].costPoisha, locale)}
                </div>
                <button
                  type="button"
                  disabled={
                    bookingRideId === matches[0].rideId ||
                    bookedRideIds.includes(matches[0].rideId)
                  }
                  onClick={() => void handleBookMatch(matches[0])}
                  className="rounded-xl bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-800 disabled:opacity-60 transition"
                >
                  {bookedRideIds.includes(matches[0].rideId)
                    ? locale === "bn"
                      ? "অনুরোধ পাঠানো হয়েছে"
                      : "Requested"
                    : bookingRideId === matches[0].rideId
                      ? locale === "bn"
                        ? "পাঠানো হচ্ছে..."
                        : "Requesting..."
                      : locale === "bn"
                        ? "সিট বুক করুন"
                        : "Book Seat"}
                </button>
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
                  <div className="flex items-center gap-2.5">
                    <div className="font-bold text-teal-700">
                      {locale === "bn" ? `স্কোর ${m.score}` : `Score ${m.score}`} ·{" "}
                      {formatPoishaBDT(m.costPoisha, locale)}
                    </div>
                    <button
                      type="button"
                      disabled={bookingRideId === m.rideId || bookedRideIds.includes(m.rideId)}
                      onClick={() => void handleBookMatch(m)}
                      className="rounded-lg bg-teal-700 px-3 py-1.5 font-semibold text-white hover:bg-teal-800 disabled:opacity-60 transition"
                    >
                      {bookedRideIds.includes(m.rideId)
                        ? locale === "bn"
                          ? "পাঠানো হয়েছে"
                          : "Requested"
                        : bookingRideId === m.rideId
                          ? "..."
                          : locale === "bn"
                            ? "বুক করুন"
                            : "Book"}
                    </button>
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
                disabled={joiningPool}
                onClick={() => void handleJoinDemandPool()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 font-medium text-white hover:bg-slate-800 disabled:opacity-50"
              >
                <Users className="h-3.5 w-3.5" />
                {joiningPool
                  ? locale === "bn"
                    ? "যোগ হচ্ছে..."
                    : "Joining..."
                  : locale === "bn"
                    ? "Demand Pool"
                    : "Join Demand Pool"}
              </button>
            </div>
            {fallbackStatus && <p className="w-full text-teal-700 font-medium">{fallbackStatus}</p>}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
});
