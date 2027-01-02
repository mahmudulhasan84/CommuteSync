import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Moderator Control Panel",
};
export const dynamic = "force-dynamic";

export default function ModeratorRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
