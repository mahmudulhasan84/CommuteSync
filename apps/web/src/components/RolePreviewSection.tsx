"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Users,
  CarFront,
  ShieldCheck,
  ArrowRight,
  Clock,
  Armchair,
  Hourglass,
  CheckCircle2,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

type RoleTab = "rider" | "host" | "moderator";

export function RolePreviewSection() {
  const { locale } = useLanguage();
  const [role, setRole] = useState<RoleTab>("rider");

  const roles: Array<{
    id: RoleTab;
    label: string;
    icon: typeof Users;
    heading: string;
    steps: Array<{ title: string; body: string }>;
    ctaLabel: string;
    ctaHref: string;
    cardTitle: string;
    cardBadge: string;
    cardSubBadge: string;
    routeLabel: string;
    score: number;
    time: string;
    seats: string;
    fare: string;
    banner: string;
    btnLabel: string;
    vehicleLine: string;
  }> = [
    {
      id: "rider",
      label: locale === "en" ? "Rider Mode" : "যাত্রী মোড",
      icon: Users,
      heading: locale === "en" ? "RIDER JOURNEY" : "যাত্রীর অভিজ্ঞতা",
      steps: [
        {
          title:
            locale === "en"
              ? "1. Pick Corridor & ±15m Flex Window"
              : "১. রুট ও ±১৫ মিনিট ফ্লেক্স সময় বাছাই",
          body:
            locale === "en"
              ? "Set your daily stops and flexible departure window for optimal matching."
              : "সঠিক ম্যাচিংয়ের জন্য প্রতিদিনের স্টপ ও সুবিধাজনক সময় ঠিক করো।",
        },
        {
          title:
            locale === "en"
              ? "2. Instant 0–100 Match Score & Waitlist"
              : "২. ০–১০০ ম্যাচ স্কোর ও ওয়েটলিস্ট",
          body:
            locale === "en"
              ? "Smart ranking based on detours and reliability — seats aren't held on waitlists; you get a 15-min window to book when one opens."
              : "রুট ও নির্ভরযোগ্যতার ভিত্তিতে র‍্যাংকিং — ওয়েটলিস্টে সিট ধরে রাখা হয় না; খালি হলে ১৫ মিনিটের মধ্যে বুক করার সুযোগ পাও।",
        },
        {
          title:
            locale === "en"
              ? "3. Confirm Trip & Track দিয়েছি/পেয়েছি Ledger"
              : "৩. ট্রিপ নিশ্চিত ও দিয়েছি/পেয়েছি হিসাব",
          body:
            locale === "en"
              ? "Lock your booking with boarding PIN and track monthly shared costs clearly."
              : "বোর্ডিং পিন দিয়ে ট্রিপ নিশ্চিত করো এবং মাসিক শেয়ার্ড খরচ পরিষ্কারভাবে ট্র্যাক করো।",
        },
      ],
      ctaLabel: locale === "en" ? "Start as a Rider" : "যাত্রী হিসেবে শুরু করো",
      ctaHref: "/dashboard/rider",
      cardTitle: "Tanvir Rahman",
      cardBadge: locale === "en" ? "Verified Host" : "ভেরিফায়েড হোস্ট",
      cardSubBadge: locale === "en" ? "96% Reliable" : "৯৬% নির্ভরযোগ্য",
      routeLabel: "Kuril → Malibag",
      score: 94,
      time: "08:15 AM",
      seats: locale === "en" ? "2 Seats Left" : "২টি সিট খালি",
      fare: locale === "en" ? "৳80 max" : "সর্বোচ্চ ৳৮০",
      banner:
        locale === "en"
          ? "15:00 window to book (no seat hold)"
          : "১৫:০০ মিনিট সময় (সিট ধরে রাখা হয় না)",
      btnLabel: locale === "en" ? "Book Seat" : "সিট বুক করো",
      vehicleLine: "Toyota Aqua • Blue • Dhaka Metro-Ga 23-4567",
    },
    {
      id: "host",
      label: locale === "en" ? "Host Mode" : "হোস্ট মোড",
      icon: CarFront,
      heading: locale === "en" ? "HOST JOURNEY" : "হোস্টের অভিজ্ঞতা",
      steps: [
        {
          title:
            locale === "en"
              ? "1. Register Car & Daily Schedule"
              : "১. গাড়ি ও প্রতিদিনের রুট নিবন্ধন",
          body:
            locale === "en"
              ? "Add your vehicle, passenger seats (excluding driver), and recurring weekdays."
              : "গাড়ির তথ্য, চালক বাদে যাত্রী আসন এবং সাপ্তাহিক রুট সেট করো।",
        },
        {
          title:
            locale === "en"
              ? "2. Approve Verified Colleagues"
              : "২. যাচাইকৃত সহকর্মী অনুমোদন",
          body:
            locale === "en"
              ? "Review boarding requests from your own campus or office domain only."
              : "শুধু নিজের ক্যাম্পাস বা অফিস ডোমেইনের যাত্রীদের অনুরোধ অনুমোদন করো।",
        },
        {
          title:
            locale === "en"
              ? "3. PIN Check-In & Cost Recovery"
              : "৩. পিন চেক-ইন ও খরচ শেয়ার",
          body:
            locale === "en"
              ? "Verify each rider with a 4-digit PIN and confirm monthly দিয়েছি/পেয়েছি settlements."
              : "৪ ডিজিটের পিন দিয়ে যাত্রী নিশ্চিত করো এবং মাসিক দিয়েছি/পেয়েছি হিসাব মেলাও।",
        },
      ],
      ctaLabel: locale === "en" ? "Start as a Host" : "হোস্ট হিসেবে শুরু করো",
      ctaHref: "/dashboard/host",
      cardTitle: "Sadia Islam",
      cardBadge: locale === "en" ? "Verified Rider" : "ভেরিফায়েড যাত্রী",
      cardSubBadge: locale === "en" ? "98% On-Time" : "৯৮% সময়নিষ্ঠ",
      routeLabel: "Mirpur 10 → BUET",
      score: 96,
      time: "07:45 AM",
      seats: locale === "en" ? "1 Seat Request" : "১টি আসন অনুরোধ",
      fare: locale === "en" ? "৳85 share" : "শেয়ার ৳৮৫",
      banner:
        locale === "en"
          ? "Same-institution verified email match"
          : "একই প্রতিষ্ঠানের ভেরিফায়েড ইমেইল ম্যাচ",
      btnLabel: locale === "en" ? "Open Host Console" : "হোস্ট কনসোল খোলো",
      vehicleLine: "Honda Grace • Silver • Dhaka Metro-Ga 31-1042",
    },
    {
      id: "moderator",
      label: locale === "en" ? "Moderator" : "মডারেটর",
      icon: ShieldCheck,
      heading: locale === "en" ? "MODERATOR WORKSPACE" : "মডারেটর প্যানেল",
      steps: [
        {
          title:
            locale === "en"
              ? "1. Privacy-First ID Review Queue"
              : "১. গোপনীয়তা-সম্মত আইডি রিভিউ",
          body:
            locale === "en"
              ? "Approve or reject institutional ID uploads — images are wiped automatically after decision."
              : "প্রাতিষ্ঠানিক আইডি অনুমোদন/বাতিল করো; সিদ্ধান্তের পর ছবি অটোমেটিক মুছে যায়।",
        },
        {
          title:
            locale === "en"
              ? "2. Stop Pin & Safety Management"
              : "২. স্টপ পিন ও নিরাপত্তা ব্যবস্থাপনা",
          body:
            locale === "en"
              ? "Review user-proposed pickup pins and respond to trip safety reports and SOS alerts."
              : "নতুন স্টপ প্রস্তাব যাচাই করো এবং যেকোনো রিপোর্ট বা SOS অ্যালার্টে দ্রুত ব্যবস্থা নাও।",
        },
        {
          title:
            locale === "en"
              ? "3. Audit Logs & Worker Health"
              : "৩. অডিট লগ ও ওয়ার্কার মনিটর",
          body:
            locale === "en"
              ? "Monitor background ride generation and monthly statement jobs with full audit trail."
              : "ব্যাকগ্রাউন্ড জব, রাইড জেনারেশন ও মাসিক হিসাবের অডিট লগ নজরে রাখো।",
        },
      ],
      ctaLabel: locale === "en" ? "Open Moderator View" : "মডারেটর প্যানেল খোলো",
      ctaHref: "/dashboard/moderator",
      cardTitle: locale === "en" ? "Campus Review Queue" : "ক্যাম্পাস রিভিউ কিউ",
      cardBadge: locale === "en" ? "Moderator Only" : "শুধু মডারেটর",
      cardSubBadge: locale === "en" ? "Audit Logged" : "অডিট সংরক্ষিত",
      routeLabel: "BUET / DU / Corporate",
      score: 100,
      time: locale === "en" ? "Real-time" : "তাৎক্ষণিক",
      seats: locale === "en" ? "Zero NID Stored" : "কোনো NID নেই",
      fare: locale === "en" ? "Auto-Wiped IDs" : "ছবি অটো-ডিলিট",
      banner:
        locale === "en"
          ? "Protected by cs_session & role guards"
          : "সেশন ও রোল গার্ড দিয়ে সুরক্ষিত",
      btnLabel: locale === "en" ? "Review Queue" : "কিউ দেখো",
      vehicleLine:
        locale === "en"
          ? "Closed community moderation · Asia/Dhaka"
          : "ক্লোজড কমিউনিটি মডারেশন · ঢাকা সময়",
    },
  ];

  const active = roles.find((r) => r.id === role) ?? roles[0];

  return (
    <section
      id="roles"
      className="border-t border-line/70 bg-gradient-to-b from-surface to-[#f4faf8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
            {locale === "en" ? "Role Preview" : "রোল প্রিভিউ"}
          </span>
          <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            {locale === "en"
              ? "One Platform, Tailored for Every Role"
              : "এক প্ল্যাটফর্ম, সবার জন্য আলাদা সুবিধা"}
          </h2>

          {/* Segmented Role Pill Switcher */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-line bg-tint p-1">
            {roles.map((r) => {
              const Icon = r.icon;
              const isSelected = role === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    isSelected
                      ? "bg-emerald-brand text-white shadow-sm"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{r.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Role Content Card */}
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-line bg-surface p-6 shadow-sm sm:p-8 lg:grid-cols-12">
          {/* Left: 3-Step Journey */}
          <div className="space-y-6 lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-dark">
              {active.heading}
            </div>
            <div className="relative space-y-5">
              <div className="absolute bottom-4 left-3.5 top-4 w-[1.5px] bg-emerald-200" />
              {active.steps.map((s, idx) => (
                <div key={s.title} className="relative flex gap-3.5">
                  <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-brand text-xs font-bold text-white shadow-sm">
                    {idx + 1}
                  </div>
                  <div className="pt-0.5">
                    <h3 className="text-sm font-bold text-ink sm:text-base">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {s.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href={active.ctaHref}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-brand px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-dark"
            >
              <span>{active.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Right: Preview Match Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-line bg-canvas/50 p-5 shadow-md sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-sm font-bold text-emerald-dark ring-2 ring-emerald-200">
                    {active.cardTitle
                      .split(" ")
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <div className="text-base font-bold text-ink">
                      {active.cardTitle}
                    </div>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-brand px-2 py-0.5 text-[10px] font-bold text-white">
                        <CheckCircle2 className="h-2.5 w-2.5" />
                        {active.cardBadge}
                      </span>
                      <span className="rounded-full bg-emerald-soft px-2 py-0.5 text-[10px] font-semibold text-emerald-dark">
                        {active.cardSubBadge}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Radial Match Score Ring */}
                <div className="relative h-20 w-20 shrink-0">
                  <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#e2e8f0"
                      strokeWidth="8"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray={`${(active.score / 100) * 2 * Math.PI * 40} ${2 * Math.PI * 40}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                    <span className="text-[9px] font-medium text-ink-muted">
                      {locale === "en" ? "Score" : "স্কোর"}
                    </span>
                    <span className="text-lg font-bold tabular-nums text-ink">
                      {active.score}
                      <span className="text-[10px] font-normal text-ink-muted">
                        /100
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-line bg-surface p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-ink">
                    {active.routeLabel}
                  </span>
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-brand ring-4 ring-emerald-soft" />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-medium text-ink-secondary">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2 py-1">
                    <Clock className="h-3 w-3 text-teal-brand" />
                    {active.time}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-canvas px-2 py-1">
                    <Armchair className="h-3 w-3 text-emerald-brand" />
                    {active.seats}
                  </span>
                  <span className="rounded-lg bg-emerald-soft px-2 py-1 font-bold text-emerald-dark">
                    {active.fare}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-soft/80 px-3 py-2 text-xs font-semibold text-amber-900">
                <Hourglass className="h-3.5 w-3.5 text-amber-brand" />
                <span>{active.banner}</span>
              </div>

              <Link
                href={active.ctaHref}
                className="mt-3 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-emerald-brand text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-dark"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{active.btnLabel}</span>
              </Link>

              <p className="mt-3 text-center text-[11px] text-ink-muted">
                {active.vehicleLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
