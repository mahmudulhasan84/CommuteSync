import type { Metadata } from "next";
import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/features/mahmud/lib/server/session";

export const metadata: Metadata = { title: "Create Account" };
export const dynamic = "force-dynamic";

export default async function RegisterLayout({ children }: { children: ReactNode }) {
  const user = await getSessionUser();
  if (user) {
    if (user.status === "PENDING") {
      redirect("/pending-verification");
    }
    if (user.roles.includes("HOST")) {
      redirect("/dashboard/host");
    }
    redirect("/dashboard/rider");
  }
  return <>{children}</>;
}
