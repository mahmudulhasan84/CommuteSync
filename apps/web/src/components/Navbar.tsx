"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Globe,
  Menu,
  X,
  Car,
  Users,
  ShieldCheck,
  Calculator,
  Building2,
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "@/lib/language-context";

interface SessionUser {
  userId?: string;
  name?: string;
  roles?: Array<"PASSENGER" | "HOST" | "MODERATOR">;
  status?: string;
}

const AUTH_CACHE_KEY = "cs-auth-user-cache";
const AUTH_CACHE_TTL_MS = 2 * 60 * 1000; // 2 minutes

let memoryUserCache: { user: SessionUser | null; ts: number } | null = null;
let inFlightAuthFetch: Promise<SessionUser | null> | null = null;

export function clearNavbarAuthCache() {
  memoryUserCache = null;
  if (typeof window !== "undefined") {
    window.sessionStorage.removeItem(AUTH_CACHE_KEY);
    window.sessionStorage.removeItem("cs-auth");
  }
}

function readCachedAuthUser(): { hit: boolean; user: SessionUser | null } {
  const now = Date.now();
  // Only cache signed-in users so logging in from any page is always picked up immediately
  if (memoryUserCache?.user && now - memoryUserCache.ts < AUTH_CACHE_TTL_MS) {
    return { hit: true, user: memoryUserCache.user };
  }
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(AUTH_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { user: SessionUser | null; ts: number };
        if (parsed.user && typeof parsed.ts === "number" && now - parsed.ts < AUTH_CACHE_TTL_MS) {
          memoryUserCache = parsed;
          return { hit: true, user: parsed.user };
        }
      }
    } catch {
      // ignore invalid cache
    }
  }
  return { hit: false, user: null };
}

function writeCachedAuthUser(user: SessionUser | null) {
  if (!user) {
    clearNavbarAuthCache();
    return;
  }
  const entry = { user, ts: Date.now() };
  memoryUserCache = entry;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(AUTH_CACHE_KEY, JSON.stringify(entry));
      window.sessionStorage.setItem("cs-auth", "1");
    } catch {
      // ignore storage quota errors
    }
  }
}

function fetchAuthUserOnce(force = false): Promise<SessionUser | null> {
  if (!force) {
    const cached = readCachedAuthUser();
    if (cached.hit) return Promise.resolve(cached.user);
  }
  if (!inFlightAuthFetch) {
    inFlightAuthFetch = fetch("/api/auth/me", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) return null;
        const data = (await res.json()) as { user?: SessionUser };
        return data.user ?? null;
      })
      .then((u) => {
        writeCachedAuthUser(u);
        return u;
      })
      .catch(() => {
        writeCachedAuthUser(null);
        return null;
      })
      .finally(() => {
        inFlightAuthFetch = null;
      });
  }
  return inFlightAuthFetch;
}

