"use client";

import React from "react";
import Link from "next/link";
import { Users, Lock, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function CngPoolSection() {
  const { locale } = useLanguage();

  const steps = [
    {
      icon: Users,
      title:
        locale === "en"
          ? "1. Join a ±15m Time Pool"
          : "১. ±১৫ মিনিটের সিএনজি পুলে যুক্ত হও",
      body:
        locale === "en"
          ? "Pick your corridor (e.g., Kuril → Malibag) and departure window. Up to 3 verified riders share one CNG."
          : "তোমার রুট (যেমন: কুড়িল → মালিবাগ) ও সময় বাছাই করো। সর্বোচ্চ ৩ জন ভেরিফায়েড যাত্রী একটি সিএনজি শেয়ার করবে।",
    },
    {
      icon: Lock,
      title:
        locale === "en"
          ? "2. Numbers Stay Hidden Until Confirmed"
          : "২. সবাই রাজি না হওয়া পর্যন্ত নম্বর গোপন",
      body:
        locale === "en"
          ? "Names and phone numbers remain masked until every member taps Confirm — zero spam or unwanted calls."
          : "প্রত্যেকে নিশ্চিত না করা পর্যন্ত কারো নাম ও ফোন নম্বর দেখানো হয় না—তাই কোনো অপ্রয়োজনীয় কল বা স্প্যাম নেই।",
    },
    {
      icon: CheckCircle2,
      title:
        locale === "en"
          ? "3. Exact Equal CNG Fare Split"
          : "৩. সমান ভাড়া ভাগ (কোনো বাকি-গোলমাল নেই)",
      body:
        locale === "en"
          ? "On a ৳200 CNG trip split 3 ways, two riders pay ৳66 and the payer covers the ৳2 rounding remainder (৳68) — exact ৳200 total."
          : "৳২০০ সিএনজি ভাড়া ৩ জনে ভাগ হলে ২ জন ৳৬৬ এবং যিনি পরিশোধ করেন তিনি বাড়তি ৳২ সহ ৳৬৮ দেবেন—মোট ঠিক ৳২০০।",
    },
  ];

  return (
    <section
      id="cng-pool"
      className="border-t border-line/70 bg-gradient-to-b from-surface to-[#f2faf7] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-soft px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
              <ShieldCheck className="h-3.5 w-3.5" />
              {locale === "en" ? "CNG Pool · Demand Sharing" : "সিএনজি পুল · শেয়ার্ড যাতায়াত"}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              {locale === "en"
                ? "No Car Match Today? Share a Verified CNG Pool."
                : "আজ গাড়ি ম্যাচ হয়নি? ভেরিফায়েড সিএনজি পুলে যুক্ত হও।"}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary sm:text-base">
              {locale === "en"
                ? "Built specifically for Dhaka's daily CNG commuters — private, fair, and women-only friendly."
                : "ঢাকার প্রতিদিনের সিএনজি যাত্রীদের জন্য নিরাপদ, ন্যায্য এবং নারী-বান্ধব শেয়ারিং ব্যবস্থা।"}
            </p>
          </div>
          <Link
            href="/register"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-emerald-brand px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-dark"
          >
            <span>{locale === "en" ? "Join a CNG Pool" : "সিএনজি পুলে যোগ দাও"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="rounded-2xl border border-line bg-surface p-6 shadow-sm"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {s.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
