"use client";

import React from "react";
import Link from "next/link";
import { UserRound, CarFront, ShieldAlert } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { copy, t } from "@/lib/i18n";

const ROLE_CARDS = [
  {
    href: "/dashboard/rider",
    icon: UserRound,
    title: { en: "Rider Workspace", bn: "যাত্রী ড্যাশবোর্ড" },
    summary: {
      en: "Manage Sun–Thu daily seat reservations, view your verified boarding pass, and check your automated monthly fuel share.",
      bn: "রবি–বৃহস্পতি আসন বুকিং পরিবর্তন করো, ভেরিফায়েড বোর্ডিং পাস দেখো এবং মাসিক খরচের হিসাব যাচাই করো।",
    },
    accent: "text-teal-brand bg-teal-50 border-teal-100",
  },
  {
    href: "/dashboard/host",
    icon: CarFront,
    title: { en: "Ride Host Console", bn: "রাইড হোস্ট কনসোল" },
    summary: {
      en: "Configure recurring route stops, review incoming verified rider requests, track open seats, and monitor fuel reimbursement.",
      bn: "নিয়মিত রুট ও স্টপেজ পরিচালনা করো, যাত্রীদের অনুরোধ অনুমোদন করো ও মাসিক জ্বালানি আদায় ট্র্যাক করো।",
    },
    accent: "text-emerald-brand bg-emerald-soft border-emerald-100",
  },
  {
    href: "/dashboard/moderator",
    icon: ShieldAlert,
    title: { en: "Moderator Console", bn: "মডারেটর প্যানেল" },
    summary: {
      en: "Approve institutional ID documents, oversee corridor health, resolve safety notes, and monitor background worker services.",
      bn: "প্রাতিষ্ঠানিক আইডি যাচাই করো, রুটের নিরাপত্তা তদারকি করো ও ব্যাকগ্রাউন্ড সার্ভিসের অবস্থা পর্যবেক্ষণ করো।",
    },
    accent: "text-ink bg-tint border-line",
  },
];

export function RolePreviewSection() {
  const { locale } = useLanguage();

  return (
    <section className="border-t border-line bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
              {t(copy.roles.title, locale)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t(copy.roles.subtitle, locale)}
            </p>
          </div>
          <Link
            href="/verify"
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink transition-colors hover:bg-tint"
          >
            {locale === "en" ? "Start ID verification" : "আইডি যাচাই শুরু করো"}
          </Link>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {ROLE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.href}
                href={card.href}
                className="group flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6 transition-colors hover:border-emerald-brand/50 hover:bg-surface"
              >
                <div>
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${card.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink">
                    {t(card.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {t(card.summary, locale)}
                  </p>
                </div>
                <span className="mt-6 text-sm font-semibold text-emerald-brand group-hover:text-emerald-dark">
                  {t(copy.roles.openPreview, locale)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
