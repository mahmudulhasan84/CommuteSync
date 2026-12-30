"use client";

import React, { useState } from "react";
import { CalendarCheck2, CheckCircle2, Clock, ShieldCheck, Receipt, MapPin } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { CorridorMapSvg } from "@/components/CorridorMapSvg";
import { CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { formatBDT, formatNumber, t } from "@/lib/i18n";
import { MahmudRiderSlot } from "@/features/mahmud";
import { AlaminRiderSlot } from "@/features/alamin";

const WEEKDAYS = [
  { id: "sun", en: "Sun", bn: "রবি" },
  { id: "mon", en: "Mon", bn: "সোম" },
  { id: "tue", en: "Tue", bn: "মঙ্গল" },
  { id: "wed", en: "Wed", bn: "বুধ" },
  { id: "thu", en: "Thu", bn: "বৃহস্পতি" },
];

export default function RiderDashboardPage() {
  const { locale } = useLanguage();
  const [bookedDays, setBookedDays] = useState<string[]>(["sun", "mon", "tue", "wed", "thu"]);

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

  const ledgerRows = [
    {
      month: { en: "November 2026", bn: "নভেম্বর ২০২৬" },
      trips: 20,
      amount: 2760,
      status: { en: "Settled", bn: "পরিশোধিত" },
    },
    {
      month: { en: "October 2026", bn: "অক্টোবর ২০২৬" },
      trips: 18,
      amount: 2484,
      status: { en: "Settled", bn: "পরিশোধিত" },
    },
    {
      month: { en: "December 2026 (live)", bn: "ডিসেম্বর ২০২৬ (চলমান)" },
      trips: bookedDays.length * 4,
      amount: monthlyEstimate,
      status: { en: "Accruing", bn: "চলমান" },
    },
  ];

  return (
    <DashboardShell
      title={locale === "en" ? "Rider workspace" : "যাত্রী ড্যাশবোর্ড"}
      subtitle={
        locale === "en"
          ? "Manage recurring Sun–Thu seat reservations and review your automated monthly share."
          : "রবি–বৃহস্পতি আসন বুকিং পরিচালনা করো এবং মাসিক খরচের হিসাব দেখো।"
      }
    >
      {/* Top KPI strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Booked days / week" : "সপ্তাহে বুক করা দিন"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatNumber(bookedDays.length, locale)} / {formatNumber(5, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Projected December share" : "ডিসেম্বরের আনুমানিক খরচ"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatBDT(monthlyEstimate, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-emerald-soft p-5">
          <span className="text-xs font-medium text-emerald-dark">
            {locale === "en" ? "Estimated monthly savings" : "আনুমানিক মাসিক সাশ্রয়"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-emerald-dark tabular-nums">
            {formatBDT(savedMonthly, locale)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left: Active pass + Weekly Booking Toggle */}
        <div className="space-y-6 lg:col-span-7">
          <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-ink">
                  {locale === "en" ? "Active recurring seat" : "সক্রিয় নিয়মিত আসন"}
                </h2>
                <p className="mt-1 text-xs text-ink-secondary">
                  {t(corridor.name, locale)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-1 text-xs font-semibold text-emerald-dark">
                <ShieldCheck className="h-3.5 w-3.5" />
                @buet.ac.bd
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

            <div className="mt-4 grid gap-3 rounded-xl bg-canvas p-4 text-xs sm:grid-cols-3">
              <div className="flex items-center gap-2 text-ink-secondary">
                <Clock className="h-4 w-4 text-teal-brand" />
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
                <MapPin className="h-4 w-4 text-emerald-brand" />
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
                <CheckCircle2 className="h-4 w-4 text-emerald-brand" />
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
          </section>

          <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <CalendarCheck2 className="h-5 w-5 text-emerald-brand" />
              <h2 className="text-base font-bold text-ink">
                {locale === "en"
                  ? "Daily seat schedule (Sun–Thu)"
                  : "সাপ্তাহিক আসন বুকিং (রবি–বৃহস্পতি)"}
              </h2>
            </div>
            <p className="mt-1 text-xs text-ink-secondary">
              {locale === "en"
                ? "Toggle any weekday off before 10 PM to release your seat and update your monthly ledger share automatically."
                : "যেকোনো দিন বন্ধ করলে আসনটি ফাঁকা হয়ে যাবে এবং মাসিক খরচ স্বয়ংক্রিয়ভাবে কমে যাবে।"}
            </p>

            <div className="mt-4 grid grid-cols-5 gap-2">
              {WEEKDAYS.map((day) => {
                const active = bookedDays.includes(day.id);
                return (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => toggleDay(day.id)}
                    aria-pressed={active}
                    className={`rounded-xl border px-2 py-3.5 text-center transition-colors cursor-pointer ${
                      active
                        ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                        : "border-line bg-canvas text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span className="block text-sm font-bold">{day[locale]}</span>
                    <span className="mt-1 block text-[11px] font-medium">
                      {active
                        ? locale === "en"
                          ? "Booked"
                          : "বুকড"
                        : locale === "en"
                        ? "Skip"
                        : "বাদ"}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Automated Monthly Ledger */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-teal-brand" />
            <h2 className="text-base font-bold text-ink">
              {locale === "en" ? "Automated monthly ledger" : "স্বয়ংক্রিয় মাসিক হিসাব"}
            </h2>
          </div>
          <p className="mt-1 text-xs text-ink-secondary">
            {locale === "en"
              ? "Calculated by the Monthly Cost Split Service from your booked attendance."
              : "মাসিক খরচ ভাগাভাগির ব্যাকগ্রাউন্ড সার্ভিস থেকে উপস্থিতির ভিত্তিতে হিসাবকৃত।"}
          </p>

          <div className="mt-5 divide-y divide-line rounded-xl border border-line bg-canvas">
            {ledgerRows.map((row) => (
              <div
                key={row.month.en}
                className="flex items-center justify-between gap-3 px-4 py-3.5"
              >
                <div>
                  <span className="block text-sm font-semibold text-ink">
                    {t(row.month, locale)}
                  </span>
                  <span className="text-xs text-ink-muted tabular-nums">
                    {formatNumber(row.trips, locale)} {locale === "en" ? "commute days" : "দিন"}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-sm font-bold text-ink tabular-nums">
                    {formatBDT(row.amount, locale)}
                  </span>
                  <span
                    className={`text-[11px] font-semibold ${
                      row.status.en === "Settled"
                        ? "text-emerald-brand"
                        : "text-amber-brand"
                    }`}
                  >
                    {t(row.status, locale)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl bg-tint p-4 text-xs leading-relaxed text-ink-secondary">
            {locale === "en"
              ? "Daily seat rate: ৳138 (fuel, campus parking, and 8% upkeep buffer split across 4 verified riders)."
              : "দৈনিক ভাড়া: ৳১৩৮ (জ্বালানি, পার্কিং ও ৮% রক্ষণাবেক্ষণ খরচ ৪ জন যাত্রীর মধ্যে ভাগ)।"}
          </div>
        </section>
      </div>

      <MahmudRiderSlot />
      <AlaminRiderSlot />
    </DashboardShell>
  );
}
