"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CarFront,
  UserRound,
  UploadCloud,
  CheckCircle2,
  MailCheck,
  IdCard,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ORGANIZATIONS, CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";

export default function VerifyPage() {
  const { locale } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [role, setRole] = useState<"rider" | "host">("rider");
  const [fullName, setFullName] = useState(locale === "en" ? "Nabila Chowdhury" : "নাবিলা চৌধুরী");
  const [orgDomain, setOrgDomain] = useState(ORGANIZATIONS[0].domain);
  const [emailPrefix, setEmailPrefix] = useState("2005018");
  const [otpCode, setOtpCode] = useState("482910");
  const [idNumber, setIdNumber] = useState("STU-2005018");
  const [selectedCorridor, setSelectedCorridor] = useState(CORRIDORS[1].id);
  const [vehicleModel, setVehicleModel] = useState("Toyota Axio 2019 · Silver");
  const [fileName, setFileName] = useState("institutional_id_front.jpg");

  const org = ORGANIZATIONS.find((o) => o.domain === orgDomain) ?? ORGANIZATIONS[0];
  const corridor = CORRIDORS.find((c) => c.id === selectedCorridor) ?? CORRIDORS[0];
  const fullEmail = `${emailPrefix || "user"}@${orgDomain}`;

  const steps = [
    { num: 1, label: locale === "en" ? "Role & email" : "রোল ও ইমেইল" },
    { num: 2, label: locale === "en" ? "ID & route" : "আইডি ও রুট" },
    { num: 3, label: locale === "en" ? "Verified pass" : "ভেরিফায়েড পাস" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-canvas">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            {locale === "en"
              ? "Institutional email & ID verification"
              : "প্রাতিষ্ঠানিক ইমেইল ও আইডি যাচাইকরণ"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {locale === "en"
              ? "Every member belongs to a verified Dhaka university or corporate directory before booking or hosting a recurring seat."
              : "যেকোনো আসন বুক করা বা রুট তৈরি করার আগে প্রত্যেক সদস্যকে তার বিশ্ববিদ্যালয় বা অফিসের ইমেইল ও আইডি যাচাই করতে হয়।"}
          </p>
        </div>

        {/* Stepper */}
        <ol className="mt-8 grid grid-cols-3 gap-3">
          {steps.map((s) => {
            const done = step > s.num;
            const current = step === s.num;
            return (
              <li
                key={s.num}
                className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-semibold ${
                  current
                    ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                    : done
                    ? "border-line bg-surface text-ink"
                    : "border-line bg-canvas text-ink-muted"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                    done
                      ? "bg-emerald-brand text-white"
                      : current
                      ? "bg-emerald-dark text-white"
                      : "bg-tint text-ink-muted"
                  }`}
                >
                  {done ? "✓" : s.num}
                </span>
                <span className="truncate">{s.label}</span>
              </li>
            );
          })}
        </ol>

        {/* Form card */}
        <div className="mt-6 rounded-2xl border border-line bg-surface p-5 sm:p-8">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <span className="block text-sm font-semibold text-ink">
                  {locale === "en" ? "Choose your primary role" : "তোমার মূল রোল নির্বাচন করো"}
                </span>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setRole("rider")}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      role === "rider"
                        ? "border-emerald-brand bg-emerald-soft"
                        : "border-line bg-canvas hover:bg-tint"
                    }`}
                  >
                    <UserRound className="mt-0.5 h-5 w-5 shrink-0 text-teal-brand" />
                    <div>
                      <span className="block text-sm font-bold text-ink">
                        {locale === "en" ? "Daily Rider" : "নিয়মিত যাত্রী"}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-secondary">
                        {locale === "en"
                          ? "Reserve recurring seats and share monthly fuel costs."
                          : "প্রতিদিনের আসন বুক করো এবং মাসিক খরচ ভাগ করে নাও।"}
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRole("host")}
                    className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      role === "host"
                        ? "border-emerald-brand bg-emerald-soft"
                        : "border-line bg-canvas hover:bg-tint"
                    }`}
                  >
                    <CarFront className="mt-0.5 h-5 w-5 shrink-0 text-emerald-brand" />
                    <div>
                      <span className="block text-sm font-bold text-ink">
                        {locale === "en" ? "Ride Host" : "রাইড হোস্ট"}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-secondary">
                        {locale === "en"
                          ? "Drive your own car and invite verified peers along your corridor."
                          : "নিজের গাড়িতে ভেরিফায়েড সহকর্মী বা শিক্ষার্থীদের সাথে যাতায়াত করো।"}
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Full name (as on ID)" : "পূর্ণ নাম (আইডি কার্ড অনুযায়ী)"}
                  </span>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Organization / University" : "বিশ্ববিদ্যালয় বা প্রতিষ্ঠান"}
                  </span>
                  <select
                    value={orgDomain}
                    onChange={(e) => setOrgDomain(e.target.value)}
                    className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                  >
                    {ORGANIZATIONS.map((item) => (
                      <option key={item.domain} value={item.domain}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Institutional email" : "প্রাতিষ্ঠানিক ইমেইল"}
                  </span>
                  <div className="flex h-10 overflow-hidden rounded-lg border border-line-strong bg-canvas">
                    <input
                      type="text"
                      value={emailPrefix}
                      onChange={(e) => setEmailPrefix(e.target.value)}
                      className="w-full bg-transparent px-3 text-sm text-ink outline-none"
                      placeholder="username"
                    />
                    <span className="flex items-center border-l border-line bg-tint px-3 text-xs font-semibold text-ink-secondary">
                      @{orgDomain}
                    </span>
                  </div>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Sample OTP code" : "নমুনা ওটিপি কোড"}
                  </span>
                  <div className="relative">
                    <MailCheck className="absolute left-3 top-2.5 h-4 w-4 text-emerald-brand" />
                    <input
                      type="text"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="h-10 w-full rounded-lg border border-line-strong bg-canvas pl-9 pr-3 text-sm font-semibold tabular-nums text-ink"
                    />
                  </div>
                </label>
              </div>

              <div className="flex justify-end border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark cursor-pointer"
                >
                  {locale === "en" ? "Continue to ID check" : "আইডি যাচাইয়ে যাও"}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Student / Employee ID number" : "শিক্ষার্থী বা কর্মী আইডি নম্বর"}
                  </span>
                  <input
                    type="text"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Primary commute corridor" : "মূল যাতায়াতের রুট"}
                  </span>
                  <select
                    value={selectedCorridor}
                    onChange={(e) => setSelectedCorridor(e.target.value)}
                    className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                  >
                    {CORRIDORS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {t(item.shortName, locale)}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {role === "host" && (
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                    {locale === "en" ? "Vehicle model & color" : "গাড়ির মডেল ও রঙ"}
                  </span>
                  <input
                    type="text"
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                  />
                </label>
              )}

              <div>
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en"
                    ? "Institutional ID card scan (preview upload)"
                    : "প্রাতিষ্ঠানিক আইডি কার্ডের ছবি (নমুনা আপলোড)"}
                </span>
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-line-strong bg-canvas px-6 py-8 text-center transition-colors hover:border-emerald-brand">
                  <UploadCloud className="h-7 w-7 text-teal-brand" />
                  <span className="mt-2 text-sm font-semibold text-ink">
                    {fileName}
                  </span>
                  <span className="mt-1 text-xs text-ink-muted">
                    {locale === "en"
                      ? "Click to pick a file (stored locally for this UI preview)"
                      : "ফাইল নির্বাচন করতে ক্লিক করো (ইউআই প্রিভিউর জন্য)"}
                  </span>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    className="sr-only"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setFileName(f.name);
                    }}
                  />
                </label>
              </div>

              <div className="flex items-center justify-between border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink hover:bg-tint cursor-pointer"
                >
                  {locale === "en" ? "Back" : "পিছনে"}
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>
                    {locale === "en" ? "Submit for moderator check" : "মডারেটর যাচাইয়ে পাঠাও"}
                  </span>
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-start gap-3 rounded-xl bg-emerald-soft p-4 text-emerald-dark">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <h2 className="text-sm font-bold">
                    {locale === "en"
                      ? "Verification packet ready for review"
                      : "যাচাইকরণের আবেদন সফলভাবে প্রস্তুত হয়েছে"}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed">
                    {locale === "en"
                      ? "In the full backend phase, your community moderator approves this card before unlocking live seat bookings."
                      : "সম্পূর্ণ ব্যাকএন্ড যুক্ত হলে মডারেটর এই আইডি অনুমোদন করার পর লাইভ আসন বুকিং চালু হবে।"}
                  </p>
                </div>
              </div>

              {/* Generated Verified Pass Preview */}
              <div className="rounded-2xl border border-ink/10 bg-ink p-6 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <IdCard className="h-5 w-5 text-teal-300" />
                    <span className="text-sm font-semibold">
                      {locale === "en" ? "CommuteSync Community Pass" : "CommuteSync কমিউনিটি পাস"}
                    </span>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                    {role === "host"
                      ? locale === "en"
                        ? "Ride Host"
                        : "রাইড হোস্ট"
                      : locale === "en"
                      ? "Rider"
                      : "যাত্রী"}
                  </span>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <span className="block text-[11px] text-slate-400">
                      {locale === "en" ? "Verified member" : "সদস্যের নাম"}
                    </span>
                    <span className="text-lg font-bold">{fullName}</span>
                    <span className="mt-1 block text-xs text-slate-300">{fullEmail}</span>
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400">
                      {locale === "en" ? "Directory & ID" : "প্রতিষ্ঠান ও আইডি"}
                    </span>
                    <span className="text-sm font-semibold">{org.name}</span>
                    <span className="mt-1 block text-xs text-teal-300 tabular-nums">
                      {idNumber} · {t(corridor.shortName, locale)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                >
                  {locale === "en" ? "Edit details" : "তথ্য পরিবর্তন করো"}
                </button>
                <div className="flex gap-3">
                  <Link
                    href="/dashboard/moderator"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:bg-tint"
                  >
                    {locale === "en" ? "Moderator queue" : "মডারেটর প্যানেল"}
                  </Link>
                  <Link
                    href={role === "host" ? "/dashboard/host" : "/dashboard/rider"}
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-brand px-5 text-sm font-semibold text-white hover:bg-emerald-dark"
                  >
                    {locale === "en" ? "Open my dashboard" : "ড্যাশবোর্ডে যাও"}
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
