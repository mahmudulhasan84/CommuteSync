"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TrustServicesSection } from "@/components/TrustServicesSection";
import { useLanguage } from "@/lib/language-context";

export default function TrustSafetyPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-[#eef7f1]">
      <Navbar />
      <main className="flex-1">
        <section className="border-b border-line/70 bg-[#fbfdfb] py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold tracking-[-0.02em] text-ink sm:text-4xl">
              {locale === "en" ? "Trust & Safety at CommuteSync" : "CommuteSync-এ বিশ্বাস ও নিরাপত্তা"}
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm text-ink-secondary sm:text-base">
              {locale === "en"
                ? "Verified institutional IDs (No NID required), Women-Only pools, contact masking, and clear trip ledgers."
                : "ভেরিফায়েড প্রাতিষ্ঠানিক আইডি (কোনো NID লাগে না), শুধু নারী পুল, নম্বর গোপন রাখা এবং স্বচ্ছ ভাড়ার খাতা।"}
            </p>
          </div>
        </section>
        <TrustServicesSection />
      </main>
      <Footer />
    </div>
  );
}
