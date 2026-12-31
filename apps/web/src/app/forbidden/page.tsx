"use client";

import React from "react";
import Link from "next/link";
import { ShieldOff } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useLanguage } from "@/lib/language-context";

export default function ForbiddenPage() {
  const { locale } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />
      <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-16">
        <div className="w-full rounded-2xl border border-line bg-surface p-8 text-center">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-tint text-ink">
            <ShieldOff className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-bold text-ink">
            {locale === "en" ? "Access denied" : "অনুমতি নেই"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            {locale === "en"
              ? "Your current role does not have permission to view this page."
              : "তোমার বর্তমান রোলে এই পেজটি দেখার অনুমতি নেই।"}
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-brand px-5 text-sm font-semibold text-white hover:bg-emerald-dark"
            >
              {locale === "en" ? "Return home" : "হোমে ফিরে যাও"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
