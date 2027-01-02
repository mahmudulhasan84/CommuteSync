import { redirect } from "next/navigation";
import { getModeratorSessionUser } from "@/features/mahmud/lib/server/session";
import { ModeratorControlCenter } from "@/features/mahmud/components/ModeratorControlCenter";

export const dynamic = "force-dynamic";

export default async function StandaloneModeratorPage() {
  const user = await getModeratorSessionUser();

  if (!user || user.status !== "VERIFIED" || !user.roles.includes("MODERATOR")) {
    redirect("/moderator/login");
  }

  return (
    <ModeratorControlCenter
      moderatorName={user.name}
      moderatorEmail={user.email}
      institutionName={user.institutionName || "All Institutions"}
    />
  );
}
