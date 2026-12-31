"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { formatPoishaBDT } from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

/**
 * O-003: Frosted Blur Curtain Over Booking when overdue === true.
 */
export const OverdueBanner = React.memo(function OverdueBanner() {
  const { locale } = useLanguage();
  const [overdue, setOverdue] = useState(false);
  const [amountPoisha, setAmountPoisha] = useState(0);

  useEffect(() => {
    fetch("/api/overdue", {
      headers: { "x-user-email": "passenger@bracbank.com" },
    })
      .then((r) => r.json())
      .then((data) => {
        setOverdue(Boolean(data.overdue));
        setAmountPoisha(Number(data.overdueAmountPoisha ?? 0));
      })
      .catch(() => {});
  }, []);

  if (!overdue) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl border border-amber-300 bg-white p-5 overflow-hidden shadow-sm"
    >
      <div className="blur-sm select-none opacity-45 space-y-2 pointer-events-none">
        <div className="text-sm font-bold text-slate-900">
          {locale === "bn" ? "নতুন রাইড বুকিং ও ওয়েটলিস্ট" : "New Ride Booking & Waitlist"}
        </div>
        <div className="inline-block rounded-lg bg-teal-700 text-white px-4 py-1.5 text-xs">
          {locale === "bn" ? "বুকিং নিশ্চিত করুন" : "Confirm Booking"}
        </div>
      </div>

      <div className="absolute inset-0 bg-white/75 backdrop-blur-sm flex flex-col items-center justify-center gap-2 p-4 text-center">
        <Lock className="h-5 w-5 text-amber-600" />
        <p className="text-xs font-bold text-slate-900 max-w-lg">
          {locale === "bn"
            ? `বকেয়া ${formatPoishaBDT(amountPoisha, "bn")} পরিশোধ না করা পর্যন্ত নতুন বুকিং ও ওয়েটলিস্ট লক করা আছে (আগের ACCEPTED বুকিং, Host রাইড, SOS ও বাতিল চালু থাকবে)।`
            : `New bookings & waitlist are locked until ${formatPoishaBDT(amountPoisha, "en")} overdue is settled (accepted rides, Host rides, SOS & cancel stay active).`}
        </p>
        <span className="text-[11px] font-medium text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
          {locale === "bn" ? "নিচে 'দিয়েছি' চাপলে সাথে সাথে আনলক হবে" : "Click 'Mark Paid' below to unlock immediately"}
        </span>
      </div>
    </motion.div>
  );
});
