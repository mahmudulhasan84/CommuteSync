"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Globe,
  Menu,
  X,
  Car,
  Users,
  Shield,
  Calculator,
  LogOut,
  Building2,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { NotificationPanel } from "@/features/mahmud/components/NotificationPanel";
import { useLanguage } from "@/lib/language-context";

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
  const [activeTab, setActiveTab] = useState<string>("carpool");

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

  const iconTabs = [
    {
      id: "carpool",
      href: isHome ? "#routes" : "/#routes",
      label: locale === "en" ? "Carpool" : "কারপুল",
      icon: Car,
    },
    {
      id: "cng",
      href: isHome ? "#cng-pool" : "/#cng-pool",
      label: locale === "en" ? "CNG Pool" : "সিএনজি পুল",
      icon: Users,
    },
    {
      id: "women",
      href: isHome ? "#trust" : "/#trust",
      label: locale === "en" ? "Women-Only" : "শুধু নারী",
      icon: Shield,
    },
    {
      id: "fare",
      href: isHome ? "#calculator" : "/#calculator",
      label: locale === "en" ? "Fare Split" : "ভাড়া ভাগ",
      icon: Calculator,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/95 backdrop-blur-md">
      {/* Main Desktop + Mobile Top Row */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Single BrandMark + Campus & Office pill */}
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/" className="flex shrink-0 items-center gap-2.5 group">
            <BrandMark className="h-8 w-8 transition-transform group-hover:scale-105" />
            <span className="text-[17px] font-bold tracking-tight text-ink">
              CommuteSync
            </span>
          </Link>
          <span className="hidden items-center gap-1 rounded-full border border-emerald-200 bg-emerald-soft px-2.5 py-0.5 text-[11px] font-semibold text-emerald-dark xl:inline-flex">
            <Building2 className="h-3 w-3" />
            {locale === "en" ? "Campus & Office" : "ক্যাম্পাস ও অফিস"}
          </span>
        </div>

        {/* Center: Concept 1F Icon-Stacked Navigation Tabs (Desktop) */}
        <nav
          className="hidden h-full items-stretch gap-1 lg:flex"
          aria-label="Primary"
        >
          {iconTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-emerald-dark font-semibold"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="whitespace-nowrap">{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-emerald-brand" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language pill + Log in + Orange Join Free */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-ink-muted" />
            <span>{locale === "en" ? "বাংলা" : "English"}</span>
          </button>

          {user ? (
            <>
              <NotificationPanel compact />
              <Link
                href={dashboardHref}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-emerald-soft/70 px-2.5 text-xs font-semibold text-emerald-dark transition-colors hover:bg-emerald-soft"
                title={user.name ?? roleLabel}
              >
                <span className="max-w-[96px] truncate">
                  {user.name?.split(" ")[0] ?? roleLabel}
                </span>
                <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold text-emerald-brand">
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
                className="whitespace-nowrap px-2.5 py-1.5 text-sm font-semibold text-ink-secondary transition-colors hover:text-ink"
              >
                {locale === "en" ? "Log in" : "লগইন"}
              </Link>
              <Link
                href="/register"
                className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-orange-cta px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-cta-dark"
              >
                {locale === "en" ? "Join Free" : "ফ্রিতে যুক্ত হও"}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right Controls (Concept 1F mobile header) */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          {!user ? (
            <Link
              href="/register"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-orange-cta px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-orange-cta-dark"
            >
              {locale === "en" ? "Join Free" : "যুক্ত হও"}
            </Link>
          ) : (
            <Link
              href={dashboardHref}
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white"
            >
              {roleLabel}
            </Link>
          )}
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

      {/* Mobile Icon Sub-bar (shown on homepage matching Concept 1F mobile mockup) */}
      {isHome && (
        <div className="grid grid-cols-4 border-t border-line/70 bg-surface lg:hidden">
          {iconTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors ${
                  isActive
                    ? "text-emerald-dark font-semibold"
                    : "text-ink-secondary"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="truncate max-w-full px-1">{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] rounded-full bg-emerald-brand" />
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2.5">
            <Link
              href="/dashboard/rider"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              {locale === "en" ? "Rider Workspace" : "যাত্রী ড্যাশবোর্ড"}
            </Link>
            <Link
              href="/dashboard/host"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              {locale === "en" ? "Host Console" : "হোস্ট কনসোল"}
            </Link>
            <Link
              href="/verify"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              {locale === "en" ? "Verify Campus / Office ID" : "ক্যাম্পাস / অফিস আইডি যাচাই"}
            </Link>

            <div className="flex items-center gap-2 border-t border-line pt-3">
              <button
                type="button"
                onClick={() => {
                  toggleLocale();
                  setMenuOpen(false);
                }}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-canvas text-xs font-semibold text-ink-secondary cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-teal-brand" />
                <span>{locale === "en" ? "বাংলায় দেখো" : "Switch to English"}</span>
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-line-strong text-xs font-semibold text-ink hover:bg-tint disabled:opacity-50 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Sign out" : "লগআউট"}</span>
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-line-strong text-xs font-semibold text-ink hover:bg-tint"
                >
                  {locale === "en" ? "Log in" : "লগইন"}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
