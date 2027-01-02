import type { ReactNode } from "react";
import { requireDashboardRole } from "@/features/mahmud/lib/server/dashboard-guard";

export const dynamic = "force-dynamic";

export default async function HostDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardRole("HOST", "/dashboard/host");
  return <>{children}</>;
}
