"use client";

import React from "react";
import { GitMerge, Calculator, ShieldCheck, Check, Minus, CarFront, UserRound, UserCog } from "lucide-react";
import { COMPARISON_ROWS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { copy, t } from "@/lib/i18n";

export function TrustServicesSection() {
  const { locale } = useLanguage();

  return (
    <section id="trust" className="border-y border-line bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Comparison table */}
          <div className="min-w-0 lg:col-span-6">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              {t(copy.trust.title, locale)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t(copy.trust.subtitle, locale)}
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-canvas">
              <table className="w-full min-w-[440px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line bg-tint text-xs font-semibold text-ink-secondary">
                    <th className="px-4 py-3">{t(copy.trust.comparisonTitle, locale)}</th>
                    <th className="px-4 py-3">{t(copy.trust.ordinaryApp, locale)}</th>
                    <th className="px-4 py-3 text-emerald-dark">{t(copy.trust.commuteSync, locale)}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.metric.en}>
                      <td className="px-4 py-3.5 font-semibold text-ink">
                        {t(row.metric, locale)}
                      </td>
                      <td className="px-4 py-3.5 text-ink-muted">
                        <span className="inline-flex items-start gap-1.5">
                          <Minus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                          <span>{t(row.ordinary, locale)}</span>
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-emerald-dark">
                        <span className="inline-flex items-start gap-1.5">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                          <span>{t(row.sync, locale)}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Decoupled Background Services Diagram */}
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-2xl border border-line bg-canvas p-5 sm:p-6">
              <h3 className="text-lg font-bold text-ink">
                {t(copy.trust.servicesTitle, locale)}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {t(copy.trust.servicesSubtitle, locale)}
              </p>

              {/* Roles Row */}
              <div className="mt-6 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-line bg-surface p-3 text-center">
                  <CarFront className="mx-auto h-5 w-5 text-emerald-brand" />
                  <span className="mt-1.5 block text-xs font-semibold text-ink">
                    {locale === "en" ? "Ride Host" : "রাইড হোস্ট"}
                  </span>
                </div>
                <div className="rounded-xl border border-line bg-surface p-3 text-center">
                  <UserRound className="mx-auto h-5 w-5 text-teal-brand" />
                  <span className="mt-1.5 block text-xs font-semibold text-ink">
                    {locale === "en" ? "Rider" : "যাত্রী"}
                  </span>
                </div>
                <div className="rounded-xl border border-line bg-surface p-3 text-center">
                  <UserCog className="mx-auto h-5 w-5 text-ink" />
                  <span className="mt-1.5 block text-xs font-semibold text-ink">
                    {locale === "en" ? "Moderator" : "মডারেটর"}
                  </span>
                </div>
              </div>

              {/* Clean structural connector */}
              <div className="my-3 flex items-center justify-center gap-16">
                <span className="h-5 w-px bg-line-strong" />
                <span className="h-5 w-px bg-line-strong" />
                <span className="h-5 w-px bg-line-strong" />
              </div>

              {/* Gateway strip */}
              <div className="flex items-center justify-center gap-2 rounded-xl border border-emerald-brand/30 bg-emerald-soft px-4 py-2.5 text-xs font-semibold text-emerald-dark">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>
                  {locale === "en"
                    ? "Verified Community Core & Daily Seat Booking API"
                    : "ভেরিফায়েড কমিউনিটি কোর ও দৈনিক আসন বুকিং API"}
                </span>
              </div>

              <div className="my-3 flex items-center justify-around">
                <span className="h-5 w-px bg-line-strong" />
                <span className="h-5 w-px bg-line-strong" />
              </div>

              {/* Independent Background Workers */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-surface p-4">
                  <div className="flex items-center gap-2">
                    <GitMerge className="h-4 w-4 text-teal-brand" />
                    <span className="text-sm font-bold text-ink">
                      {locale === "en" ? "Route Matching Service" : "রুট ম্যাচিং সার্ভিস"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {locale === "en"
                      ? "Stop sequence overlap scoring, time window alignment, and detour caps."
                      : "স্টপেজ সিকোয়েন্স ম্যাচিং, সময় সমন্বয় ও সর্বোচ্চ রুট বিচ্যুতি হিসাব।"}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-dark">
                    <span className="h-2 w-2 rounded-full bg-emerald-brand" />
                    {locale === "en" ? "Independent worker" : "আলাদা ব্যাকগ্রাউন্ড সার্ভিস"}
                  </span>
                </div>

                <div className="rounded-xl border border-line bg-surface p-4">
                  <div className="flex items-center gap-2">
                    <Calculator className="h-4 w-4 text-emerald-brand" />
                    <span className="text-sm font-bold text-ink">
                      {locale === "en" ? "Monthly Cost Split Service" : "মাসিক খরচ হিসাব সার্ভিস"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {locale === "en"
                      ? "Attendance-weighted fuel pool, flyover tolls, and auditable end-of-month shares."
                      : "উপস্থিতির ভিত্তিতে জ্বালানি, টোল ও স্বচ্ছ মাসিক বিল ভাগাভাগি।"}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-dark">
                    <span className="h-2 w-2 rounded-full bg-emerald-brand" />
                    {locale === "en" ? "Independent worker" : "আলাদা ব্যাকগ্রাউন্ড সার্ভিস"}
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
