import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Trust & Safety",
};

export default function TrustSafetyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
