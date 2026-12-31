"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Bus, Clock, Sparkles, Timer, TrainFront } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface WaitlistRow {
  id: string;
  rideId: string;
  status: string;
  ride: { route: { nameEn: string; nameBn: string } };
}

export const WaitlistPanel = React.memo(function WaitlistPanel() {
  const { locale } = useLanguage();
  const [entries, setEntries] = useState<WaitlistRow[]>([]);
  const [fallbackText, setFallbackText] = useState("");
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/waitlist", { headers: { "x-user-email": "passenger@bracbank.com" } })
      .then((r) => r.json())
      .then((data) => {
        setEntries(data.entries ?? []);
        setFallbackText(
          locale === "bn"
            ? data.transitFallback?.messageBn ?? ""
            : data.transitFallback?.messageEn ?? ""
        );
      })
      .catch(() => {});
  }, [locale]);

  const notifiedEntry = entries.find((e) => e.status === "NOTIFIED");

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
          <Clock className="h-4 w-4 text-teal-700" />
          {locale === "bn" ? "ওয়েটলিস্ট ও বিকল্প রাইড (A-10)" : "Waitlist & Alternatives (A-10)"}
        </h3>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-bold text-teal-800">
          <Sparkles className="h-2.5 w-2.5" /> A10-110 · A10-201 · A10-304 · A10-407
        </span>
      </div>

      {/* A10-110: Warm Full-Ride Waitlist Card */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
        {locale === "bn"
          ? "এই রাইডে এখন কোনো সিট খালি নেই — ওয়েটলিস্টে যোগ দিলে সিট খালি হওয়ামাত্র নোটিশ পাবেন।"
          : "No seats left on a matching ride? Join the waitlist to be notified as soon as a seat opens."}
      </div>

      {/* A10-201: FIFO Full-Segment Match Queue */}
      <div className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
        <div>
          <b>{locale === "bn" ? "FIFO কিউ:" : "FIFO Queue:"}</b>{" "}
          {locale === "bn"
            ? "সিট খালি হলে ক্রমে প্রথম যাঁর পুরো পথে (fromSeq → toSeq) সিট হয়, তিনিই নোটিশ পান।"
            : "When a seat frees up, the first queued rider whose full segment range fits is notified."}
        </div>
        <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-semibold">
          {notifiedEntry
            ? locale === "bn"
              ? "১ জন নোটিশপ্রাপ্ত ✓"
              : "1 Notified ✓"
            : locale === "bn"
              ? `${entries.length} জন কিউয়ে`
              : `${entries.length} Queued`}
        </span>
      </div>

      {/* Q-021 Persistent 15m Claim Banner when seat opens */}
      {notifiedEntry && (
        <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <Timer className="h-5 w-5 text-emerald-700 animate-pulse shrink-0" />
            <div>
              <div className="font-bold text-emerald-950">
                {locale === "bn"
                  ? `সিট খালি হয়েছে! ${notifiedEntry.ride.route.nameBn}`
                  : `Seat Opened! ${notifiedEntry.ride.route.nameEn}`}
              </div>
              <div className="text-emerald-800">
                {locale === "bn"
                  ? "১৫ মিনিটের মধ্যে বুক না করলে সুযোগটি পরের জনের কাছে চলে যাবে।"
                  : "15:00 window to book before passing to the next rider."}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setBannerMsg(
                  locale === "bn"
                    ? "সুযোগটি পরের যাত্রীর কাছে পাঠানো হয়েছে।"
                    : "Passed to next eligible rider."
                )
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
            >
              {locale === "bn" ? "পাস করুন" : "Pass"}
            </button>
            <button
              type="button"
              onClick={() =>
                setBannerMsg(
                  locale === "bn"
                    ? "বুকিং নিশ্চিত করতে রুট ম্যাচিং থেকে ১-ক্লিক বুক করুন।"
                    : "Seat claim ready — confirm booking in Route Matcher."
                )
              }
              className="rounded-lg bg-emerald-700 text-white px-3.5 py-1.5 font-bold hover:bg-emerald-800"
            >
              {locale === "bn" ? "এখনই বুক করুন" : "Book Seat Now"}
            </button>
          </div>
        </div>
      )}

      {bannerMsg && (
        <div className="rounded-lg bg-teal-50 border border-teal-200 px-3 py-1.5 text-xs text-teal-800 font-medium">
          {bannerMsg}
        </div>
      )}

      {/* A10-304: Warm Editorial No-Hold Notice */}
      <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-950">
        {locale === "bn"
          ? "সতর্কতা: ওয়েটলিস্টে সিট ধরে রাখা হয় না — নোটিশ পাওয়ার ১৫ মিনিটের মধ্যে বুক না করলে পরের জন সুযোগ পাবেন।"
          : "Notice: Seats are not held on the waitlist — book within 15 minutes of notification or the offer passes to the next rider."}
      </div>

      {entries.length > 0 && (
        <div className="divide-y divide-slate-100 text-xs">
          {entries.map((e) => (
            <div key={e.id} className="py-2 flex items-center justify-between">
              <span className="font-medium text-slate-800">
                {locale === "bn" ? e.ride.route.nameBn : e.ride.route.nameEn}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full font-semibold ${
                  e.status === "NOTIFIED"
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-teal-50 text-teal-700"
                }`}
              >
                {e.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* A10-407: Transit Route Badge Strip (Bus / Metro Rail without guarantee) */}
      <div className="space-y-2 pt-1">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-amber-900 font-medium">
            <Bus className="h-3.5 w-3.5" />
            {locale === "bn" ? "বাস বিবেচনা করুন" : "Consider Bus"}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-sky-900 font-medium">
            <TrainFront className="h-3.5 w-3.5" />
            {locale === "bn" ? "মেট্রোরেল (নিশ্চয়তা ছাড়া)" : "Metro Rail (No Guarantee)"}
          </span>
        </div>
        {fallbackText && (
          <div className="rounded-xl border border-dashed border-slate-200 px-3 py-2 text-[11px] text-slate-500">
            {fallbackText}
          </div>
        )}
      </div>
    </motion.section>
  );
});
