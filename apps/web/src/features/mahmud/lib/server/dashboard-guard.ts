import { redirect } from "next/navigation";
import { getSessionUser } from "./session";
import type { RoleCode } from "../auth-rules";

/**
 * Server-side guard for dashboard layouts.
 * Verifies the real `cs_session` HttpOnly cookie, fresh DB user status, and exact role.
 */
export async function requireDashboardRole(requiredRole: RoleCode, path: string) {
  const user = await getSessionUser();

  if (!user) {
    redirect(`/login?next=${encodeURIComponent(path)}`);
  }

  if (user.status === "SUSPENDED") {
    redirect("/forbidden");
  }

  if (user.status !== "VERIFIED") {
    redirect("/pending-verification");
  }

  if (!user.roles.includes(requiredRole)) {
    redirect("/forbidden");
  }

  return user;
}
