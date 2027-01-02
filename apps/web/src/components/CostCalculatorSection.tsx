"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Users, User, MapPin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const BASE_TRIP_BDT = 350;

export function CostCalculatorSection() {
  const { locale } = useLanguage();
  // Passenger seats (excluding driver): indexes 0, 1, 2
  const [selectedSeats, setSelectedSeats] = useState<boolean[]>([true, true, true]);

  const filledRiders = selectedSeats.filter(Boolean).length;
  const totalPeople = filledRiders + 1; // riders + host driver
  const activeShare = Math.floor(BASE_TRIP_BDT / totalPeople);
  const remainder = BASE_TRIP_BDT - activeShare * totalPeople;
  const hostPays = activeShare + remainder;
  const savedPct = Math.round(((BASE_TRIP_BDT - activeShare) / BASE_TRIP_BDT) * 100);

  const toggleSeat = (idx: number) => {
    setSelectedSeats((prev) => prev.map((val, i) => (i === idx ? !val : val)));
  };

  const setRiderCount = (count: number) => {
    setSelectedSeats([count >= 1, count >= 2, count >= 3]);
  };

  const rows = [
    { people: 1, label: locale === "en" ? "1 Person" : "১ জন", tag: locale === "en" ? "Solo" : "একা" },
    { people: 2, label: locale === "en" ? "2 Split" : "২ জনে ভাগ", tag: locale === "en" ? "2 People" : "২ জন" },
    { people: 3, label: locale === "en" ? "3 Split" : "৩ জনে ভাগ", tag: locale === "en" ? "3 People" : "৩ জন" },
  ];

  return (
    <section
      id="calculator"
      className="relative overflow-hidden border-t border-line/70 bg-gradient-to-b from-surface via-[#f6fbf9] to-surface py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-[-0.02em] text-emerald-950 sm:text-4xl">
            {locale === "en"
              ? "Tap Seats to See Your Fare Drop Instantly"
              : "সিটে ট্যাপ করে দেখো ভাড়া কীভাবে কমে যায়"}
          </h2>
          <p className="mt-2.5 text-sm text-ink-secondary sm:text-base">
            {locale === "en"
              ? "Tap passenger seats to add coworkers and watch your shared cost drop in real time."
              : "যাত্রী আসনে ক্লিক করে সহযাত্রী যোগ করো এবং সাথে সাথে মাথাপিছু ভাড়ার হিসাব দেখো।"}
          </p>
        </div>

        {/* Interactive Cabin + Breakdown Card */}
        <div className="mt-10 grid gap-6 rounded-3xl border border-line bg-surface p-5 shadow-[0_18px_45px_-20px_rgba(15,23,42,0.14)] sm:p-8 lg:grid-cols-12">
          {/* Left: Interactive 4-Seat Car Cabin */}
          <div className="flex flex-col lg:col-span-6">
            <div>
              <h3 className="text-base font-bold text-ink">
                {locale === "en"
                  ? "Interactive 4-Seat Car Cabin"
                  : "ইন্টারঅ্যাক্টিভ ৪-সিটের গাড়ির কেবিন"}
              </h3>
              <p className="text-xs text-ink-muted">
                {locale === "en"
                  ? `Tap passenger seats to fill the car (${filledRiders} of 3 filled)`
                  : `যাত্রী আসনে ক্লিক করে গাড়ি পূরণ করো (${filledRiders}/৩ পূর্ণ)`}
              </p>
            </div>

            <div className="relative mx-auto mt-4 w-full max-w-[340px] flex-1 overflow-hidden rounded-2xl bg-white">
              <img
                src="/images/car-cabin-top.jpg"
                alt={locale === "en" ? "Top-down car cabin view" : "গাড়ির কেবিনের ওপরের দৃশ্য"}
                className="block h-auto w-full object-contain"
              />

              {/* Front-Right: Host (Driver — Bangladesh RHD) */}
              <div className="absolute left-[62%] top-[47%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-emerald-brand bg-emerald-soft text-emerald-dark shadow-md sm:h-11 sm:w-11">
                  <User className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <span className="mt-1 rounded-full bg-emerald-brand px-2 py-0.5 text-[9px] font-bold text-white shadow whitespace-nowrap">
                  {locale === "en" ? "Host" : "হোস্ট"}
                </span>
              </div>

              {/* Front-Left: Passenger 1 */}
              <button
                type="button"
                onClick={() => toggleSeat(0)}
                aria-label="Toggle passenger seat 1"
                className="absolute left-[38%] top-[47%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center cursor-pointer group"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md transition-all sm:h-11 sm:w-11 ${
                    selectedSeats[0]
                      ? "border-emerald-brand bg-emerald-brand text-white scale-105"
                      : "border-dashed border-slate-400 bg-white/95 text-slate-600 hover:border-emerald-brand"
                  }`}
                >
                  {selectedSeats[0] ? <Check className="h-4 w-4 sm:h-5 sm:w-5" /> : <span className="text-xs font-bold">+1</span>}
                </div>
                <span className="mt-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-ink shadow whitespace-nowrap">
                  {locale === "en" ? "Seat 1" : "সিট ১"}
                </span>
              </button>

              {/* Rear-Left: Passenger 2 */}
              <button
                type="button"
                onClick={() => toggleSeat(1)}
                aria-label="Toggle passenger seat 2"
                className="absolute left-[38%] top-[67%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center cursor-pointer group"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md transition-all sm:h-11 sm:w-11 ${
                    selectedSeats[1]
                      ? "border-emerald-brand bg-emerald-brand text-white scale-105"
                      : "border-dashed border-slate-400 bg-white/95 text-slate-600 hover:border-emerald-brand"
                  }`}
                >
                  {selectedSeats[1] ? <Check className="h-4 w-4 sm:h-5 sm:w-5" /> : <span className="text-xs font-bold">+1</span>}
                </div>
                <span className="mt-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-ink shadow whitespace-nowrap">
                  {locale === "en" ? "Seat 2" : "সিট ২"}
                </span>
              </button>

              {/* Rear-Right: Passenger 3 */}
              <button
                type="button"
                onClick={() => toggleSeat(2)}
                aria-label="Toggle passenger seat 3"
                className="absolute left-[62%] top-[67%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center cursor-pointer group"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-md transition-all sm:h-11 sm:w-11 ${
                    selectedSeats[2]
                      ? "border-emerald-brand bg-emerald-brand text-white scale-105"
                      : "border-dashed border-slate-400 bg-white/95 text-slate-600 hover:border-emerald-brand"
                  }`}
                >
                  {selectedSeats[2] ? <Check className="h-4 w-4 sm:h-5 sm:w-5" /> : <span className="text-xs font-bold">+1</span>}
                </div>
                <span className="mt-1 rounded-full bg-white/95 px-1.5 py-0.5 text-[9px] font-semibold text-ink shadow whitespace-nowrap">
                  {locale === "en" ? "Seat 3" : "সিট ৩"}
                </span>
              </button>
            </div>

            {/* Quick Rider Selector Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {[1, 2, 3].map((count) => {
                const isSelected = filledRiders === count;
                return (
                  <button
                    key={count}
                    type="button"
                    onClick={() => setRiderCount(count)}
                    className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? "border-emerald-brand bg-emerald-brand text-white shadow-sm"
                        : "border-line bg-canvas text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {locale === "en"
                      ? `${count} Rider${count > 1 ? "s" : ""}`
                      : `${count} যাত্রী`}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] text-ink-muted">
              {locale === "en"
                ? `${filledRiders} Rider${filledRiders === 1 ? "" : "s"} + 1 Driver = ${totalPeople} people sharing ride cost`
                : `${filledRiders} যাত্রী + ১ চালক = মোট ${totalPeople} জনে ভাড়া ভাগ`}
            </p>
          </div>

          {/* Right: Live Fare Breakdown */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-bold text-ink">
                  {locale === "en" ? "Fare Breakdown" : "ভাড়ার হিসাব"}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-xs font-semibold text-emerald-dark">
                  <MapPin className="h-3.5 w-3.5" />
                  {locale === "en" ? "Kuril → Malibag" : "কুড়িল → মালিবাগ"}
                </span>
              </div>

              <div className="space-y-2">
                {rows.map((row) => {
                  const share = Math.floor(BASE_TRIP_BDT / row.people);
                  const isActive = totalPeople === row.people;
                  return (
                    <div
                      key={row.people}
                      className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "border-emerald-brand bg-emerald-soft/70 font-bold text-ink"
                          : "border-line bg-canvas/70 text-ink-secondary"
                      }`}
                    >
                      <span className="tabular-nums">
                        {row.label}: <strong className="text-ink">৳{share}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-medium text-ink-muted">
                        <Users className="h-3 w-3" />
                        {row.tag}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Highlighted Active Split Card */}
              <div className="rounded-2xl border-2 border-emerald-brand bg-gradient-to-br from-emerald-soft via-white to-emerald-soft/40 p-5">
                <div className="text-sm font-bold text-emerald-dark">
                  {locale === "en"
                    ? `${totalPeople} ${totalPeople === 1 ? "Person" : "People"} Split`
                    : `${totalPeople} জনে ভাগ`}
                </div>
                <div className="mt-1 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tabular-nums text-emerald-dark sm:text-5xl">
                    ৳{activeShare}
                  </span>
                  <span className="text-base font-semibold text-orange-cta">
                    {locale === "en" ? "/ each" : "/ জন"}
                  </span>
                </div>
                <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-3 py-1 text-xs font-bold text-emerald-dark">
                  <span>
                    {savedPct > 0
                      ? locale === "en"
                        ? `Save ${savedPct}% on Kuril → Malibag!`
                        : `কুড়িল → মালিবাগে ${savedPct}% সাশ্রয়!`
                      : locale === "en"
                      ? "Tap a seat to split the cost"
                      : "ভাড়া ভাগ করতে একটি সিটে ক্লিক করো"}
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-medium text-ink-secondary tabular-nums">
                  {filledRiders > 0
                    ? locale === "en"
                      ? `Exact total: ${filledRiders}×৳${activeShare} + Host ৳${hostPays} = ৳${BASE_TRIP_BDT}`
                      : `সঠিক যোগফল: ${filledRiders}×৳${activeShare} + হোস্ট ৳${hostPays} = ৳${BASE_TRIP_BDT}`
                    : locale === "en"
                    ? `Solo trip total: ৳${BASE_TRIP_BDT}`
                    : `একা গেলে মোট ভাড়া: ৳${BASE_TRIP_BDT}`}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <Link
                href="/#routes"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-orange-cta px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-orange-cta-dark"
              >
                <span>
                  {locale === "en" ? "Find a Shared Ride" : "শেয়ার্ড রাইড খুঁজো"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium text-ink-muted">
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3 w-3 text-emerald-brand" />
                  {locale === "en" ? "Instant matching" : "তাৎক্ষণিক ম্যাচিং"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-emerald-brand" />
                  {locale === "en" ? "Verified commuters" : "ভেরিফায়েড যাত্রী"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Check className="h-3 w-3 text-emerald-brand" />
                  {locale === "en" ? "Transparent splitting" : "স্বচ্ছ ভাড়া ভাগ"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
