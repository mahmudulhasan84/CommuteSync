"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Info, Sparkles, Timer, TrainFront } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface WaitlistRow {
  id: string;
  rideId: string;
  fromSeq: number;
  toSeq: number;
  status: string;
  ride: { route: { nameEn: string; nameBn: string } };
}

export const WaitlistPanel = React.memo(function WaitlistPanel() {
  const { locale } = useLanguage();
  const [entries, setEntries] = useState<WaitlistRow[]>([]);
  const [fallbackText, setFallbackText] = useState("");
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadWaitlist = React.useCallback(() => {
    fetch("/api/waitlist")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setEntries(data.entries ?? []);
        setFallbackText(
          locale === "bn"
            ? data.transitFallback?.messageBn ?? ""
            : data.transitFallback?.messageEn ?? ""
        );
      })
      .catch(() => {});
  }, [locale]);

  useEffect(() => {
    loadWaitlist();
  }, [loadWaitlist]);

  const handlePass = async (entry: WaitlistRow) => {
    setBusy(true);
    setBannerMsg(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ action: "PASS", rideId: entry.rideId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setBannerMsg(
          data.error?.message ??
            (locale === "bn" ? "পাস করা যায়নি।" : "Could not pass waitlist slot.")
        );
        return;
      }
      setBannerMsg(
        locale === "bn"
          ? "সুযোগটি পরের যাত্রীর কাছে পাঠানো হয়েছে।"
          : "Passed to next eligible rider."
      );
      loadWaitlist();
    } finally {
      setBusy(false);
    }
  };

  const handleBookNow = async (entry: WaitlistRow) => {
    setBusy(true);
    setBannerMsg(null);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          rideId: entry.rideId,
          fromSeq: entry.fromSeq,
          toSeq: entry.toSeq,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setBannerMsg(
          data.error?.message ??
            (locale === "bn" ? "বুকিং করা যায়নি।" : "Could not complete booking.")
        );
        return;
      }
      setBannerMsg(
        locale === "bn"
          ? "সিট বুকিংয়ের অনুরোধ সফলভাবে পাঠানো হয়েছে!"
          : "Booking request sent successfully!"
      );
      loadWaitlist();
    } finally {
      setBusy(false);
    }
  };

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
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
          <Sparkles className="h-2.5 w-2.5" /> Q-021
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
              disabled={busy}
              onClick={() => void handlePass(notifiedEntry)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              {locale === "bn" ? "পাস করুন" : "Pass"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleBookNow(notifiedEntry)}
              className="rounded-lg bg-emerald-700 text-white px-3.5 py-1.5 font-bold hover:bg-emerald-800 disabled:opacity-50"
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

      <div className="rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-[11px] text-slate-600 flex items-center gap-2">
        <Info className="h-3.5 w-3.5 text-slate-500 shrink-0" />
        <span>
          {locale === "bn"
            ? "ওয়েটলিস্টে সিট ধরে রাখা হয় না; সিট খালি হলে নোটিশ পাওয়ার ১৫ মিনিটের মধ্যে বুক করতে হবে।"
            : "Seats are not held on the waitlist; you must book within 15 minutes of notification."}
        </span>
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

      {fallbackText && (
        <div className="rounded-xl border border-dashed border-slate-200 px-3 py-2 text-[11px] text-slate-500 flex items-center gap-2">
          <TrainFront className="h-3.5 w-3.5 shrink-0" />
          <span>{fallbackText}</span>
        </div>
      )}
    </motion.section>
  );
});
