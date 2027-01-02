"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, ShieldCheck, Users, MapPin } from "lucide-react";
import { CORRIDORS, HOST_LISTINGS } from "@/lib/data";
import { CorridorMapSvg } from "./CorridorMapSvg";
import { useLanguage } from "@/lib/language-context";
import { copy, formatBDT, formatNumber, t } from "@/lib/i18n";

const TIME_SLOTS = ["07:45", "08:00", "08:30", "all"] as const;

export function RouteMatcherSection() {
  const { locale } = useLanguage();
  const router = useRouter();
  const [corridorId, setCorridorId] = useState(CORRIDORS[1].id);
  const [authNotice, setAuthNotice] = useState(false);
  const [pickupIdx, setPickupIdx] = useState(0);
  const [dropoffIdx, setDropoffIdx] = useState(4);
  const [timeSlot, setTimeSlot] = useState<(typeof TIME_SLOTS)[number]>("all");
  const [requestedIds, setRequestedIds] = useState<string[]>([]);
  const [pickStage, setPickStage] = useState<"pickup" | "dropoff">("pickup");

  const corridor = CORRIDORS.find((c) => c.id === corridorId) ?? CORRIDORS[0];

  const handleCorridorChange = (id: string) => {
    const next = CORRIDORS.find((c) => c.id === id) ?? CORRIDORS[0];
    setCorridorId(id);
    setPickupIdx(0);
    setDropoffIdx(next.stops.length - 1);
    setPickStage("pickup");
  };

  const handleSvgStopClick = (idx: number) => {
    const lastIdx = corridor.stops.length - 1;
    if (idx === lastIdx) {
      setDropoffIdx(lastIdx);
      if (pickupIdx >= lastIdx) {
        setPickupIdx(Math.max(0, lastIdx - 1));
      }
      setPickStage("pickup");
      return;
    }
    if (pickStage === "pickup") {
      setPickupIdx(idx);
      if (idx >= dropoffIdx) {
        setDropoffIdx(Math.min(lastIdx, idx + 1));
      }
      setPickStage("dropoff");
    } else {
      if (idx <= pickupIdx) {
        setPickupIdx(idx);
        setPickStage("dropoff");
      } else {
        setDropoffIdx(idx);
        setPickStage("pickup");
      }
    }
  };

  const hasValidRange = dropoffIdx > pickupIdx;
  const sharedStopsCount = hasValidRange ? dropoffIdx - pickupIdx + 1 : 0;
  const userKm = hasValidRange
    ? corridor.stops[dropoffIdx].kmFromStart - corridor.stops[pickupIdx].kmFromStart
    : 0;

  const matchedHosts = useMemo(() => {
    if (!hasValidRange) return [];
    return HOST_LISTINGS.filter((host) => {
      if (host.corridorId !== corridor.id) return false;
      if (timeSlot !== "all" && host.departureTime !== timeSlot) return false;
      return true;
    }).map((host) => {
      const overlapStart = Math.max(pickupIdx, host.pickupStopIndex);
      const overlapEnd = Math.min(dropoffIdx, host.dropoffStopIndex);
      const overlapKm =
        overlapEnd > overlapStart
          ? corridor.stops[overlapEnd].kmFromStart - corridor.stops[overlapStart].kmFromStart
          : 0;
      const score = userKm > 0 ? Math.min(99, Math.round((overlapKm / userKm) * 96)) : 0;
      const shareRatio = corridor.totalKm > 0 ? Math.max(0.35, overlapKm / corridor.totalKm) : 1;
      const estMonthly = Math.round(
        (host.monthlyBasePool * shareRatio) / (host.seatsTotal + 1)
      );
      return { host, overlapKm, score, estMonthly };
    }).sort((a, b) => b.score - a.score);
  }, [corridor, dropoffIdx, hasValidRange, pickupIdx, timeSlot, userKm]);

  const toggleRequest = (id: string) => {
    if (typeof window !== "undefined" && window.sessionStorage.getItem("cs-auth") !== "1") {
      setAuthNotice(true);
      router.push("/login");
      return;
    }
    setRequestedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="routes" className="border-t border-line/70 bg-[#eef7f1] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            {t(copy.matcher.title, locale)}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {t(copy.matcher.subtitle, locale)}
          </p>
        </div>

        {/* Control Bar */}
        <div className="mt-8 rounded-2xl border border-line bg-surface p-4 sm:p-6">
          <div className="grid gap-4 md:grid-cols-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                {t(copy.matcher.corridorLabel, locale)}
              </span>
              <select
                value={corridorId}
                onChange={(e) => handleCorridorChange(e.target.value)}
                className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm font-medium text-ink"
              >
                {CORRIDORS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.code} — {t(item.shortName, locale)}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                {t(copy.matcher.pickupLabel, locale)}
              </span>
              <select
                value={pickupIdx}
                onChange={(e) => setPickupIdx(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm font-medium text-ink"
              >
                {corridor.stops.map((stop, idx) => (
                  <option key={stop.id} value={idx}>
                    {t(stop.name, locale)} ({t(stop.landmark, locale)})
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                {t(copy.matcher.dropoffLabel, locale)}
              </span>
              <select
                value={dropoffIdx}
                onChange={(e) => setDropoffIdx(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm font-medium text-ink"
              >
                {corridor.stops.map((stop, idx) => (
                  <option key={stop.id} value={idx}>
                    {t(stop.name, locale)} ({t(stop.landmark, locale)})
                  </option>
                ))}
              </select>
            </label>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                {t(copy.matcher.timeLabel, locale)}
              </span>
              <div className="grid grid-cols-4 gap-1 rounded-lg bg-tint p-1">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`h-8 rounded-md text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                      timeSlot === slot
                        ? "bg-surface text-ink shadow-sm"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {slot === "all" ? (locale === "en" ? "Any" : "সব") : slot}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive SVG map */}
          <div className="mt-5">
            <CorridorMapSvg
              corridor={corridor}
              pickupIndex={pickupIdx}
              dropoffIndex={dropoffIdx}
              locale={locale}
              onSelectStop={handleSvgStopClick}
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-5 rounded-full bg-slate-300" />
                  {t(copy.matcher.legendHost, locale)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-5 rounded-full bg-emerald-brand" />
                  {t(copy.matcher.legendShared, locale)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-brand ring-2 ring-emerald-soft" />
                  {t(copy.matcher.legendSelected, locale)}
                </span>
              </div>
              <span>{t(copy.matcher.detourNote, locale)}</span>
            </div>
          </div>

          {/* Metric readouts */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-4">
            <div className="rounded-xl bg-canvas p-3.5">
              <span className="text-xs text-ink-muted">{t(copy.matcher.sharedStops, locale)}</span>
              <p className="mt-1 text-xl font-bold text-ink tabular-nums">
                {formatNumber(sharedStopsCount, locale)}
              </p>
            </div>
            <div className="rounded-xl bg-canvas p-3.5">
              <span className="text-xs text-ink-muted">{t(copy.matcher.sharedDistance, locale)}</span>
              <p className="mt-1 text-xl font-bold text-ink tabular-nums">
                {userKm.toFixed(1)} {locale === "en" ? "km" : "কিমি"}
              </p>
            </div>
            <div className="rounded-xl bg-canvas p-3.5">
              <span className="text-xs text-ink-muted">{t(copy.matcher.matchScore, locale)}</span>
              <p className="mt-1 text-xl font-bold text-emerald-brand tabular-nums">
                {matchedHosts[0] ? `${formatNumber(matchedHosts[0].score, locale)}%` : "—"}
              </p>
            </div>
            <div className="rounded-xl bg-canvas p-3.5">
              <span className="text-xs text-ink-muted">{t(copy.matcher.estMonthly, locale)}</span>
              <p className="mt-1 text-xl font-bold text-ink tabular-nums">
                {matchedHosts[0] ? formatBDT(matchedHosts[0].estMonthly, locale) : "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Matched Hosts List */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-ink">
              {t(copy.matcher.matchingHostsHeading, locale)}
            </h3>
            {authNotice && (
              <span className="text-xs font-medium text-amber-brand">
                {locale === "en"
                  ? "Sign in with a verified account to request a real seat."
                  : "আসল আসন বুক করতে আগে ভেরিফায়েড অ্যাকাউন্ট দিয়ে লগইন করো।"}
              </span>
            )}
          </div>

          {!hasValidRange ? (
            <div className="mt-3 rounded-xl border border-dashed border-line-strong bg-surface p-6 text-sm text-ink-secondary">
              {t(copy.matcher.noMatches, locale)}
            </div>
          ) : matchedHosts.length === 0 ? (
            <div className="mt-3 rounded-xl border border-dashed border-line-strong bg-surface p-6 text-sm text-ink-secondary">
              {locale === "en"
                ? "No verified hosts depart at this exact minute. Switch departure window to Any to view all hosts on this corridor."
                : "এই নির্দিষ্ট সময়ে কোনো ভেরিফায়েড হোস্ট পাওয়া যায়নি। সব হোস্ট দেখতে সময় ফিল্টারে 'সব' নির্বাচন করো।"}
            </div>
          ) : (
            <div className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
              {matchedHosts.map(({ host, score, estMonthly, overlapKm }) => {
                const isRequested = requestedIds.includes(host.id);
                const seatsOpen = host.seatsTotal - host.seatsTaken;
                return (
                  <div
                    key={host.id}
                    className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[15px] font-bold text-ink">
                          {t(host.name, locale)}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2 py-0.5 text-[11px] font-semibold text-emerald-dark">
                          <ShieldCheck className="h-3 w-3" />
                          {host.org}
                        </span>
                        <span className="text-xs text-ink-muted">{host.emailDomain}</span>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-secondary">
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-teal-brand" />
                          {locale === "en"
                            ? `${host.departureTime} AM`
                            : `সকাল ${host.departureTime.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])}`}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <MapPin className="h-3.5 w-3.5 text-emerald-brand" />
                          {locale === "en"
                            ? `${overlapKm.toFixed(1)} km overlap`
                            : `${overlapKm.toFixed(1).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[Number(d)])} কিমি মিল`}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Users className="h-3.5 w-3.5 text-ink-muted" />
                          {formatNumber(seatsOpen, locale)} / {formatNumber(host.seatsTotal, locale)}{" "}
                          {locale === "en" ? "open" : "ফাঁকা"}
                        </span>
                        <span>{t(host.genderPref, locale)}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 lg:shrink-0">
                      <div className="text-left lg:text-right">
                        <span className="block text-[11px] text-ink-muted tabular-nums">
                          {formatNumber(score, locale)}% {locale === "en" ? "match" : "ম্যাচ"}
                        </span>
                        <span className="text-lg font-bold text-ink tabular-nums">
                          {formatBDT(estMonthly, locale)}
                          <span className="text-xs font-normal text-ink-muted">
                            /{locale === "en" ? "mo" : "মাস"}
                          </span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleRequest(host.id)}
                        className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition-colors cursor-pointer ${
                          isRequested
                            ? "border border-emerald-brand bg-emerald-soft text-emerald-dark"
                            : "bg-ink text-white hover:bg-emerald-dark"
                        }`}
                      >
                        {isRequested && <CheckCircle2 className="h-4 w-4" />}
                        <span>
                          {isRequested
                            ? t(copy.matcher.requested, locale)
                            : t(copy.matcher.requestSeat, locale)}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
