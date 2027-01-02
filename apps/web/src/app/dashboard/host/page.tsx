"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  CalendarClock,
  KeyRound,
  Fuel,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  CarFront,
  Loader2,
  AlertCircle,
  Plus,
} from "lucide-react";
import {
  DashboardShell,
  type DashboardNavSection,
} from "@/components/DashboardShell";
import { CorridorMapSvg } from "@/components/CorridorMapSvg";
import { CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { formatBDT, formatNumber, t } from "@/lib/i18n";
import { HostControlsPanel } from "@/features/mahmud/components/HostControlsPanel";
import { HostRideManager } from "@/features/alamin/HostRideManager";
import { MonthlyStatementPanel } from "@/features/alamin/MonthlyStatementPanel";
import { ReliabilityPanel } from "@/features/alamin/ReliabilityPanel";

interface HostBookingRow {
  id: string;
  rideId: string;
  fromSeq: number;
  toSeq: number;
  status: string;
  maxSharePoisha: number;
  passenger: { id: string; name: string; email: string; status: string };
  ride: {
    id: string;
    departureAt: string;
    status: string;
    isWomenOnly: boolean;
    route: { code: string; nameEn: string; nameBn: string };
  };
}

export default function HostDashboardPage() {
  const { locale } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");
  const [requests, setRequests] = useState<HostBookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [actingId, setActingId] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings/host", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) {
        setUnauth(true);
        setRequests([]);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        bookings?: HostBookingRow[];
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en"
              ? "Could not load booking requests."
              : "বুকিং অনুরোধ লোড করা যায়নি।")
        );
        return;
      }
      setUnauth(false);
      setRequests(data.bookings ?? []);
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const corridor = CORRIDORS[0]; // Uttara -> Motijheel
  const seatsTotal = 3;
  const acceptedCount = requests.filter(
    (r) => r.status === "ACCEPTED" || r.status === "CHECKED_IN"
  ).length;
  const pendingCount = requests.filter((r) => r.status === "PENDING").length;
  const filledSeats = Math.min(seatsTotal, acceptedCount);
  const monthlyPool = 16800;
  const riderContribution = Math.round(
    (monthlyPool / (seatsTotal + 1)) * filledSeats
  );

  const handleDecision = async (id: string, action: "accept" | "reject") => {
    setActingId(id);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(
        `/api/bookings/${encodeURIComponent(id)}/${action}`,
        { method: "POST" }
      );
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Action failed." : "অ্যাকশন সম্পন্ন হয়নি।")
        );
        return;
      }
      setNotice(
        action === "accept"
          ? locale === "en"
            ? "Seat approved. The boarding PIN was sent only to the passenger."
            : "আসন অনুমোদিত হয়েছে। বোর্ডিং PIN শুধুমাত্র যাত্রীর কাছে পাঠানো হয়েছে।"
          : locale === "en"
          ? "Booking request rejected."
          : "বুকিং অনুরোধ প্রত্যাখ্যান করা হয়েছে।"
      );
      await loadBookings();
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setActingId(null);
    }
  };

  const todayDhaka = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
  }).format(new Date());
  const activeRideId =
    requests.find((r) => {
      if (r.ride.status !== "SCHEDULED" && r.ride.status !== "IN_PROGRESS") {
        return false;
      }
      const rideDay = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Dhaka",
      }).format(new Date(r.ride.departureAt));
      return rideDay === todayDhaka;
    })?.rideId ?? null;

  const sections: DashboardNavSection[] = [
    {
      id: "overview",
      label: locale === "en" ? "Overview" : "ওভারভিউ",
      icon: LayoutDashboard,
    },
    {
      id: "requests",
      label: locale === "en" ? "Seat Requests" : "সিট অনুরোধ",
      icon: Users,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    {
      id: "routes",
      label: locale === "en" ? "My Routes & Schedule" : "রুট ও সময়সূচি",
      icon: CalendarClock,
    },
    {
      id: "checkin",
      label: locale === "en" ? "Boarding PIN Check-in" : "পিন চেক-ইন",
      icon: KeyRound,
    },
    {
      id: "pool",
      label: locale === "en" ? "Monthly Fuel Pool" : "মাসিক জ্বালানি পুল",
      icon: Fuel,
    },
    {
      id: "reliability",
      label: locale === "en" ? "Reliability" : "নির্ভরযোগ্যতা",
      icon: ShieldCheck,
    },
  ];

  const requestsListContent = (
    <div className="space-y-3">
      {notice && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-brand/30 bg-emerald-soft px-3 py-2 text-xs font-medium text-emerald-dark">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex items-center gap-2 py-6 text-xs text-ink-muted">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>
            {locale === "en" ? "Loading requests..." : "অনুরোধ লোড হচ্ছে..."}
          </span>
        </div>
      ) : unauth ? (
        <div className="rounded-xl border border-line bg-canvas p-4 text-xs text-ink-secondary">
          <p>
            {locale === "en"
              ? "Sign in with your verified Host account to manage incoming seat requests."
              : "যাত্রীদের সিট অনুরোধ দেখতে ও অনুমোদন করতে হোস্ট অ্যাকাউন্টে লগইন করো।"}
          </p>
          <Link
            href="/login"
            className="mt-3 inline-flex h-8 items-center rounded-lg bg-emerald-brand px-3.5 text-xs font-semibold text-white hover:bg-emerald-dark"
          >
            {locale === "en" ? "Sign in" : "লগইন করো"}
          </Link>
        </div>
      ) : requests.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
          {locale === "en"
            ? "No incoming booking requests right now."
            : "এই মুহূর্তে কোনো নতুন বুকিং অনুরোধ নেই।"}
        </div>
      ) : (
        requests.map((req) => (
          <div
            key={req.id}
            className="rounded-xl border border-line bg-canvas p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span className="text-sm font-bold text-ink">
                  {req.passenger.name}
                </span>
                <span className="mt-0.5 flex items-center gap-1 text-xs text-emerald-dark">
                  <ShieldCheck className="h-3 w-3 shrink-0" />
                  <span className="truncate">{req.passenger.email}</span>
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-tint px-2 py-0.5 text-[10px] font-semibold text-ink-secondary">
                {req.status}
              </span>
            </div>

            <p className="mt-2 text-xs text-ink-secondary tabular-nums">
              {locale === "en" ? req.ride.route.nameEn : req.ride.route.nameBn}{" "}
              · Stop #{req.fromSeq} → #{req.toSeq}
            </p>

            {req.status === "PENDING" ? (
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  disabled={actingId === req.id}
                  onClick={() => handleDecision(req.id, "accept")}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-brand text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Approve" : "অনুমোদন"}</span>
                </button>
                <button
                  type="button"
                  disabled={actingId === req.id}
                  onClick={() => handleDecision(req.id, "reject")}
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-line-strong bg-surface text-xs font-semibold text-ink-secondary hover:text-ink disabled:opacity-50 cursor-pointer"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Decline" : "বাতিল"}</span>
                </button>
              </div>
            ) : (
              <div
                className={`mt-3 rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold ${
                  req.status === "ACCEPTED" || req.status === "CHECKED_IN"
                    ? "bg-emerald-soft text-emerald-dark"
                    : "bg-tint text-ink-muted"
                }`}
              >
                {req.status === "ACCEPTED"
                  ? locale === "en"
                    ? "Approved (PIN sent to passenger)"
                    : "অনুমোদিত (PIN যাত্রীকে পাঠানো হয়েছে)"
                  : req.status}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );

  return (
    <DashboardShell
      title={locale === "en" ? "Ride Host Console" : "রাইড হোস্ট কনসোল"}
      badge={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-tint px-2.5 py-0.5 text-xs font-semibold text-ink-secondary">
          <CarFront className="h-3.5 w-3.5 text-emerald-brand" />
          {locale === "en" ? "Toyota Axio · White" : "টয়োটা অ্যাক্সিও · সাদা"}
        </span>
      }
      headerActions={
        <button
          type="button"
          onClick={() => setActiveTab("routes")}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-dark cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">
            {locale === "en" ? "New Ride Route" : "নতুন রুট"}
          </span>
        </button>
      }
      sections={sections}
      activeSection={activeTab}
      onSectionChange={setActiveTab}
      activeRideId={activeRideId}
    >
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* KPI row */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? "Seats Filled" : "বুকড আসন সংখ্যা"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
                {formatNumber(filledSeats, locale)} /{" "}
                {formatNumber(seatsTotal, locale)}
              </p>
              <span className="mt-1 block text-xs text-ink-muted tabular-nums">
                {formatNumber(Math.max(0, seatsTotal - filledSeats), locale)}{" "}
                {locale === "en" ? "open seat(s) today" : "ফাঁকা আসন আজ"}
              </span>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? "Total Route Cost" : "মোট রুট খরচ"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
                {formatBDT(monthlyPool, locale)}
              </p>
              <span className="mt-1 block text-xs text-ink-muted tabular-nums">
                {locale === "en"
                  ? `Host pays remaining: ${formatBDT(Math.max(0, monthlyPool - riderContribution), locale)}`
                  : `হোস্টের বাকি অংশ: ${formatBDT(Math.max(0, monthlyPool - riderContribution), locale)}`}
              </span>
            </div>

            <div className="rounded-2xl border border-emerald-brand/20 bg-emerald-soft p-5">
              <span className="text-xs font-medium text-emerald-dark">
                {locale === "en" ? "Collected from Riders" : "যাত্রীদের থেকে আদায়"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-emerald-dark tabular-nums">
                {formatBDT(riderContribution, locale)}
              </p>
              <span className="mt-1 block text-xs text-emerald-dark/80">
                {filledSeats > 0
                  ? locale === "en"
                    ? `Projected share from ${filledSeats} rider(s)`
                    : `${formatNumber(filledSeats, locale)} জন যাত্রীর আনুমানিক শেয়ার`
                  : locale === "en"
                  ? "No filled seats yet — ৳0 collected"
                  : "এখনো কোনো সিট ভরেনি — ৳০ আদায়"}
              </span>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Active Route + Vehicle Seat Layout */}
            <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-ink">
                    {locale === "en"
                      ? "Active Route & Vehicle Seats"
                      : "প্রকাশিত রুট ও গাড়ির আসন"}
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {t(corridor.name, locale)} · 07:45 AM
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("checkin")}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-canvas px-3 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
                >
                  <KeyRound className="h-3.5 w-3.5 text-teal-brand" />
                  <span>
                    {locale === "en" ? "Verify PIN" : "পিন যাচাই"}
                  </span>
                </button>
              </div>

              <div className="mt-4">
                <CorridorMapSvg
                  corridor={corridor}
                  pickupIndex={0}
                  dropoffIndex={6}
                  locale={locale}
                  compact
                />
              </div>

              {/* Seat Inventory Visual */}
              <div className="mt-5 border-t border-line pt-4">
                <span className="block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Vehicle seat layout" : "গাড়ির আসন অবস্থা"}
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <div className="rounded-xl border border-ink bg-ink p-3 text-center text-xs font-semibold text-white">
                    {locale === "en" ? "Host (You)" : "হোস্ট (তুমি)"}
                  </div>
                  {Array.from({ length: seatsTotal }).map((_, idx) => {
                    const filled = idx < filledSeats;
                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border p-3 text-center text-xs font-semibold ${
                          filled
                            ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                            : "border-dashed border-line-strong bg-canvas text-ink-muted"
                        }`}
                      >
                        {filled
                          ? locale === "en"
                            ? "Reserved"
                            : "বুকড"
                          : locale === "en"
                          ? "Open seat"
                          : "ফাঁকা আসন"}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Incoming Seat Requests */}
            <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-ink">
                  {locale === "en"
                    ? "Incoming Seat Requests"
                    : "ভেরিফায়েড যাত্রীর অনুরোধ"}
                </h2>
                <span className="rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary tabular-nums">
                  {formatNumber(pendingCount, locale)}{" "}
                  {locale === "en" ? "pending" : "টি পেন্ডিং"}
                </span>
              </div>
              {requestsListContent}
            </section>
          </div>
        </div>
      )}

      {activeTab === "requests" && (
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
          <h2 className="mb-4 text-base font-bold text-ink">
            {locale === "en" ? "All Seat Requests" : "সকল সিট অনুরোধ"}
          </h2>
          {requestsListContent}
        </section>
      )}

      {activeTab === "routes" && <HostRideManager />}

      {activeTab === "checkin" && <HostControlsPanel />}

      {activeTab === "pool" && <MonthlyStatementPanel role="HOST" />}

      {activeTab === "reliability" && <ReliabilityPanel role="HOST" />}
    </DashboardShell>
  );
}
