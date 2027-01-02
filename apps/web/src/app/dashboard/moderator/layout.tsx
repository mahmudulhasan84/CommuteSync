import type { ReactNode } from "react";
import { requireDashboardRole } from "@/features/mahmud/lib/server/dashboard-guard";

export const dynamic = "force-dynamic";

export default async function ModeratorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireDashboardRole("MODERATOR", "/dashboard/moderator");
  return <>{children}</>;
}