export function Navbar() {
  const { locale, toggleLocale } = useLanguage();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [ridesOpen, setRidesOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    void fetchAuthUserOnce(false).then((u) => {
      if (active) setUser(u);
    });

    const onAuthChanged = () => {
      clearNavbarAuthCache();
      void fetchAuthUserOnce(true).then((u) => {
        if (active) setUser(u);
      });
    };

    window.addEventListener("cs-auth-changed", onAuthChanged);
    return () => {
      active = false;
      window.removeEventListener("cs-auth-changed", onAuthChanged);
    };
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveTab(null);
    }
    setRidesOpen(false);
  }, [isHome, pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setRidesOpen(false);
      }
    };
    if (ridesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [ridesOpen]);

  const primaryRole: "PASSENGER" | "HOST" = user?.roles?.includes("HOST")
    ? "HOST"
    : "PASSENGER";

  const dashboardHref =
    primaryRole === "HOST" ? "/dashboard/host" : "/dashboard/rider";

  const ridesOptions = [
    {
      id: "carpool",
      href: isHome ? "#routes" : "/#routes",
      label: locale === "en" ? "Carpool" : "কারপুল",
      desc:
        locale === "en"
          ? "Verified daily car seat sharing"
          : "যাচাইকৃত প্রতিদিনের গাড়ি শেয়ার",
      icon: Car,
    },
    {
      id: "cng",
      href: isHome ? "#cng-pool" : "/#cng-pool",
      label: locale === "en" ? "CNG Pool" : "সিএনজি পুল",
      desc:
        locale === "en"
          ? "±15 min shared CNG demand pools"
          : "±১৫ মিনিটে শেয়ার্ড সিএনজি পুল",
      icon: Users,
    },
  ];

  const directTabs = [
    {
      id: "fare",
      href: isHome ? "#calculator" : "/#calculator",
      label: locale === "en" ? "Fare Split" : "ভাড়া ভাগ",
      icon: Calculator,
    },
    {
      id: "trust",
      href: isHome ? "#trust" : "/#trust",
      label: locale === "en" ? "Trust & Safety" : "বিশ্বাস ও নিরাপত্তা",
      icon: ShieldCheck,
    },
  ];

  const isRidesActive = isHome && activeTab === "rides";

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/95 backdrop-blur-md">
      {/* Main Desktop + Mobile Top Row */}
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: BrandMark + Campus & Office pill */}
        <div className="flex min-w-0 items-center gap-2.5">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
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

        {/* Center: Rides dropdown + Fare Split + Trust & Safety */}
        <nav
          className="hidden h-full items-stretch gap-1 lg:flex"
          aria-label="Primary"
        >
          {/* Combined Rides Dropdown (Carpool + CNG Pool) */}
          <div ref={dropdownRef} className="relative flex items-stretch">
            <button
              type="button"
              onClick={() => setRidesOpen((prev) => !prev)}
              aria-expanded={ridesOpen}
              aria-haspopup="menu"
              className={`relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-medium transition-colors cursor-pointer ${
                isRidesActive || ridesOpen
                  ? "font-semibold text-emerald-dark"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              <Car className="h-[18px] w-[18px]" strokeWidth={isRidesActive ? 2.2 : 1.75} />
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                {locale === "en" ? "Rides" : "রাইড"}
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${ridesOpen ? "rotate-180" : ""}`}
                />
              </span>
              {isRidesActive && (
                <span className="absolute bottom-0 left-3 right-3 h-[2.5px] rounded-full bg-emerald-brand" />
              )}
            </button>

            {ridesOpen && (
              <div
                role="menu"
                className="absolute left-0 top-[calc(100%+6px)] z-50 w-64 rounded-2xl border border-line bg-surface p-2 shadow-lg"
              >
                {ridesOptions.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      role="menuitem"
                      onClick={() => {
                        setActiveTab("rides");
                        setRidesOpen(false);
                      }}
                      className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-emerald-soft/70"
                    >
                      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-soft text-emerald-dark">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-ink">{item.label}</div>
                        <div className="text-[11px] text-ink-muted">{item.desc}</div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {directTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = isHome && activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-1 px-4 text-xs font-medium transition-colors ${
                  isActive
                    ? "font-semibold text-emerald-dark"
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

        {/* Right: EN/BN toggle + Dashboard (logged in) OR Log in / Join Free */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-bold tracking-wide text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            aria-label={locale === "en" ? "Switch to Bengali" : "Switch to English"}
          >
            <Globe className="h-3.5 w-3.5 text-ink-muted" />
            <span>{locale === "en" ? "EN" : "BN"}</span>
          </button>

          {user ? (
            <Link
              href={dashboardHref}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-brand px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-dark"
            >
              <LayoutDashboard className="h-4 w-4" />
              <span>{locale === "en" ? "Dashboard" : "ড্যাশবোর্ড"}</span>
            </Link>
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

        {/* Mobile Right Controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          {user ? (
            <Link
              href={dashboardHref}
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white"
            >
              <LayoutDashboard className="h-3.5 w-3.5" />
              <span>{locale === "en" ? "Dashboard" : "ড্যাশবোর্ড"}</span>
            </Link>
          ) : (
            <Link
              href="/register"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-lg bg-orange-cta px-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-orange-cta-dark"
            >
              {locale === "en" ? "Join Free" : "যুক্ত হও"}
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

      {/* Mobile Icon Sub-bar (shown on homepage) */}
      {isHome && (
        <div className="grid grid-cols-3 border-t border-line/70 bg-surface lg:hidden">
          <Link
            href="#routes"
            onClick={() => setActiveTab("rides")}
            className={`relative flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors ${
              isRidesActive ? "font-semibold text-emerald-dark" : "text-ink-secondary"
            }`}
          >
            <Car className="h-4 w-4" strokeWidth={isRidesActive ? 2.2 : 1.75} />
            <span className="truncate max-w-full px-1">
              {locale === "en" ? "Rides" : "রাইড"}
            </span>
            {isRidesActive && (
              <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-emerald-brand" />
            )}
          </Link>
          {directTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = isHome && activeTab === tab.id;
            return (
              <Link
                key={tab.id}
                href={tab.href}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition-colors ${
                  isActive ? "font-semibold text-emerald-dark" : "text-ink-secondary"
                }`}
              >
                <Icon className="h-4 w-4" strokeWidth={isActive ? 2.2 : 1.75} />
                <span className="truncate max-w-full px-1">{tab.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full bg-emerald-brand" />
                )}
              </Link>
            );
          })}
        </div>
      )}

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-line bg-surface px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href={isHome ? "#routes" : "/#routes"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              <Car className="h-4 w-4 text-emerald-brand" />
              <span>{locale === "en" ? "Carpool" : "কারপুল"}</span>
            </Link>
            <Link
              href={isHome ? "#cng-pool" : "/#cng-pool"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              <Users className="h-4 w-4 text-emerald-brand" />
              <span>{locale === "en" ? "CNG Pool" : "সিএনজি পুল"}</span>
            </Link>
            <Link
              href={isHome ? "#calculator" : "/#calculator"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              <Calculator className="h-4 w-4 text-emerald-brand" />
              <span>{locale === "en" ? "Fare Split" : "ভাড়া ভাগ"}</span>
            </Link>
            <Link
              href={isHome ? "#trust" : "/#trust"}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-medium text-ink-secondary hover:bg-tint hover:text-ink"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-brand" />
              <span>{locale === "en" ? "Trust & Safety" : "বিশ্বাস ও নিরাপত্তা"}</span>
            </Link>

            <div className="flex items-center gap-2 border-t border-line pt-3">
              <button
                type="button"
                onClick={() => {
                  toggleLocale();
                  setMenuOpen(false);
                }}
                className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-line bg-canvas text-xs font-bold text-ink-secondary cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-teal-brand" />
                <span>{locale === "en" ? "EN" : "BN"}</span>
              </button>
              {user ? (
                <Link
                  href={dashboardHref}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-brand text-xs font-semibold text-white hover:bg-emerald-dark"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Dashboard" : "ড্যাশবোর্ড"}</span>
                </Link>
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
