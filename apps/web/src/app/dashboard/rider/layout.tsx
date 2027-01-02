import type { ReactNode } from "react";
import { requireDashboardRole } from "@/features/mahmud/lib/server/dashboard-guard";

export const dynamic = "force-dynamic";

export default async function RiderDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardRole("PASSENGER", "/dashboard/rider");
  return <>{children}</>;
}
