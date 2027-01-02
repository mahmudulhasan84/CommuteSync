"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CostCalculatorSection } from "@/components/CostCalculatorSection";
import { useLanguage } from "@/lib/language-context";

export default function FareSplitPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-[#fbfdfb]">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-line/70 bg-[#eef7f1] py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold tracking-[-0.02em] text-ink sm:text-4xl">
              {locale === "en" ? "Transparent Fare Split Calculator" : "স্বচ্ছ ভাড়া ভাগ ক্যালকুলেটর"}
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-ink-secondary sm:text-base">
              {locale === "en"
                ? "See exact per-rider cost with zero rounding confusion — every taka adds up to the exact trip total."
                : "প্রতি যাত্রীর নির্ভুল ভাড়া আগেই দেখে নাও—কোনো বাড়তি বা কম হিসাব ছাড়াই মোট ভাড়ার সাথে হুবহু মিলে যায়।"}
            </p>
          </div>
        </section>
        <CostCalculatorSection />
      </main>
      <Footer />
    </div>
  );
}
