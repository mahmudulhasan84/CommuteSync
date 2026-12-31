"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Globe, Menu, X, ShieldCheck, LogIn, LogOut } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "@/lib/language-context";
import { copy, t } from "@/lib/i18n";

interface SessionUser {
  userId?: string;
  name?: string;
  roles?: Array<"PASSENGER" | "HOST" | "MODERATOR">;
  status?: string;
}

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as { user?: SessionUser };
        return data.user ?? null;
      })
      .then((u) => {
        if (typeof window !== "undefined") {
          if (u) window.sessionStorage.setItem("cs-auth", "1");
          else window.sessionStorage.removeItem("cs-auth");
        }
        if (active) setUser(u);
      })
      .catch(() => {
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem("cs-auth");
        }
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  const primaryRole: "PASSENGER" | "HOST" | "MODERATOR" = user?.roles?.includes(
    "MODERATOR"
  )
    ? "MODERATOR"
    : user?.roles?.includes("HOST")
    ? "HOST"
    : "PASSENGER";

  const dashboardHref =
    primaryRole === "MODERATOR"
      ? "/dashboard/moderator"
      : primaryRole === "HOST"
      ? "/dashboard/host"
      : "/dashboard/rider";

  const roleLabel =
    primaryRole === "MODERATOR"
      ? locale === "en"
        ? "Moderator"
        : "মডারেটর"
      : primaryRole === "HOST"
      ? locale === "en"
        ? "Host"
        : "হোস্ট"
      : locale === "en"
      ? "Rider"
      : "যাত্রী";

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      if (typeof window !== "undefined") {
        window.sessionStorage.removeItem("cs-auth");
      }
      setUser(null);
      setMenuOpen(false);
      router.push("/");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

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

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                item.active
                  ? "text-emerald-brand font-semibold"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-canvas px-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-teal-brand" />
            <span>{t(copy.nav.langToggle, locale)}</span>
          </button>

          {user ? (
            <>
              <Link
                href={dashboardHref}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-emerald-soft/60 px-2.5 text-xs font-semibold text-emerald-dark transition-colors hover:bg-emerald-soft"
                title={user.name ?? roleLabel}
              >
                <span className="max-w-[96px] truncate">{user.name?.split(" ")[0] ?? roleLabel}</span>
                <span className="rounded bg-white/80 px-1.5 py-0.5 text-[10px] font-bold text-emerald-brand">
                  {roleLabel}
                </span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg border border-line bg-canvas px-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink disabled:opacity-50 cursor-pointer"
                aria-label={locale === "en" ? "Sign out" : "লগআউট"}
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{locale === "en" ? "Sign out" : "লগআউট"}</span>
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:bg-tint hover:text-ink"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{locale === "en" ? "Sign in" : "লগইন"}</span>
              </Link>
              <Link
                href="/verify"
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-emerald-brand px-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{t(copy.nav.verifyId, locale)}</span>
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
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
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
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
            <div className="flex flex-col gap-2 border-t border-line pt-3">
              {user ? (
                <>
                  <Link
                    href={dashboardHref}
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex w-full items-center justify-between rounded-lg border border-line bg-emerald-soft/60 px-4 py-2 text-sm font-semibold text-emerald-dark"
                  >
                    <span className="truncate">{user.name ?? roleLabel}</span>
                    <span className="rounded bg-white/80 px-2 py-0.5 text-[11px] text-emerald-brand">
                      {roleLabel}
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-tint disabled:opacity-50 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>{locale === "en" ? "Sign out" : "লগআউট"}</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-line-strong px-4 py-2 text-sm font-semibold text-ink hover:bg-tint"
                  >
                    <LogIn className="h-4 w-4" />
                    <span>{locale === "en" ? "Sign in" : "লগইন"}</span>
                  </Link>
                  <Link
                    href="/verify"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-brand px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    <span>{t(copy.nav.verifyId, locale)}</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
