"use client";

import React, { useRef, useState } from "react";
import { PhoneCall, AlertTriangle } from "lucide-react";
import { SOS_SENT_MESSAGE_BN } from "../lib/safety-rules";

interface SosHoldButtonProps {
  locale: "en" | "bn";
  onTrigger?: (coords: { lat?: number; lng?: number }) => void;
}

/**
 * H-12: 2-second press-and-hold SOS trigger.
 * - Cancels if released before 2 seconds
 * - Never blocks on geolocation denial
 * - Shows 999 dial shortcut immediately; NEVER promises "help is on the way"
 */
export function SosHoldButton({ locale, onTrigger }: SosHoldButtonProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [holding, setHolding] = useState(false);
  const [sent, setSent] = useState(false);

  const sendAlert = () => {
    setHolding(false);
    setSent(true);

    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => onTrigger?.({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => onTrigger?.({}),
        { timeout: 3000 }
      );
    } else {
      onTrigger?.({});
    }
  };

  const startHold = () => {
    if (sent) return;
    setHolding(true);
    timerRef.current = setTimeout(sendAlert, 2000);
  };

  const cancelHold = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setHolding(false);
  };

  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onPointerDown={startHold}
          onPointerUp={cancelHold}
          onPointerLeave={cancelHold}
          onPointerCancel={cancelHold}
          className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition-colors cursor-pointer select-none ${
            sent ? "bg-amber-brand" : holding ? "bg-red-700" : "bg-red-600 hover:bg-red-700"
          }`}
        >
          <AlertTriangle className="h-4 w-4" />
          <span>
            {sent
              ? locale === "en"
                ? "Alert sent to moderator"
                : "মডারেটরকে সতর্কবার্তা পাঠানো হয়েছে"
              : holding
              ? locale === "en"
                ? "Keep holding (2s)..."
                : "চেপে ধরে রাখো (২ সেকেন্ড)..."
              : locale === "en"
              ? "Hold 2s for SOS"
              : "SOS (২ সেকেন্ড চেপে ধরো)"}
          </span>
        </button>

        <a
          href="tel:999"
          className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-line-strong bg-canvas px-4 text-sm font-semibold text-ink hover:bg-tint"
        >
          <PhoneCall className="h-4 w-4 text-emerald-brand" />
          <span>{locale === "en" ? "Call 999" : "৯৯৯-এ কল করো"}</span>
        </a>
      </div>

      {sent && (
        <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
          {locale === "en"
            ? "Moderator alert recorded. For emergencies, call 999 directly or share your trip details with a trusted contact."
            : SOS_SENT_MESSAGE_BN}
        </p>
      )}
    </div>
  );
}
