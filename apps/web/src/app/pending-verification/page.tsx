"use client";

import React from "react";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";

export default function PendingVerificationPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-16">
        <div className="w-full rounded-2xl border border-line bg-surface p-8 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-soft text-amber-brand">
            <Clock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-ink">
            {locale === "en"
              ? "Verification in review"
              : "পরিচয় যাচাই অপেক্ষমাণ"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {locale === "en"
              ? "While your institutional ID is pending moderator review, route search, seat booking, and hosting remain locked. Your uploaded ID image is permanently deleted right after the decision."
              : "মডারেটর তোমার প্রাতিষ্ঠানিক আইডি যাচাই না করা পর্যন্ত রুট সার্চ, সিট বুকিং ও রাইড তৈরি বন্ধ থাকবে। সিদ্ধান্তের সাথে সাথেই তোমার আইডি কার্ডের ছবি মুছে ফেলা হবে।"}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:bg-tint"
            >
              {locale === "en" ? "Back to home" : "হোম পেজে যাও"}
            </Link>
            <Link
              href="/verify"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-brand px-4 text-sm font-semibold text-white hover:bg-emerald-dark"
            >
              {locale === "en" ? "View verification status" : "অবস্থা দেখো"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
