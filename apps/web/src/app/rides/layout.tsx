import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Rides — Carpool, Microbus & CNG Pool",
};

export default function RidesLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
