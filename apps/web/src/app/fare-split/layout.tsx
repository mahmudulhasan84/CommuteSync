import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Fare Split",
};

export default function FareSplitLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
