"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Globe,
  ShieldCheck,
  Gift,
  TrendingDown,
  ArrowRight,
  Smartphone,
  MapPin,
  X,
} from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useLanguage } from "@/lib/language-context";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const PILOT_STOPS = [
  { en: "Kuril", bn: "কুড়িল" },
  { en: "Bashundhara", bn: "বসুন্ধরা" },
  { en: "Notun Bazar", bn: "নতুন বাজার" },
  { en: "Badda", bn: "বাড্ডা" },
  { en: "Rampura", bn: "রামপুরা" },
  { en: "Malibag", bn: "মালিবাগ" },
];

export function Footer() {
  const { locale, toggleLocale } = useLanguage();
  const pathname = usePathname();
  const showClosingBanner = pathname === "/";
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => {});
      setDeferredPrompt(null);
    } else {
      setShowInstallHelp(true);
    }
  };

  return (
    <footer className="mt-auto border-t border-line/70 bg-[#fbfdfb]">
      {/* Concept 6F Community Closing CTA Banner (Home page) */}
      {showClosingBanner && (
        <section className="mx-auto max-w-6xl px-4 pb-10 pt-14 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-[#e9f7f2] px-5 py-12 text-center shadow-sm sm:px-10 sm:py-14 lg:px-44">
            {/* Left Dhaka Carpool Illustration */}
            <img
              src="/images/closing-commute-left.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none hidden h-36 w-auto select-none object-contain opacity-95 lg:absolute lg:bottom-0 lg:left-0 lg:block xl:h-44"
            />
            {/* Right Dhaka CNG & Cycle Illustration */}
            <img
              src="/images/closing-commute-right.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none hidden h-36 w-auto select-none object-contain opacity-95 lg:absolute lg:bottom-0 lg:right-0 lg:block xl:h-44"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/70 bg-white/80 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-dark">
                {locale === "en" ? "Community Closing" : "কমিউনিটিতে যুক্ত হও"}
              </span>

              <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-emerald-950 sm:text-4xl">
                {locale === "en"
                  ? "Your Next Ride Is Already on Your Route."
                  : "তোমার পরবর্তী রাইড এখনই তোমার রুটে।"}
              </h2>

              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-emerald-900 sm:text-sm">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-brand" />
                  {locale === "en"
                    ? "Verified Campus & Office IDs"
                    : "ভেরিফায়েড ক্যাম্পাস ও অফিস আইডি"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Gift className="h-4 w-4 text-emerald-brand" />
                  {locale === "en" ? "Free to Join" : "ফ্রিতে যুক্ত হও"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <TrendingDown className="h-4 w-4 text-emerald-brand" />
                  {locale === "en" ? "Zero Surge" : "কোনো সার্জ নেই"}
                </span>
              </div>

              <p className="mt-4 text-xs font-semibold text-emerald-900/80 sm:text-sm">
                {locale === "en"
                  ? "Closed Dhaka campus & office pilot · Sharing daily routes safely"
                  : "ঢাকার ক্যাম্পাস ও অফিস পাইলট কমিউনিটি · নিরাপদ দৈনন্দিন শেয়ারিং"}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/verify"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-orange-cta px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-cta-dark"
                >
                  <span>
                    {locale === "en"
                      ? "Verify ID & Join Free"
                      : "আইডি যাচাই ও ফ্রিতে যোগ দাও"}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => void handleInstallClick()}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-emerald-brand/40 bg-white px-5 text-sm font-semibold text-emerald-dark transition-colors hover:bg-emerald-soft cursor-pointer"
                >
                  <Smartphone className="h-4 w-4" />
                  <span>
                    {locale === "en" ? "Install Mobile PWA" : "মোবাইল অ্যাপ (PWA)"}
                  </span>
                </button>
              </div>

              {/* Pilot Stops Pill Bar */}
              <div className="mx-auto mt-7 inline-flex max-w-lg flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-line bg-white/95 px-3 py-2 text-[11px] font-medium text-ink-secondary shadow-sm">
                <span className="inline-flex items-center gap-1 px-1.5 font-semibold text-ink">
                  <MapPin className="h-3.5 w-3.5 text-orange-cta" />
                  {locale === "en" ? "Pilot Stops:" : "পাইলট স্টপ:"}
                </span>
                {PILOT_STOPS.map((stop) => (
                  <span
                    key={stop.en}
                    className="rounded-full border border-line bg-canvas px-2.5 py-0.5 text-ink"
                  >
                    {locale === "en" ? stop.en : stop.bn}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4-Column Structured Footer */}
      <div className="border-t border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-8">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <BrandMark className="h-8 w-8" />
                <span className="text-lg font-bold tracking-tight text-ink">
                  CommuteSync
                </span>
              </Link>
              <p className="mt-2 max-w-sm text-sm text-ink-secondary">
                {locale === "en"
                  ? "Dhaka's trusted verified campus & office carpool network."
                  : "ঢাকার বিশ্বস্ত ও ভেরিফায়েড ক্যাম্পাস ও অফিস কারপুল নেটওয়ার্ক।"}
              </p>
            </div>
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-canvas px-3.5 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-teal-brand" />
              <span>{locale === "en" ? "বাংলা / English" : "English / বাংলা"}</span>
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div>
              <h3 className="text-sm font-semibold text-ink">
                {locale === "en" ? "Explore Rides" : "রাইড খুঁজো"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                <li>
                  <Link href="/rides#carpool" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Carpool (Car)" : "কারপুল (কার)"}
                  </Link>
                </li>
                <li>
                  <Link href="/rides#microbus" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Microbus Pool" : "মাইক্রোবাস পুল"}
                  </Link>
                </li>
                <li>
                  <Link href="/rides#cng-pool" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "CNG Pool" : "সিএনজি পুল"}
                  </Link>
                </li>
                <li>
                  <Link href="/fare-split" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Fare Split" : "ভাড়া ভাগ"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink">
                {locale === "en" ? "For Commuters" : "যাত্রীদের জন্য"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                <li>
                  <Link href="/dashboard/rider" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Rider Workspace" : "যাত্রী ড্যাশবোর্ড"}
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard/host" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Host Console" : "হোস্ট কনসোল"}
                  </Link>
                </li>
                <li>
                  <Link href="/fare-split" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Fare Calculator" : "ভাড়া ক্যালকুলেটর"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink">
                {locale === "en" ? "Community" : "কমিউনিটি"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                <li>
                  <Link href="/verify" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Verified Dhaka IDs" : "আইডি যাচাইকরণ"}
                  </Link>
                </li>
                <li>
                  <Link href="/trust-safety" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Trust & Safety" : "বিশ্বাস ও নিরাপত্তা"}
                  </Link>
                </li>
                <li>
                  <Link href="/#cng-pool" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "CNG Demand Pools" : "সিএনজি ডিমান্ড পুল"}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-ink">
                {locale === "en" ? "Support & Legal" : "সহায়তা ও নীতি"}
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink-secondary">
                <li>
                  <Link href="/contact" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Contact & Complaints" : "যোগাযোগ ও অভিযোগ"}
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Terms & Rules" : "শর্তাবলি ও নিয়ম"}
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Privacy Policy" : "গোপনীয়তা নীতি"}
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Sign in" : "লগইন"}
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-emerald-brand transition-colors">
                    {locale === "en" ? "Create Account" : "নতুন অ্যাকাউন্ট"}
                  </Link>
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
                ? "Sample fares shown in BDT (৳) · No NID stored"
                : "নমুনা ভাড়া টাকায় (৳) · কোনো NID সংরক্ষিত হয় না"}
            </p>
          </div>
        </div>
      </div>

      {/* PWA Install Instructions Modal */}
      {showInstallHelp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
          onClick={() => setShowInstallHelp(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-soft text-emerald-brand">
                  <Smartphone className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-ink">
                  {locale === "en" ? "Install CommuteSync App" : "CommuteSync অ্যাপ ইনস্টল করো"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallHelp(false)}
                aria-label="Close"
                className="rounded-lg p-1 text-ink-muted hover:bg-tint hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-ink-secondary">
              <div className="rounded-xl border border-line bg-canvas p-3">
                <strong className="block text-ink">
                  {locale === "en" ? "Android (Chrome):" : "Android (Chrome):"}
                </strong>
                {locale === "en"
                  ? "Tap the ⋮ menu in the top-right corner, then choose 'Install app' or 'Add to Home screen'."
                  : "ওপরের ডানপাশের ⋮ মেনুতে ট্যাপ করে 'Install app' বা 'Add to Home screen' বাছাই করো।"}
              </div>
              <div className="rounded-xl border border-line bg-canvas p-3">
                <strong className="block text-ink">
                  {locale === "en" ? "iPhone (Safari):" : "iPhone (Safari):"}
                </strong>
                {locale === "en"
                  ? "Tap the Share icon at the bottom, then select 'Add to Home Screen'."
                  : "নিচের Share আইকনে ট্যাপ করে 'Add to Home Screen' বাছাই করো।"}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInstallHelp(false)}
              className="mt-5 h-10 w-full rounded-xl bg-emerald-brand text-sm font-semibold text-white hover:bg-emerald-dark cursor-pointer"
            >
              {locale === "en" ? "Got it" : "বুঝেছি"}
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
