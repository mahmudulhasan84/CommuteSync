"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, CalendarCheck2, Receipt, Users, CheckCircle2 } from "lucide-react";
import { CORRIDORS, HOST_LISTINGS } from "@/lib/data";
import { CorridorMapSvg } from "./CorridorMapSvg";
import { useLanguage } from "@/lib/language-context";
import { copy, formatBDT, formatNumber, t } from "@/lib/i18n";

export function HeroSection() {
  const { locale } = useLanguage();
  const [selectedCorridorId, setSelectedCorridorId] = useState(CORRIDORS[0].id);

  const corridor = CORRIDORS.find((c) => c.id === selectedCorridorId) ?? CORRIDORS[0];
  const sampleHost = HOST_LISTINGS.find((h) => h.corridorId === corridor.id) ?? HOST_LISTINGS[0];
  const pickupIdx = sampleHost.pickupStopIndex === 0 ? 1 : 0;
  const dropoffIdx = Math.min(sampleHost.dropoffStopIndex, corridor.stops.length - 1);
  const sharedKm = Math.max(
    0,
    corridor.stops[dropoffIdx].kmFromStart - corridor.stops[pickupIdx].kmFromStart
  );
  const overlapPct = Math.min(100, Math.round((sharedKm / corridor.totalKm) * 100));
  const perRiderMonthly = Math.round(sampleHost.monthlyBasePool / (sampleHost.seatsTotal + 1));
  const openSeats = sampleHost.seatsTotal - sampleHost.seatsTaken;

  return (
    <section className="relative border-b border-line bg-canvas transit-paper-grid">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial pitch */}
          <div className="lg:col-span-6">
            <h1 className="max-w-[18ch] text-3xl font-bold leading-[1.14] tracking-[-0.025em] text-ink sm:text-[42px] lg:text-[46px]">
              {t(copy.hero.title, locale)}
            </h1>
            <p className="mt-5 max-w-[54ch] text-base leading-[1.68] text-ink-secondary sm:text-[17px]">
              {t(copy.hero.subtitle, locale)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/verify"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-emerald-brand px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-emerald-dark"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{t(copy.hero.primaryCta, locale)}</span>
              </Link>
              <a
                href="#routes"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-line-strong bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:bg-tint"
              >
                {t(copy.hero.secondaryCta, locale)}
              </a>
            </div>

            <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-3">
              <li className="flex items-start gap-2 text-xs font-medium text-ink-secondary">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{t(copy.hero.trustPoint1, locale)}</span>
              </li>
              <li className="flex items-start gap-2 text-xs font-medium text-ink-secondary">
                <CalendarCheck2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" />
                <span>{t(copy.hero.trustPoint2, locale)}</span>
              </li>
              <li className="flex items-start gap-2 text-xs font-medium text-ink-secondary">
                <Receipt className="mt-0.5 h-4 w-4 shrink-0 text-emerald-brand" />
                <span>{t(copy.hero.trustPoint3, locale)}</span>
              </li>
            </ul>
          </div>

          {/* Right centerpiece: Live interactive corridor card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-line bg-surface p-4 shadow-[0_14px_38px_-18px_rgba(15,23,42,0.16)] sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-brand" aria-hidden="true" />
                  <span className="text-sm font-semibold text-ink">
                    {t(copy.hero.livePreviewLabel, locale)}
                  </span>
                </div>
                <span className="rounded-full bg-emerald-soft px-2.5 py-0.5 text-xs font-semibold text-emerald-dark tabular-nums">
                  {formatNumber(overlapPct, locale)}% {t(copy.hero.overlapSuffix, locale)}
                </span>
              </div>

              {/* Corridor selector tabs */}
              <div
                className="mb-3 grid grid-cols-3 gap-1.5 rounded-lg bg-tint p-1"
                role="tablist"
                aria-label="Sample Dhaka corridors"
              >
                {CORRIDORS.map((item) => {
                  const active = item.id === corridor.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCorridorId(item.id)}
                      className={`rounded-md px-2 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? "bg-surface text-ink shadow-sm"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {t(item.shortName, locale)}
                    </button>
                  );
                })}
              </div>

              <CorridorMapSvg
                corridor={corridor}
                pickupIndex={pickupIdx}
                dropoffIndex={dropoffIdx}
                locale={locale}
                compact
              />

              {/* Matched host summary strip */}
              <div className="mt-4 flex flex-col gap-3 rounded-xl border border-line bg-canvas p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-ink text-sm truncate">
                      {t(sampleHost.name, locale)}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2 py-0.5 text-[11px] font-semibold text-emerald-dark">
                      <CheckCircle2 className="h-3 w-3" />
                      {sampleHost.emailDomain}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-ink-secondary">
                    {t(sampleHost.vehicle, locale)} · {sampleHost.departureTime} AM
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-line pt-2.5 sm:border-t-0 sm:pt-0 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <span className="block text-[11px] text-ink-muted">
                      {t(copy.hero.monthlyPerRider, locale)}
                    </span>
                    <span className="text-base font-bold text-ink tabular-nums">
                      {formatBDT(perRiderMonthly, locale)}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-surface border border-line px-2.5 py-1.5 text-xs font-semibold text-teal-brand tabular-nums">
                    <Users className="h-3.5 w-3.5" />
                    {formatNumber(openSeats, locale)}{" "}
                    {locale === "en"
                      ? openSeats === 1
                        ? "seat open"
                        : "seats open"
                      : t(copy.hero.seatsOpen, locale)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
