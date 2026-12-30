"use client";

import React, { useState } from "react";
import { Users, CheckCircle2, XCircle, ShieldCheck, CarFront } from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { CorridorMapSvg } from "@/components/CorridorMapSvg";
import { CORRIDORS, INITIAL_HOST_REQUESTS, type JoinRequest } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { formatBDT, formatNumber, t } from "@/lib/i18n";
import { MahmudHostSlot } from "@/features/mahmud";
import { AlaminHostSlot } from "@/features/alamin";

export default function HostDashboardPage() {
  const { locale } = useLanguage();
  const [requests, setRequests] = useState<JoinRequest[]>(INITIAL_HOST_REQUESTS);

  const corridor = CORRIDORS[0]; // Uttara -> Motijheel
  const seatsTotal = 3;
  const baseTaken = 1;
  const acceptedCount = requests.filter((r) => r.status === "accepted").length;
  const filledSeats = Math.min(seatsTotal, baseTaken + acceptedCount);
  const monthlyPool = 16800;
  const riderContribution = Math.round((monthlyPool / (seatsTotal + 1)) * filledSeats);

  const updateStatus = (id: string, status: "accepted" | "declined") => {
    setRequests((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  return (
    <DashboardShell
      title={locale === "en" ? "Ride host console" : "রাইড হোস্ট কনসোল"}
      subtitle={
        locale === "en"
          ? "Manage your recurring corridor seats, verify incoming peers, and track monthly fuel recovery."
          : "নিয়মিত রুটের আসন সংখ্যা, যাত্রীদের অনুরোধ ও মাসিক জ্বালানি খরচ আদায় পরিচালনা করো।"
      }
    >
      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Filled passenger seats" : "বুকড আসন সংখ্যা"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatNumber(filledSeats, locale)} / {formatNumber(seatsTotal, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Monthly route pool" : "মোট মাসিক রুট খরচ"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatBDT(monthlyPool, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-emerald-soft p-5">
          <span className="text-xs font-medium text-emerald-dark">
            {locale === "en" ? "Projected fuel recovery" : "যাত্রীদের থেকে প্রাপ্ত শেয়ার"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-emerald-dark tabular-nums">
            {formatBDT(riderContribution, locale)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Route overview */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-ink">
                {locale === "en" ? "Published recurring route" : "প্রকাশিত নিয়মিত রুট"}
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                {t(corridor.name, locale)} · 07:45 AM
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-tint px-3 py-1.5 text-xs font-semibold text-ink">
              <CarFront className="h-3.5 w-3.5 text-emerald-brand" />
              {locale === "en" ? "Toyota Axio · White" : "টয়োটা অ্যাক্সিও · সাদা"}
            </span>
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
          <div className="mt-5">
            <span className="block text-xs font-semibold text-ink-secondary">
              {locale === "en" ? "Vehicle seat layout" : "গাড়ির আসন অবস্থা"}
            </span>
            <div className="mt-2.5 grid grid-cols-4 gap-2.5">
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

        {/* Join Requests */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-teal-brand" />
            <h2 className="text-base font-bold text-ink">
              {locale === "en" ? "Verified rider requests" : "ভেরিফায়েড যাত্রীর অনুরোধ"}
            </h2>
          </div>

          <div className="mt-4 space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="rounded-xl border border-line bg-canvas p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-ink">
                      {t(req.riderName, locale)}
                    </span>
                    <span className="mt-0.5 flex items-center gap-1 text-xs text-emerald-dark">
                      <ShieldCheck className="h-3 w-3" />
                      {req.org}
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-soft px-2 py-0.5 text-[11px] font-semibold text-emerald-dark tabular-nums">
                    {formatNumber(req.matchScore, locale)}%
                  </span>
                </div>

                <p className="mt-2 text-xs text-ink-secondary">
                  {t(req.boardingStop, locale)} → {t(req.dropoffStop, locale)} ·{" "}
                  {formatNumber(req.daysPerWeek, locale)}{" "}
                  {locale === "en" ? "days/wk" : "দিন/সপ্তাহ"}
                </p>

                {req.status === "pending" ? (
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateStatus(req.id, "accepted")}
                      className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-brand text-xs font-semibold text-white hover:bg-emerald-dark cursor-pointer"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{locale === "en" ? "Approve seat" : "অনুমোদন"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateStatus(req.id, "declined")}
                      className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-line-strong bg-surface text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                    >
                      <XCircle className="h-3.5 w-3.5" />
                      <span>{locale === "en" ? "Decline" : "বাতিল"}</span>
                    </button>
                  </div>
                ) : (
                  <div
                    className={`mt-3 rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold ${
                      req.status === "accepted"
                        ? "bg-emerald-soft text-emerald-dark"
                        : "bg-tint text-ink-muted"
                    }`}
                  >
                    {req.status === "accepted"
                      ? locale === "en"
                        ? "Seat approved & added to monthly pool"
                        : "অনুমোদিত ও মাসিক হিসাবে যুক্ত"
                      : locale === "en"
                      ? "Declined"
                      : "বাতিল করা হয়েছে"}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>

      <MahmudHostSlot />
      <AlaminHostSlot />
    </DashboardShell>
  );
}
