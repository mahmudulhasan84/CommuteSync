"use client";

import React from "react";
import Link from "next/link";
import { Globe } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "@/lib/language-context";
import { copy, t } from "@/lib/i18n";

export function Footer() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <footer className="mt-auto border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark className="h-7 w-7" />
              <span className="text-base font-bold tracking-tight text-ink">
                CommuteSync
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
              {t(copy.footer.note, locale)}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">
              {t(copy.footer.dashboards, locale)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/dashboard/rider" className="hover:text-emerald-brand transition-colors">
                  {locale === "en" ? "Rider Workspace" : "যাত্রী ড্যাশবোর্ড"}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/host" className="hover:text-emerald-brand transition-colors">
                  {locale === "en" ? "Ride Host Console" : "রাইড হোস্ট কনসোল"}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/moderator" className="hover:text-emerald-brand transition-colors">
                  {locale === "en" ? "Moderator Queue" : "মডারেটর প্যানেল"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-ink">
              {t(copy.footer.account, locale)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
              <li>
                <Link href="/verify" className="hover:text-emerald-brand transition-colors">
                  {locale === "en" ? "Institutional ID verification" : "প্রাতিষ্ঠানিক আইডি যাচাইকরণ"}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-emerald-brand transition-colors">
                  {locale === "en" ? "Privacy & Terms" : "গোপনীয়তা ও শর্তাবলি"}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-emerald-brand transition-colors">
                  {locale === "en" ? "Sign in / Register" : "লগইন / রেজিস্টার"}
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={toggleLocale}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-brand hover:text-emerald-dark cursor-pointer"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>{locale === "en" ? "Switch to বাংলা" : "Switch to English"}</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            {locale === "en"
              ? "© 2026 CommuteSync. Built for verified Dhaka campus and office communities."
              : "© ২০২৬ CommuteSync। ঢাকার ভেরিফায়েড ক্যাম্পাস ও অফিস কমিউনিটির জন্য নির্মিত।"}
          </p>
          <p>
            {locale === "en"
              ? "UI prototype · Sample fares shown in BDT (৳)"
              : "ইউআই প্রোটোটাইপ · নমুনা ভাড়া টাকায় (৳) প্রদর্শিত"}
          </p>
        </div>
      </div>
    </footer>
  );
}
