import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "Verify Campus / Office ID" };

export default function VerifyLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
