"use client";

import React from "react";
import { OverdueBanner } from "./OverdueBanner";
import { RouteMatcherWidget } from "./RouteMatcherWidget";
import { CostQuoteCard } from "./CostQuoteCard";
import { MonthlyStatementPanel } from "./MonthlyStatementPanel";
import { WaitlistPanel } from "./WaitlistPanel";
import { DemandPoolPanel } from "./DemandPoolPanel";
import { ReliabilityPanel } from "./ReliabilityPanel";
import { StopPickerWidget } from "./StopPickerWidget";
import { HostRideManager } from "./HostRideManager";
import { ModeratorWorkerMonitor } from "./ModeratorWorkerMonitor";
import { ModeratorStopManager } from "./ModeratorStopManager";

/**
 * Plug-in slots mounted inside dashboard pages so Alamin can build A-01..A-12
 * without editing shared dashboard page files.
 */
export function AlaminRiderSlot() {
  return (
    <div className="space-y-6">
      <OverdueBanner />
      <RouteMatcherWidget />
      <CostQuoteCard />
      <MonthlyStatementPanel role="PASSENGER" />
      <WaitlistPanel />
      <DemandPoolPanel />
      <ReliabilityPanel role="PASSENGER" />
      <StopPickerWidget />
    </div>
  );
}

export function AlaminHostSlot() {
  return (
    <div className="space-y-6">
      <HostRideManager />
      <MonthlyStatementPanel role="HOST" />
      <ReliabilityPanel role="HOST" />
    </div>
  );
}

export function AlaminModeratorSlot() {
  return (
    <div className="space-y-6">
      <ModeratorWorkerMonitor />
      <ModeratorStopManager />
    </div>
  );
}
