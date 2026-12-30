"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import { copy, formatBDT, formatNumber, t } from "@/lib/i18n";

export function CostCalculatorSection() {
  const { locale } = useLanguage();
  const [roundTripKm, setRoundTripKm] = useState(28);
  const [daysPerMonth, setDaysPerMonth] = useState(21);
  const [ridersSharing, setRidersSharing] = useState(4);
  const [soloDailyFare, setSoloDailyFare] = useState(620);

  const fuelRatePerKm = 18; // BDT/km realistic Dhaka petrol/CNG avg + traffic idle
  const monthlyFuel = roundTripKm * daysPerMonth * fuelRatePerKm;
  const monthlyTollsParking = daysPerMonth * 110;
  const hostUpkeepBuffer = Math.round((monthlyFuel + monthlyTollsParking) * 0.08);
  const totalPool = monthlyFuel + monthlyTollsParking + hostUpkeepBuffer;

  const perRiderMonthly = Math.round(totalPool / ridersSharing);
  const perRiderDaily = Math.round(perRiderMonthly / daysPerMonth);
  const soloMonthlyTotal = soloDailyFare * daysPerMonth;
  const monthlySavings = Math.max(0, soloMonthlyTotal - perRiderMonthly);
  const savingsPct = soloMonthlyTotal > 0 ? Math.round((monthlySavings / soloMonthlyTotal) * 100) : 0;

  const syncBarPct = soloMonthlyTotal > 0 ? Math.min(100, Math.round((perRiderMonthly / soloMonthlyTotal) * 100)) : 35;

  return (
    <section id="calculator" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            {t(copy.calculator.title, locale)}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t(copy.calculator.subtitle, locale)}
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Controls */}
          <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-6">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-km" className="font-semibold text-ink">
                    {t(copy.calculator.corridorPreset, locale)}
                  </label>
                  <span className="font-bold text-emerald-dark tabular-nums">
                    {formatNumber(roundTripKm, locale)} {locale === "en" ? "km" : "কিমি"}
                  </span>
                </div>
                <input
                  id="calc-km"
                  type="range"
                  min={10}
                  max={50}
                  step={2}
                  value={roundTripKm}
                  onChange={(e) => setRoundTripKm(Number(e.target.value))}
                  className="mt-2.5 w-full accent-emerald-600 cursor-pointer"
                />
                <div className="mt-1 flex justify-between text-[11px] text-ink-muted tabular-nums">
                  <span>{locale === "en" ? "10 km" : "১০ কিমি"}</span>
                  <span>{locale === "en" ? "30 km" : "৩০ কিমি"}</span>
                  <span>{locale === "en" ? "50 km" : "৫০ কিমি"}</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-days" className="font-semibold text-ink">
                    {t(copy.calculator.commuteDays, locale)}
                  </label>
                  <span className="font-bold text-emerald-dark tabular-nums">
                    {formatNumber(daysPerMonth, locale)} {locale === "en" ? "days" : "দিন"}
                  </span>
                </div>
                <input
                  id="calc-days"
                  type="range"
                  min={16}
                  max={25}
                  step={1}
                  value={daysPerMonth}
                  onChange={(e) => setDaysPerMonth(Number(e.target.value))}
                  className="mt-2.5 w-full accent-emerald-600 cursor-pointer"
                />
              </div>

              <div>
                <span className="mb-2 block text-sm font-semibold text-ink">
                  {t(copy.calculator.ridersSharing, locale)}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[2, 3, 4].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setRidersSharing(count)}
                      className={`h-10 rounded-lg border text-sm font-semibold transition-colors cursor-pointer tabular-nums ${
                        ridersSharing === count
                          ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                          : "border-line bg-canvas text-ink-secondary hover:text-ink"
                      }`}
                    >
                      {formatNumber(count, locale)} {locale === "en" ? "people" : "জন"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="calc-solo" className="font-semibold text-ink">
                    {t(copy.calculator.soloRideFare, locale)}
                  </label>
                  <span className="font-bold text-ink tabular-nums">
                    {formatBDT(soloDailyFare, locale)}
                  </span>
                </div>
                <input
                  id="calc-solo"
                  type="range"
                  min={300}
                  max={1000}
                  step={20}
                  value={soloDailyFare}
                  onChange={(e) => setSoloDailyFare(Number(e.target.value))}
                  className="mt-2.5 w-full accent-slate-700 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Live Output & Breakdown */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-ink p-5 text-white sm:p-6 lg:col-span-6">
            <div>
              <div className="grid grid-cols-2 gap-4 border-b border-white/15 pb-5">
                <div>
                  <span className="text-xs text-slate-300">
                    {t(copy.calculator.yourMonthlyShare, locale)}
                  </span>
                  <p className="mt-1 text-3xl font-bold tabular-nums text-white sm:text-4xl">
                    {formatBDT(perRiderMonthly, locale)}
                  </p>
                  <span className="mt-1 block text-xs text-teal-300 tabular-nums">
                    {formatBDT(perRiderDaily, locale)} / {locale === "en" ? "day" : "দিন"}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-slate-300">
                    {t(copy.calculator.monthlySavings, locale)}
                  </span>
                  <p className="mt-1 text-3xl font-bold tabular-nums text-emerald-400 sm:text-4xl">
                    {formatBDT(monthlySavings, locale)}
                  </p>
                  <span className="mt-1 block text-xs text-emerald-200 tabular-nums">
                    {formatNumber(savingsPct, locale)}% {t(copy.calculator.savingsLabel, locale)}
                  </span>
                </div>
              </div>

              {/* Comparison Bars */}
              <div className="mt-5 space-y-3">
                <div>
                  <div className="mb-1 flex justify-between text-xs text-slate-300 tabular-nums">
                    <span>{t(copy.calculator.soloLabel, locale)}</span>
                    <span>{formatBDT(soloMonthlyTotal, locale)}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-full rounded-full bg-slate-400" />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex justify-between text-xs text-emerald-200 tabular-nums">
                    <span>{t(copy.calculator.syncLabel, locale)}</span>
                    <span>{formatBDT(perRiderMonthly, locale)}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                      style={{ width: `${syncBarPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Automated breakdown */}
            <div className="mt-6 rounded-xl bg-white/8 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-white">
                <span>{t(copy.calculator.breakdownTitle, locale)}</span>
                <span className="tabular-nums">{formatBDT(totalPool, locale)}</span>
              </div>
              <dl className="mt-3 space-y-1.5 text-xs text-slate-300">
                <div className="flex justify-between tabular-nums">
                  <dt>{t(copy.calculator.fuelCost, locale)}</dt>
                  <dd>{formatBDT(monthlyFuel, locale)}</dd>
                </div>
                <div className="flex justify-between tabular-nums">
                  <dt>{t(copy.calculator.tollsParking, locale)}</dt>
                  <dd>{formatBDT(monthlyTollsParking, locale)}</dd>
                </div>
                <div className="flex justify-between tabular-nums">
                  <dt>{t(copy.calculator.hostUpkeep, locale)}</dt>
                  <dd>{formatBDT(hostUpkeepBuffer, locale)}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
