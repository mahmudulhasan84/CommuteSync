"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bus, ShieldCheck, Users, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const MICROBUS_TRIP_BDT = 900;

export function MicrobusSection() {
  const { locale } = useLanguage();
  const [riders, setRiders] = useState(9);

  const perRider = Math.floor(MICROBUS_TRIP_BDT / riders);
  const remainder = MICROBUS_TRIP_BDT - perRider * riders;
  const payerShare = perRider + remainder;
  const savedPct = Math.round(((MICROBUS_TRIP_BDT - perRider) / MICROBUS_TRIP_BDT) * 100);

  const highlights = [
    {
      icon: Bus,
      title:
        locale === "en"
          ? "1. 7–11 Seat Noah & HiAce Pools"
          : "১. ৭–১১ সিটের নোয়াহ ও হাইয়েস পুল",
      body:
        locale === "en"
          ? "Ideal for university batches, corporate teams, and morning office groups travelling together on fixed Dhaka corridors."
          : "বিশ্ববিদ্যালয়ের ব্যাচ, অফিস টিম বা নিয়মিত যাত্রীদের দলবদ্ধ যাতায়াতের জন্য ঢাকার নির্দিষ্ট রুটে আরামদায়ক মাইক্রোবাস শেয়ারিং।",
    },
    {
      icon: ShieldCheck,
      title:
        locale === "en"
          ? "2. Same-Institution Verified Seats"
          : "২. একই প্রতিষ্ঠানের ভেরিফায়েড আসন",
      body:
        locale === "en"
          ? "Every microbus host submits vehicle fitness & driving license for moderator approval before any seat opens for booking."
          : "বুকিং চালু হওয়ার আগেই প্রতিটি মাইক্রোবাস হোস্টের লাইসেন্স ও গাড়ির কাগজপত্র মডারেটর কর্তৃক যাচাই করা হয়।",
    },
    {
      icon: Users,
      title:
        locale === "en"
          ? "3. Exact Group Split Ledger"
          : "৩. সমান গ্রুপ ভাড়া ও নির্ভুল খাতা",
      body:
        locale === "en"
          ? `On a ৳${MICROBUS_TRIP_BDT} microbus split across ${riders} riders, ${riders - 1} pay ৳${perRider} and the host covers the ৳${remainder} remainder (৳${payerShare}).`
          : `৳${MICROBUS_TRIP_BDT} ভাড়া ${riders} জনে ভাগ হলে ${riders - 1} জন ৳${perRider} এবং হোস্ট বাকি ৳${remainder} সহ ৳${payerShare} দেবেন।`,
    },
  ];

  const popularRoutes = [
    {
      corridor: locale === "en" ? "Uttara → Motijheel" : "উত্তরা → মতিঝিল",
      time: "07:30 AM",
      seats: locale === "en" ? "9 seats · Noah" : "৯ সিট · নোয়াহ",
      fare: `৳${perRider}`,
    },
    {
      corridor: locale === "en" ? "Mirpur 10 → BUET / DU" : "মিরপুর ১০ → বুয়েট / ঢাবি",
      time: "08:00 AM",
      seats: locale === "en" ? "11 seats · HiAce" : "১১ সিট · হাইয়েস",
      fare: "৳81",
    },
    {
      corridor: locale === "en" ? "Kuril → Malibag" : "কুড়িল → মালিবাগ",
      time: "08:15 AM",
      seats: locale === "en" ? "7 seats · Noah" : "৭ সিট · নোয়াহ",
      fare: "৳100",
    },
  ];

  return (
    <section
      id="microbus"
      className="border-t border-line/70 bg-[#eef7f1] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
              <Bus className="h-3.5 w-3.5" />
              {locale === "en" ? "Microbus Pool · Group Commuting" : "মাইক্রোবাস পুল · গ্রুপ যাতায়াত"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              {locale === "en"
                ? "Daily Microbus Sharing for Campus & Office Groups."
                : "ক্যাম্পাস ও অফিস টিমের জন্য প্রতিদিনের শেয়ার্ড মাইক্রোবাস।"}
            </h2>
            <p className="mt-2.5 text-sm text-ink-secondary sm:text-base">
              {locale === "en"
                ? "Bigger vehicles, lower cost per seat, and fixed morning/evening routes across Dhaka — with full document verification."
                : "বড় গাড়িতে আরও কম মাথাপিছু খরচ এবং সকাল-বিকালের ফিক্সড রুট—সব কাগজপত্র যাচাইকৃত ও নিরাপদ।"}
            </p>
          </div>
          <Link
            href="/dashboard/rider"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-brand px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-dark"
          >
            <span>{locale === "en" ? "Join a Microbus Pool" : "মাইক্রোবাস পুলে যোগ দাও"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-soft text-emerald-dark">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Microbus Split + Sample Routes */}
        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-line bg-surface p-5 shadow-sm lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-ink">
                {locale === "en" ? "Quick Group Fare Split" : "গ্রুপ ভাড়া হিসাব"}
              </span>
              <span className="rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-bold text-emerald-dark">
                {locale === "en" ? `Save ${savedPct}%` : `${savedPct}% সাশ্রয়`}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-secondary">
                <span>{locale === "en" ? "Number of riders" : "যাত্রী সংখ্যা"}</span>
                <span className="tabular-nums text-ink">{riders}</span>
              </div>
              <input
                type="range"
                min={6}
                max={11}
                step={1}
                value={riders}
                onChange={(e) => setRiders(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-600 cursor-pointer"
                aria-label="Number of microbus riders"
              />
              <div className="mt-1 flex justify-between text-[10px] text-ink-muted tabular-nums">
                <span>6</span>
                <span>7</span>
                <span>8</span>
                <span>9</span>
                <span>10</span>
                <span>11</span>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-line bg-canvas p-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-ink-secondary">
                  {locale === "en" ? "Per seat (total ৳900)" : "প্রতি সিট (মোট ৳৯০০)"}
                </span>
                <span className="text-2xl font-extrabold tabular-nums text-emerald-dark">
                  ৳{perRider}
                </span>
              </div>
              <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ink-muted">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-brand" />
                <span>
                  {locale === "en"
                    ? `Exact total: ${riders - 1}×৳${perRider} + Host ৳${payerShare} = ৳${MICROBUS_TRIP_BDT}`
                    : `সঠিক যোগফল: ${riders - 1}×৳${perRider} + হোস্ট ৳${payerShare} = ৳${MICROBUS_TRIP_BDT}`}
                </span>
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
            {popularRoutes.map((route) => (
              <div
                key={route.corridor}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-4 shadow-sm"
              >
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-canvas px-2 py-0.5 text-[10px] font-semibold text-ink-secondary">
                    <Clock className="h-3 w-3 text-teal-brand" />
                    {route.time}
                  </span>
                  <h3 className="mt-2.5 text-sm font-bold text-ink">
                    {route.corridor}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">{route.seats}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-base font-extrabold tabular-nums text-emerald-dark">
                    {route.fare}
                    <span className="text-[11px] font-medium text-ink-muted">
                      {locale === "en" ? "/seat" : "/সিট"}
                    </span>
                  </span>
                  <Link
                    href="/dashboard/rider"
                    className="text-xs font-semibold text-emerald-brand hover:underline"
                  >
                    {locale === "en" ? "Request →" : "অনুরোধ →"}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
