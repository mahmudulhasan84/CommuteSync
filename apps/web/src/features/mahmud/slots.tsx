"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { SosHoldButton } from "./components/SosHoldButton";
import { NotificationPanel } from "./components/NotificationPanel";
import { MyBookingsPanel } from "./components/MyBookingsPanel";
import { HostControlsPanel } from "./components/HostControlsPanel";
import { ModeratorSafetyPanel } from "./components/ModeratorSafetyPanel";

function WiredSosSection({ rideId }: { rideId?: string | null }) {
  const { locale } = useLanguage();
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleTrigger = async (coords: { lat?: number; lng?: number }) => {
    if (!rideId) {
      setStatusMsg(
        locale === "en"
          ? "No active ride today is attached yet. Call 999 directly for any emergency."
          : "আজকের কোনো সক্রিয় রাইড যুক্ত নেই। জরুরি প্রয়োজনে সরাসরি ৯৯৯-এ কল করো।"
      );
      return;
    }
    try {
      const res = await fetch("/api/sos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rideId, lat: coords.lat, lng: coords.lng }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: { message?: string };
      };
      if (!res.ok) {
        setStatusMsg(
          data.error?.message ||
            (locale === "en"
              ? "Could not send SOS alert. Please call 999 directly."
              : "SOS পাঠানো যায়নি। জরুরি প্রয়োজনে সরাসরি ৯৯৯-এ কল করো।")
        );
        return;
      }
      setStatusMsg(
        data.message ||
          (locale === "en"
            ? "Moderator alert recorded. Call 999 directly for emergencies."
            : "মডারেটরকে সতর্কবার্তা পাঠানো হয়েছে। জরুরি প্রয়োজনে ৯৯৯-এ কল করো।")
      );
    } catch {
      setStatusMsg(
        locale === "en"
          ? "Network error. Please call 999 directly."
          : "নেটওয়ার্ক সমস্যা হয়েছে। সরাসরি ৯৯৯-এ কল করো।"
      );
    }
  };

  return (
    <div className="space-y-2">
      <SosHoldButton locale={locale} onTrigger={handleTrigger} />
      {statusMsg && (
        <p className="rounded-lg border border-amber-brand/30 bg-amber-soft px-3 py-2 text-xs font-medium text-amber-brand">
          {statusMsg}
        </p>
      )}
    </div>
  );
}

/**
 * Plug-in slots mounted inside dashboard pages so Mahmud delivers H-01..H-14
 * cleanly without modifying shared dashboard page files.
 */
export function MahmudRiderSlot({ activeRideId }: { activeRideId?: string | null }) {
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-end">
        <NotificationPanel />
      </div>
      <MyBookingsPanel />
      <WiredSosSection rideId={activeRideId} />
    </div>
  );
}

export function MahmudHostSlot({ activeRideId }: { activeRideId?: string | null }) {
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-end">
        <NotificationPanel />
      </div>
      <HostControlsPanel />
      <WiredSosSection rideId={activeRideId} />
    </div>
  );
}

export function MahmudModeratorSlot() {
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-end">
        <NotificationPanel />
      </div>
      <ModeratorSafetyPanel />
    </div>
  );
}
