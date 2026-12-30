"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserRound, CarFront, ShieldAlert, ShieldCheck } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useLanguage } from "@/lib/language-context";

interface DashboardShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function DashboardShell({ title, subtitle, children }: DashboardShellProps) {
  const pathname = usePathname();
  const { locale } = useLanguage();

  const tabs = [
    {
      href: "/dashboard/rider",
      label: locale === "en" ? "Rider" : "যাত্রী",
      icon: UserRound,
      active: pathname === "/dashboard/rider",
    },
    {
      href: "/dashboard/host",
      label: locale === "en" ? "Ride Host" : "রাইড হোস্ট",
      icon: CarFront,
      active: pathname === "/dashboard/host",
    },
    {
      href: "/dashboard/moderator",
      label: locale === "en" ? "Moderator" : "মডারেটর",
      icon: ShieldAlert,
      active: pathname === "/dashboard/moderator",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <div className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-0 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-ink-secondary">{subtitle}</p>
            </div>
            <Link
              href="/verify"
              className="inline-flex h-9 shrink-0 items-center gap-1.5 self-start rounded-lg bg-emerald-soft px-3 text-xs font-semibold text-emerald-dark hover:bg-emerald-100 sm:self-auto"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {locale === "en"
                  ? "Preview mode · Verified community"
                  : "প্রিভিউ মোড · ভেরিফায়েড কমিউনিটি"}
              </span>
            </Link>
          </div>

          <div className="mt-6 flex gap-1 overflow-x-auto" role="tablist" aria-label="Role dashboards">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  role="tab"
                  aria-selected={tab.active}
                  className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition-colors ${
                    tab.active
                      ? "border-emerald-brand text-emerald-dark"
                      : "border-transparent text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <Footer />
    </div>
  );
}
