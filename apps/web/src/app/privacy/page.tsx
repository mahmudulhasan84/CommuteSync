"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";

export default function PrivacyPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <h1 className="text-2xl font-bold text-ink sm:text-3xl">
          {locale === "en"
            ? "Privacy Policy, Terms & Project Notice"
            : "গোপনীয়তা নীতি, শর্তাবলি ও প্রকল্প তথ্য"}
        </h1>

        <div className="mt-6 space-y-5 rounded-2xl border border-line bg-surface p-6 text-sm leading-relaxed text-ink-secondary">
          <section>
            <h2 className="text-base font-bold text-ink">
              {locale === "en" ? "Institutional ID Privacy" : "প্রাতিষ্ঠানিক আইডি সুরক্ষা"}
            </h2>
            <p className="mt-1.5">
              {locale === "en"
                ? "CommuteSync never asks for your National ID (NID). Student or employee ID photos are kept solely inside a private moderator review queue and are permanently deleted immediately after approval or rejection."
                : "CommuteSync কখনোই জাতীয় পরিচয়পত্র (NID) চায় না। শিক্ষার্থী বা কর্মী আইডি কার্ডের ছবি শুধু মডারেটরের ব্যক্তিগত যাচাই তালিকায় থাকে এবং অনুমোদন বা বাতিলের সাথে সাথেই স্থায়ীভাবে মুছে ফেলা হয়।"}
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-ink">
              {locale === "en" ? "Safety & Emergency Notice" : "নিরাপত্তা ও জরুরি তথ্য"}
            </h2>
            <p className="mt-1.5">
              {locale === "en"
                ? "The SOS control alerts community moderators and displays a direct 999 emergency call shortcut. Always contact 999 or trusted contacts directly in urgent situations."
                : "SOS বাটন কমিউনিটি মডারেটরদের সতর্কবার্তা পাঠায় এবং সরাসরি ৯৯৯ নম্বরে কল করার লিংক দেখায়। জরুরি পরিস্থিতিতে সরাসরি ৯৯৯ বা বিশ্বস্ত পরিচিতদের সাথে যোগাযোগ করো।"}
            </p>
          </section>

          <section className="rounded-xl bg-tint p-4 text-xs font-medium text-ink">
            {locale === "en"
              ? "Educational project notice: CommuteSync is built as an academic & community prototype for verified Dhaka campus and office commuting."
              : "শিক্ষামূলক প্রকল্প: CommuteSync ঢাকার ভেরিফায়েড ক্যাম্পাস ও অফিস যাতায়াতের জন্য একটি শিক্ষামূলক ও কমিউনিটি প্রকল্প হিসেবে তৈরি।"}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
