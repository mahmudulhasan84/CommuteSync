"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Globe,
  Menu,
  X,
  LogOut,
  LogIn,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "@/lib/language-context";
import { NotificationPanel } from "@/features/mahmud/components/NotificationPanel";
import { SosHoldButton } from "@/features/mahmud/components/SosHoldButton";

export interface DashboardNavSection {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: number | string;
}

interface SessionUser {
  userId?: string;
  name?: string;
  email?: string;
  roles?: Array<"PASSENGER" | "HOST" | "MODERATOR">;
  status?: string;
}

interface DashboardShellProps {
  title: string;
  subtitle?: string;
  badge?: React.ReactNode;
  headerActions?: React.ReactNode;
  sections?: DashboardNavSection[];
  activeSection?: string;
  onSectionChange?: (id: string) => void;
  showSos?: boolean;
  activeRideId?: string | null;
  children: React.ReactNode;
}

export function DashboardShell({
  title,
  subtitle,
  badge,
  headerActions,
  sections = [],
  activeSection,
  onSectionChange,
  showSos = true,
  activeRideId = null,
  children,
}: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, toggleLocale } = useLanguage();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [sosFeedback, setSosFeedback] = useState<string | null>(null);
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
        if (active) setUser(null);
      });
    return () => {
      active = false;
    };
  }, [pathname]);

  const allRoles: Array<{
    role: "PASSENGER" | "HOST" | "MODERATOR";
    href: string;
    label: string;
    active: boolean;
  }> = [
    {
      role: "PASSENGER",
      href: "/dashboard/rider",
      label: locale === "en" ? "Rider" : "যাত্রী",
      active: pathname === "/dashboard/rider",
    },
    {
      role: "HOST",
      href: "/dashboard/host",
      label: locale === "en" ? "Host" : "হোস্ট",
      active: pathname === "/dashboard/host",
    },
    {
      role: "MODERATOR",
      href: "/dashboard/moderator",
      label: locale === "en" ? "Mod" : "মড",
      active: pathname === "/dashboard/moderator",
    },
  ];
  const roles = user?.roles?.length
    ? allRoles.filter((r) => user.roles!.includes(r.role))
    : allRoles.filter((r) => r.role !== "MODERATOR");

  const handleSosTrigger = async (coords: { lat?: number; lng?: number }) => {
    if (!activeRideId) {
      setSosFeedback(
        locale === "en"
          ? "No active ride attached today. Call 999 for emergencies."
          : "আজকের কোনো সক্রিয় রাইড যুক্ত নেই। জরুরি হলে ৯৯৯-এ কল করো।"
      );
      return;
    }
    try {
      const res = await fetch("/api/sos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rideId: activeRideId,
          lat: coords.lat,
          lng: coords.lng,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        message?: string;
        error?: { message?: string };
      };
      if (!res.ok) {
        setSosFeedback(
          data.error?.message ||
            (locale === "en"
              ? "Alert failed. Call 999 directly."
              : "SOS পাঠানো যায়নি। সরাসরি ৯৯৯-এ কল করো।")
        );
        return;
      }
      setSosFeedback(
        data.message ||
          (locale === "en"
            ? "Alert sent to moderator. Call 999 for emergencies."
            : "মডারেটরকে জানানো হয়েছে। জরুরি হলে ৯৯৯-এ কল করো।")
      );
    } catch {
      setSosFeedback(
        locale === "en"
          ? "Network error. Call 999 directly."
          : "নেটওয়ার্ক সমস্যা। সরাসরি ৯৯৯-এ কল করো।"
      );
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      if (typeof window !== "undefined") {
        window.sessionStorage.removeItem("cs-auth");
      }
      setUser(null);
      router.push("/");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((p) => p[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "CS";

  const emailDomain = user?.email?.includes("@")
    ? `@${user.email.split("@")[1]}`
    : locale === "en"
    ? "Preview mode"
    : "প্রিভিউ মোড";

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-4">
      <div className="space-y-5">
        {/* Brand */}
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            onClick={() => setSidebarOpen(false)}
          >
            <BrandMark className="h-8 w-8 transition-transform group-hover:scale-105" />
            <span className="text-[17px] font-bold tracking-tight text-ink">
              CommuteSync
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-tint hover:text-ink lg:hidden cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Role switcher pill */}
        <div
          className="grid grid-cols-3 gap-1 rounded-xl bg-tint p-1"
          role="tablist"
          aria-label="Switch dashboard role"
        >
          {roles.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              onClick={() => setSidebarOpen(false)}
              className={`rounded-lg py-1.5 text-center text-xs font-semibold transition-all ${
                r.active
                  ? "bg-emerald-brand text-white shadow-sm"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {r.label}
            </Link>
          ))}
        </div>

        {/* Section nav items */}
        {sections.length > 0 && (
          <nav className="space-y-1" aria-label="Workspace sections">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => {
                    onSectionChange?.(section.id);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "bg-emerald-soft text-emerald-dark font-semibold"
                      : "text-ink-secondary hover:bg-tint hover:text-ink"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-emerald-brand" : "text-ink-muted"
                      }`}
                    />
                    <span className="truncate">{section.label}</span>
                  </span>
                  {section.badge !== undefined && section.badge !== 0 && (
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                        isActive
                          ? "bg-emerald-brand text-white"
                          : "bg-amber-soft text-amber-brand"
                      }`}
                    >
                      {section.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* Bottom fixed safety + user profile */}
      <div className="mt-6 space-y-3">
        {showSos && (
          <div className="space-y-1.5">
            <SosHoldButton
              locale={locale}
              variant="sidebar"
              onTrigger={handleSosTrigger}
            />
            {sosFeedback && (
              <p className="rounded-lg bg-amber-soft px-2.5 py-1.5 text-[10px] leading-snug font-medium text-amber-brand">
                {sosFeedback}
              </p>
            )}
          </div>
        )}

        <div className="border-t border-line pt-3">
          {user ? (
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tint text-xs font-bold text-ink">
                  {initials}
                </div>
                <div className="min-w-0 leading-tight">
                  <span className="block truncate text-xs font-bold text-ink">
                    {user.name ?? "Member"}
                  </span>
                  <span className="block truncate text-[11px] text-ink-muted">
                    {emailDomain}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                title={locale === "en" ? "Sign out" : "লগআউট"}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-tint hover:text-ink disabled:opacity-50 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-line-strong bg-surface text-xs font-semibold text-ink hover:bg-tint"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>{locale === "en" ? "Sign in" : "লগইন"}</span>
              </Link>
              <Link
                href="/verify"
                title={locale === "en" ? "Verify ID" : "আইডি যাচাই"}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-brand text-white hover:bg-emerald-dark"
              >
                <ShieldCheck className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* Desktop fixed sidebar */}
      <aside className="hidden w-[244px] shrink-0 border-r border-line bg-surface lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto clean-scroll">
        {sidebarContent}
      </aside>

      {/* Mobile slide-over sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-[264px] max-w-[82vw] flex-col bg-surface shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main workspace column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean top workspace header */}
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface/92 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink hover:bg-tint lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <h1 className="truncate text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
                {title}
              </h1>
              {badge && <div className="hidden sm:flex items-center">{badge}</div>}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-line bg-canvas px-2.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5 text-teal-brand" />
              <span>{locale === "en" ? "EN | বাং" : "বাং | EN"}</span>
            </button>
            <NotificationPanel compact />
            {headerActions}
          </div>
        </header>

        {/* Main scrollable content area */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {subtitle && (
            <p className="mb-5 text-sm text-ink-secondary">{subtitle}</p>
          )}
          {children}
        </main>
      </div>
    </div>
  );
}
