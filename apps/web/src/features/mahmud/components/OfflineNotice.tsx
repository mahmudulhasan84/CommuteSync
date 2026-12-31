"use client";

import React, { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

/**
 * H-14: Honest offline indicator.
 * Prevents pretending offline booking submissions succeeded.
 */
export function OfflineNotice() {
  const { locale } = useLanguage();
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const sync = () => setOffline(!navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);

    if (
      process.env.NODE_ENV === "production" &&
      typeof navigator !== "undefined" &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }

    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="alert"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-xl border border-amber-brand/30 bg-amber-soft px-4 py-2.5 text-xs font-semibold text-amber-brand shadow-lg"
    >
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>
        {locale === "en"
          ? "No internet connection — bookings cannot be submitted offline."
          : "ইন্টারনেট নেই — অফলাইনে বুকিং জমা দেওয়া যাবে না।"}
      </span>
    </div>
  );
}
