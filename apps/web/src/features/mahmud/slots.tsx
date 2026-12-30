"use client";

import React from "react";
import { useLanguage } from "@/lib/language-context";
import { SosHoldButton } from "./components/SosHoldButton";
import { OfflineNotice } from "./components/OfflineNotice";
import { NotificationPanel } from "./components/NotificationPanel";
import { MyBookingsPanel } from "./components/MyBookingsPanel";
import { HostControlsPanel } from "./components/HostControlsPanel";
import { ModeratorSafetyPanel } from "./components/ModeratorSafetyPanel";

/**
 * Plug-in slots mounted inside dashboard pages so Mahmud delivers H-01..H-14
 * cleanly without modifying shared dashboard page files.
 */
export function MahmudRiderSlot() {
  const { locale } = useLanguage();
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-end">
        <NotificationPanel />
      </div>
      <MyBookingsPanel />
      <SosHoldButton locale={locale} />
      <OfflineNotice />
    </div>
  );
}

export function MahmudHostSlot() {
  const { locale } = useLanguage();
  return (
    <div className="mt-6 space-y-4">
      <div className="flex items-center justify-end">
        <NotificationPanel />
      </div>
      <HostControlsPanel />
      <SosHoldButton locale={locale} />
      <OfflineNotice />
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
      <OfflineNotice />
    </div>
  );
}
