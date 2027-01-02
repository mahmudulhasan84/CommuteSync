"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  CalendarCheck2,
  MapPin,
  Receipt,
  Users,
  ShieldCheck,
  Clock,
  CheckCircle2,
  CalendarX2,
} from "lucide-react";
import {
  DashboardShell,
  type DashboardNavSection,
} from "@/components/DashboardShell";
import { CorridorMapSvg } from "@/components/CorridorMapSvg";
import { CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { useIsFemale } from "@/lib/use-is-female";
import { formatBDT, formatNumber, t } from "@/lib/i18n";
import { MyBookingsPanel } from "@/features/mahmud/components/MyBookingsPanel";
import { OverdueBanner } from "@/features/alamin/OverdueBanner";
import { RouteMatcherWidget } from "@/features/alamin/RouteMatcherWidget";
import { CostQuoteCard } from "@/features/alamin/CostQuoteCard";
import { MonthlyStatementPanel } from "@/features/alamin/MonthlyStatementPanel";
import { WaitlistPanel } from "@/features/alamin/WaitlistPanel";
import { DemandPoolPanel } from "@/features/alamin/DemandPoolPanel";
import { ReliabilityPanel } from "@/features/alamin/ReliabilityPanel";
import { StopPickerWidget } from "@/features/alamin/StopPickerWidget";

const WEEKDAYS = [
  { id: "sun", en: "Sun", bn: "রবি" },
  { id: "mon", en: "Mon", bn: "সোম" },
  { id: "tue", en: "Tue", bn: "মঙ্গল" },
  { id: "wed", en: "Wed", bn: "বুধ" },
  { id: "thu", en: "Thu", bn: "বৃহস্পতি" },
];

export default function RiderDashboardPage() {
  const { locale } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");
  const [bookedDays, setBookedDays] = useState<string[]>([
    "sun",
    "mon",
    "tue",
    "wed",
    "thu",
  ]);
  const isFemale = useIsFemale();
  const [womenOnly, setWomenOnly] = useState(false);

  const corridor = CORRIDORS[1]; // Mirpur 10 -> BUET
  const dailyShare = 138;
  const monthlyEstimate = bookedDays.length * 4 * dailyShare;
  const soloMonthly = bookedDays.length * 4 * 420;
  const savedMonthly = Math.max(0, soloMonthly - monthlyEstimate);

  const toggleDay = (id: string) => {
    setBookedDays((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nowDhaka = new Date();
  const formatMonthLabel = (offset: number, lang: "en" | "bn") => {
    const d = new Date(nowDhaka.getFullYear(), nowDhaka.getMonth() - offset, 1);
    return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-US", {
      month: "long",
      year: "numeric",
      timeZone: "Asia/Dhaka",
    }).format(d);
  };
  const currentMonthEn = formatMonthLabel(0, "en");
  const currentMonthBn = formatMonthLabel(0, "bn");

  const ledgerRows = [
    {
      month: { en: currentMonthEn, bn: currentMonthBn },
      trips: bookedDays.length * 4,
      amount: monthlyEstimate,
      status: { en: "Live", bn: "চলমান" },
    },
    {
      month: { en: formatMonthLabel(1, "en"), bn: formatMonthLabel(1, "bn") },
      trips: 0,
      amount: 0,
      status: { en: "No dues", bn: "বাকি নেই" },
    },
    {
      month: { en: formatMonthLabel(2, "en"), bn: formatMonthLabel(2, "bn") },
      trips: 0,
      amount: 0,
      status: { en: "No dues", bn: "বাকি নেই" },
    },
  ];

  const sections: DashboardNavSection[] = [
    {
      id: "overview",
      label: locale === "en" ? "Overview" : "ওভারভিউ",
      icon: LayoutDashboard,
    },
    {
      id: "bookings",
      label: locale === "en" ? "My Bookings" : "আমার বুকিং",
      icon: CalendarCheck2,
    },
    {
      id: "routes",
      label: locale === "en" ? "Find Routes & Stops" : "রুট ও স্টপেজ",
      icon: MapPin,
    },
    {
      id: "ledger",
      label: locale === "en" ? "Monthly Ledger" : "মাসিক হিসাব",
      icon: Receipt,
    },
    {
      id: "waitlist",
      label: locale === "en" ? "Waitlist & Pools" : "ওয়েটলিস্ট ও পুল",
      icon: Users,
    },
    {
      id: "reliability",
      label: locale === "en" ? "Reliability" : "নির্ভরযোগ্যতা",
      icon: ShieldCheck,
    },
  ];

  return (
    <DashboardShell
      title={locale === "en" ? "Rider Overview" : "যাত্রী ড্যাশবোর্ড"}
      badge={
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-xs font-semibold text-emerald-dark">
          <ShieldCheck className="h-3 w-3" />
          @buet.ac.bd
        </span>
      }
      headerActions={
        <button
          type="button"
          onClick={() => setActiveTab("bookings")}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink transition-colors hover:bg-tint cursor-pointer"
        >
          <CalendarX2 className="h-3.5 w-3.5 text-teal-brand" />
          <span className="hidden sm:inline">
            {locale === "en" ? "Skip Today" : "আজ বাদ দাও"}
          </span>
        </button>
      }
      sections={sections}
      activeSection={activeTab}
      onSectionChange={setActiveTab}
    >
      {/* Top Overdue Banner (only renders when overdue or relevant) */}
      <div className="mb-5">
        <OverdueBanner />
      </div>

      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Top KPI strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? "Booked days / week" : "সপ্তাহে বুক করা দিন"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
                {formatNumber(bookedDays.length, locale)} /{" "}
                {formatNumber(5, locale)}
              </p>
              <span className="mt-1 block text-xs text-ink-muted">
                {locale === "en" ? "Sun – Thu commute" : "রবি – বৃহস্পতি যাতায়াত"}
              </span>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? `${currentMonthEn} estimate` : `${currentMonthBn}-এর আনুমানিক খরচ`}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
                {formatBDT(monthlyEstimate, locale)}
              </p>
              <span className="mt-1 block text-xs text-ink-muted">
                {locale === "en"
                  ? "Total monthly contribution"
                  : "মোট মাসিক কন্ট্রিবিউশন"}
              </span>
            </div>

            <div className="rounded-2xl border border-emerald-brand/20 bg-emerald-soft p-5">
              <span className="text-xs font-medium text-emerald-dark">
                {locale === "en" ? "Monthly savings" : "আনুমানিক মাসিক সাশ্রয়"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-emerald-dark tabular-nums">
                {formatBDT(savedMonthly, locale)}
              </p>
              <span className="mt-1 block text-xs text-emerald-dark/80">
                {locale === "en"
                  ? "vs. individual rides"
                  : "একা যাতায়াতের তুলনায়"}
              </span>
            </div>
          </div>

          {/* Balanced 2-column Bento grid */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Active Commute Pass */}
            <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-ink">
                    {locale === "en"
                      ? "Active Commute Pass"
                      : "সক্রিয় নিয়মিত আসন"}
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {t(corridor.name, locale)}
                  </p>
                </div>
                <span className="rounded-lg border border-emerald-brand/25 bg-emerald-soft px-2.5 py-1 text-xs font-bold text-emerald-dark tabular-nums">
                  {locale === "en" ? "PIN: 4829" : "পিন: ৪৮২৯"}
                </span>
              </div>

              <div className="mt-4">
                <CorridorMapSvg
                  corridor={corridor}
                  pickupIndex={1}
                  dropoffIndex={5}
                  locale={locale}
                  compact
                />
              </div>

              <div className="mt-4 grid gap-3 rounded-xl border border-line bg-canvas p-3.5 text-xs sm:grid-cols-3">
                <div className="flex items-center gap-2 text-ink-secondary">
                  <Clock className="h-4 w-4 shrink-0 text-teal-brand" />
                  <div>
                    <span className="block text-ink-muted">
                      {locale === "en" ? "Pickup time" : "ওঠার সময়"}
                    </span>
                    <span className="font-semibold text-ink tabular-nums">
                      {locale === "en" ? "07:52 AM" : "সকাল ০৭:৫২"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-ink-secondary">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-brand" />
                  <div>
                    <span className="block text-ink-muted">
                      {locale === "en" ? "Boarding stop" : "স্টপেজ"}
                    </span>
                    <span className="font-semibold text-ink">
                      {locale === "en" ? "Kazipara" : "কাজীপাড়া"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-ink-secondary">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-brand" />
                  <div>
                    <span className="block text-ink-muted">
                      {locale === "en" ? "Ride host" : "রাইড হোস্ট"}
                    </span>
                    <span className="font-semibold text-ink">
                      {locale === "en" ? "Sadia Islam" : "সাদিয়া ইসলাম"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Compact weekday toggle pills */}
              <div className="mt-5 border-t border-line pt-4">
                <span className="block text-xs font-semibold text-ink-secondary">
                  {locale === "en"
                    ? "Schedule active for (tap to skip a day):"
                    : "সক্রিয় দিনসমূহ (বাদ দিতে ট্যাপ করো):"}
                </span>
                <div className="mt-2.5 grid grid-cols-5 gap-2">
                  {WEEKDAYS.map((day) => {
                    const active = bookedDays.includes(day.id);
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => toggleDay(day.id)}
                        aria-pressed={active}
                        className={`rounded-xl border px-2 py-2.5 text-center transition-colors cursor-pointer ${
                          active
                            ? "border-emerald-brand/40 bg-emerald-soft text-emerald-dark"
                            : "border-line bg-canvas text-ink-muted hover:text-ink"
                        }`}
                      >
                        <span className="block text-xs font-bold">
                          {active ? "✓ " : ""}
                          {day[locale]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Right: Monthly Ledger summary + Upcoming Rides */}
            <div className="space-y-6 lg:col-span-5">
              <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-ink">
                    {locale === "en" ? "Monthly Ledger" : "মাসিক হিসাব"}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("ledger")}
                    className="text-xs font-semibold text-emerald-brand hover:underline cursor-pointer"
                  >
                    {locale === "en" ? "View full statement" : "বিস্তারিত দেখো"}
                  </button>
                </div>

                <div className="mt-4 divide-y divide-line">
                  {ledgerRows.map((row) => (
                    <div
                      key={row.month.en}
                      className="flex items-center justify-between gap-3 py-3 text-sm"
                    >
                      <span className="font-medium text-ink">
                        {t(row.month, locale)} —{" "}
                        <span className="font-bold tabular-nums">
                          {formatBDT(row.amount, locale)}
                        </span>
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          row.status.en === "Settled"
                            ? "border border-line bg-canvas text-ink-secondary"
                            : "bg-emerald-brand text-white"
                        }`}
                      >
                        {t(row.status, locale)}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-ink">
                    {locale === "en" ? "Upcoming Rides" : "আসন্ন রাইড"}
                  </h2>
                  {isFemale && (
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary cursor-pointer">
                      <span>{locale === "en" ? "Women-only" : "শুধু নারী"}</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={womenOnly}
                        onClick={() => setWomenOnly((v) => !v)}
                        className={`relative h-5 w-9 rounded-full transition-colors cursor-pointer ${
                          womenOnly ? "bg-emerald-brand" : "bg-line-strong"
                        }`}
                      >
                        <span
                          className={`block h-3.5 w-3.5 rounded-full bg-white shadow transition-transform ${
                            womenOnly ? "translate-x-4.5" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </label>
                  )}
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3.5 py-3 text-xs">
                    <span className="font-semibold text-ink tabular-nums">
                      {locale === "en"
                        ? "07:52 AM · Kazipara → BUET"
                        : "সকাল ০৭:৫২ · কাজীপাড়া → বুয়েট"}
                    </span>
                    <span className="shrink-0 rounded-full bg-emerald-soft px-2 py-0.5 text-[10px] font-bold text-emerald-dark">
                      {locale === "en" ? "Verified Host" : "ভেরিফায়েড"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas px-3.5 py-3 text-xs">
                    <span className="font-semibold text-ink tabular-nums">
                      {locale === "en"
                        ? "05:15 PM · BUET → Kazipara"
                        : "বিকাল ০৫:১৫ · বুয়েট → কাজীপাড়া"}
                    </span>
                    <span className="shrink-0 rounded-full bg-emerald-soft px-2 py-0.5 text-[10px] font-bold text-emerald-dark">
                      {locale === "en" ? "Verified Host" : "ভেরিফায়েড"}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {activeTab === "bookings" && <MyBookingsPanel />}

      {activeTab === "routes" && (
        <div className="space-y-6">
          <RouteMatcherWidget />
          <div className="grid gap-6 lg:grid-cols-2">
            <StopPickerWidget />
            <CostQuoteCard />
          </div>
        </div>
      )}

      {activeTab === "ledger" && <MonthlyStatementPanel role="PASSENGER" />}

      {activeTab === "waitlist" && (
        <div className="space-y-6">
          <WaitlistPanel />
          <DemandPoolPanel />
        </div>
      )}

      {activeTab === "reliability" && <ReliabilityPanel role="PASSENGER" />}
    </DashboardShell>
  );
}
