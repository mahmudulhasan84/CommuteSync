"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Info, TrainFront } from "lucide-react";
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

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
        <Clock className="h-4 w-4 text-teal-700" />
        {locale === "bn" ? "ওয়েটলিস্ট ও বিকল্প রাইড (A-10)" : "Waitlist & Alternatives (A-10)"}
      </h3>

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
              <span>{locale === "bn" ? e.ride.route.nameBn : e.ride.route.nameEn}</span>
              <span className="px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 font-medium">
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
