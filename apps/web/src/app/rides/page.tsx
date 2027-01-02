"use client";

import React from "react";
import Link from "next/link";
import { Car, Bus, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RouteMatcherSection } from "@/components/RouteMatcherSection";
import { MicrobusSection } from "@/components/MicrobusSection";
import { CngPoolSection } from "@/components/CngPoolSection";
import { useLanguage } from "@/lib/language-context";

export default function RidesPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-[#eef7f1]">
      <Navbar />
      <main className="flex-1">
        {/* Page Intro + 3-Service Switcher */}
        <section className="border-b border-line/70 bg-[#eef7f1] py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold tracking-[-0.02em] text-ink sm:text-4xl">
              {locale === "en"
                ? "Three Verified Ways to Commute in Dhaka"
                : "ঢাকায় ভেরিফায়েড যাতায়াতের ৩টি মাধ্যম"}
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-ink-secondary sm:text-base">
              {locale === "en"
                ? "Choose Carpool for daily sedans, Microbus for campus/office groups, or CNG Pool for quick ±15 min shared trips."
                : "প্রতিদিনের কারপুল, ক্যাম্পাস বা অফিস গ্রুপের জন্য মাইক্রোবাস, অথবা দ্রুত ±১৫ মিনিটের সিএনজি পুল বাছাই করো।"}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="#carpool"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-surface px-4 text-sm font-semibold text-emerald-dark shadow-sm transition-colors hover:bg-emerald-soft"
              >
                <Car className="h-4 w-4 text-emerald-brand" />
                <span>{locale === "en" ? "1. Carpool (Car)" : "১. কারপুল (কার)"}</span>
              </Link>
              <Link
                href="#microbus"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-surface px-4 text-sm font-semibold text-emerald-dark shadow-sm transition-colors hover:bg-emerald-soft"
              >
                <Bus className="h-4 w-4 text-emerald-brand" />
                <span>{locale === "en" ? "2. Microbus Pool" : "২. মাইক্রোবাস পুল"}</span>
              </Link>
              <Link
                href="#cng-pool"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-emerald-200 bg-surface px-4 text-sm font-semibold text-emerald-dark shadow-sm transition-colors hover:bg-emerald-soft"
              >
                <Users className="h-4 w-4 text-emerald-brand" />
                <span>{locale === "en" ? "3. CNG Pool" : "৩. সিএনজি পুল"}</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Section 1: Carpool */}
        <div id="carpool">
          <RouteMatcherSection />
        </div>

        {/* Section 2: Microbus */}
        <MicrobusSection />

        {/* Section 3: CNG Pool */}
        <CngPoolSection />
      </main>
      <Footer />
    </div>
  );
}
