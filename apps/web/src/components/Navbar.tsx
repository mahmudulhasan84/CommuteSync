"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X, ShieldCheck } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "@/lib/language-context";
import { copy, t } from "@/lib/i18n";

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";

  const navItems = [
    { href: isHome ? "#routes" : "/#routes", label: t(copy.nav.routes, locale) },
    { href: isHome ? "#trust" : "/#trust", label: t(copy.nav.howItWorks, locale) },
    { href: isHome ? "#calculator" : "/#calculator", label: t(copy.nav.costSplit, locale) },
    { href: "/dashboard/rider", label: t(copy.nav.dashboards, locale), active: pathname.startsWith("/dashboard") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <BrandMark className="h-8 w-8 transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block text-[17px] font-bold tracking-tight text-ink">
              CommuteSync
            </span>
            <span className="hidden text-[11px] font-medium text-ink-muted sm:block">
              {t(copy.brand.tagline, locale)}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                item.active
                  ? "text-emerald-brand font-semibold"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-teal-brand" />
            <span>{t(copy.nav.langToggle, locale)}</span>
          </button>

          <Link
            href="/verify"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{t(copy.nav.verifyId, locale)}</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1 rounded-lg border border-line bg-canvas px-2.5 text-xs font-semibold text-ink-secondary cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-teal-brand" />
            <span>{locale === "en" ? "বাং" : "EN"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink cursor-pointer"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="border-t border-line pt-3">
              <Link
                href="/verify"
                onClick={() => setMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-brand px-4 py-2.5 text-sm font-semibold text-white"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{t(copy.nav.verifyId, locale)}</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
