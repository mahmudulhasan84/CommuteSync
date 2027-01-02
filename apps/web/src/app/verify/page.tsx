"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  CarFront,
  UserRound,
  UploadCloud,
  CheckCircle2,
  MailCheck,
  IdCard,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ORGANIZATIONS, CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { t } from "@/lib/i18n";
import { localizeApiError } from "@/lib/localize-api-error";

export default function VerifyPage() {
  const { locale } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [role, setRole] = useState<"rider" | "host">("rider");
  const [fullName, setFullName] = useState("");
  const [orgDomain, setOrgDomain] = useState(ORGANIZATIONS[0].domain);
  const [emailPrefix, setEmailPrefix] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [selectedCorridor, setSelectedCorridor] = useState(CORRIDORS[1].id);
  const [vehicleModel, setVehicleModel] = useState("Toyota Axio 2019 · Silver");
  const [fileName, setFileName] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedReviewId, setSubmittedReviewId] = useState<string | null>(null);
  const [gender, setGender] = useState<"FEMALE" | "MALE" | "OTHER">("MALE");
  const [showOrgReq, setShowOrgReq] = useState(false);
  const [orgReqName, setOrgReqName] = useState("");
  const [orgReqDomain, setOrgReqDomain] = useState("");
  const [orgReqMsg, setOrgReqMsg] = useState<string | null>(null);

  // Auto-fill signed-in user info so they never type the same data twice (#11)
  useEffect(() => {
    fetch("/api/auth/me", { cache: "no-store" })
      .then(async (r) => (r.ok ? r.json() : null))
      .then((data) => {
        const u = data?.user as
          | { name?: string; email?: string; gender?: string }
          | undefined;
        if (!u) return;
        if (u.name) setFullName((prev) => prev || u.name!);
        if (u.email && u.email.includes("@")) {
          const [prefix, domain] = u.email.split("@");
          setEmailPrefix((prev) => prev || prefix);
          if (ORGANIZATIONS.some((o) => o.domain === domain)) {
            setOrgDomain(domain);
          }
        }
        if (u.gender === "FEMALE" || u.gender === "MALE" || u.gender === "OTHER") {
          setGender(u.gender);
        }
      })
      .catch(() => {});
  }, []);

  const handleRequestInstitution = async () => {
    setOrgReqMsg(null);
    const res = await fetch("/api/institutions/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: orgReqName.trim(),
        domain: orgReqDomain.trim(),
        type: "CAMPUS",
        requestedBy: `${emailPrefix || "user"}@${orgDomain}`.toLowerCase(),
      }),
    });
    if (!res.ok) {
      setOrgReqMsg(
        locale === "en"
          ? "Please enter institution name, domain, and email."
          : "প্রতিষ্ঠানের নাম, ডোমেইন ও ইমেইল সঠিকভাবে দাও।"
      );
      return;
    }
    setOrgReqMsg(
      locale === "en"
        ? "Request submitted! A moderator will review and add your institution."
        : "অনুরোধ জমা হয়েছে! মডারেটর যাচাই করে তোমার প্রতিষ্ঠান যুক্ত করবেন।"
    );
    setOrgReqName("");
    setOrgReqDomain("");
  };

  const MAX_BYTES = 1 * 1024 * 1024; // 1 MB

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    setSubmitError(null);
    const f = e.target.files?.[0];
    if (!f) {
      setSelectedFile(null);
      setFileName("");
      return;
    }
    const validType =
      f.type === "image/jpeg" ||
      f.type === "image/png" ||
      /\.(jpe?g|png)$/i.test(f.name);
    if (!validType) {
      setSelectedFile(null);
      setFileName("");
      setFileError(
        locale === "en"
          ? "Only JPG or PNG images are accepted (no PDF or other formats)."
          : "শুধুমাত্র JPG বা PNG ছবি গ্রহণ করা হয় (PDF বা অন্য ফরম্যাট নয়)।"
      );
      return;
    }
    if (f.size > MAX_BYTES) {
      setSelectedFile(null);
      setFileName("");
      setFileError(
        locale === "en"
          ? "File is too large. Maximum allowed size is 1 MB."
          : "ছবির আকার ১ MB-এর বেশি হতে পারবে না।"
      );
      return;
    }
    setSelectedFile(f);
    setFileName(f.name);
  };

  const handleSubmitReview = async () => {
    setSubmitError(null);
    if (!idNumber.trim() || idNumber.trim().length < 3) {
      setSubmitError(
        locale === "en"
          ? "Please enter a valid student or employee ID number."
          : "সঠিক শিক্ষার্থী বা কর্মী আইডি নম্বর দাও।"
      );
      return;
    }
    if (!selectedFile) {
      setSubmitError(
        locale === "en"
          ? "Please select a JPG or PNG photo of your institutional ID card (max 1 MB)."
          : "প্রাতিষ্ঠানিক আইডি কার্ডের JPG বা PNG ছবি (সর্বোচ্চ ১ MB) নির্বাচন করো।"
      );
      return;
    }
    if (!consentChecked) {
      setSubmitError(
        locale === "en"
          ? "You must check the consent box before uploading your ID photo."
          : "আইডি ছবি আপলোড করার আগে সম্মতি বক্সে টিক দেওয়া বাধ্যতামূলক।"
      );
      return;
    }

    setSubmitting(true);
    try {
      // Save gender preference cleanly for Women-Only verification (#4)
      await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ gender }),
      }).catch(() => {});

      const formData = new FormData();
      formData.append("consent", "true");
      formData.append("idNumber", idNumber.trim());
      formData.append("file", selectedFile);

      const res = await fetch("/api/id-review", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { code?: string; message?: string };
        review?: { id?: string };
      };
      if (!res.ok) {
        if (res.status === 401) {
          setSubmitError(
            locale === "en"
              ? "Please sign in first to submit your ID for review."
              : "আইডি যাচাইয়ে পাঠাতে আগে লগইন করো।"
          );
        } else {
          setSubmitError(
            localizeApiError(
              data.error,
              locale,
              "Could not submit your ID review. Please try again.",
              "আইডি যাচাইয়ের আবেদন পাঠানো যায়নি। আবার চেষ্টা করো।"
            )
          );
        }
        return;
      }
      setSubmittedReviewId(data.review?.id ?? "submitted");
      setStep(3);
    } catch {
      setSubmitError(
        locale === "en"
          ? "Network error. Please check your connection and try again."
          : "নেটওয়ার্ক সমস্যা হয়েছে। ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করো।"
      );
    } finally {
      setSubmitting(false);
    }
  };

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
                  <button
                    type="button"
                    onClick={() => setShowOrgReq((v) => !v)}
                    className="mt-1 text-[11px] font-semibold text-emerald-dark hover:underline cursor-pointer"
                  >
                    {locale === "en"
                      ? "Institution not listed? Request to add"
                      : "তালিকায় তোমার প্রতিষ্ঠান নেই? যোগ করার অনুরোধ করো"}
                  </button>
                </label>
              </div>

              {showOrgReq && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-soft/40 p-3 space-y-2">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <input
                      value={orgReqName}
                      onChange={(e) => setOrgReqName(e.target.value)}
                      placeholder={locale === "en" ? "Institution name" : "প্রতিষ্ঠানের নাম"}
                      className="h-9 rounded-lg border border-line-strong bg-white px-3 text-xs text-ink"
                    />
                    <input
                      value={orgReqDomain}
                      onChange={(e) => setOrgReqDomain(e.target.value)}
                      placeholder={locale === "en" ? "Email domain (e.g. kuet.ac.bd)" : "ইমেইল ডোমেইন (যেমন kuet.ac.bd)"}
                      className="h-9 rounded-lg border border-line-strong bg-white px-3 text-xs text-ink"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    {orgReqMsg ? (
                      <span className="text-[11px] font-medium text-emerald-dark">{orgReqMsg}</span>
                    ) : (
                      <span />
                    )}
                    <button
                      type="button"
                      onClick={() => void handleRequestInstitution()}
                      className="rounded-lg bg-emerald-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-dark cursor-pointer"
                    >
                      {locale === "en" ? "Submit Request" : "অনুরোধ পাঠাও"}
                    </button>
                  </div>
                </div>
              )}

              <label className="block max-w-xs">
                <span className="mb-1.5 block text-xs font-semibold text-ink-secondary">
                  {locale === "en"
                    ? "Gender (for Women-Only safety verification)"
                    : "লিঙ্গ (শুধু নারী রাইড নিরাপত্তার জন্য)"}
                </span>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as "FEMALE" | "MALE" | "OTHER")}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-sm text-ink"
                >
                  <option value="MALE">{locale === "en" ? "Male" : "পুরুষ"}</option>
                  <option value="FEMALE">{locale === "en" ? "Female" : "নারী"}</option>
                  <option value="OTHER">{locale === "en" ? "Other" : "অন্যান্য"}</option>
                </select>
              </label>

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

                <div className="flex flex-col justify-end">
                  <div className="rounded-lg border border-line bg-tint px-3 py-2 text-[11px] leading-snug text-ink-secondary">
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-dark">
                      <MailCheck className="h-3.5 w-3.5" />
                      {locale === "en" ? "Need email OTP?" : "ইমেইল OTP দরকার?"}
                    </span>
                    <span className="mt-0.5 block">
                      {locale === "en" ? (
                        <>
                          Complete OTP on{" "}
                          <Link href="/register" className="font-semibold text-emerald-brand underline">
                            Register
                          </Link>
                          .
                        </>
                      ) : (
                        <>
                          <Link href="/register" className="font-semibold text-emerald-brand underline">
                            রেজিস্টার
                          </Link>{" "}
                          পেজে OTP যাচাই করো।
                        </>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end border-t border-line pt-5">
                <button
                  type="button"
                  disabled={!fullName.trim() || !emailPrefix.trim()}
                  onClick={() => setStep(2)}
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-emerald-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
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
                    ? "Institutional ID card photo (JPG or PNG, max 1 MB)"
                    : "প্রাতিষ্ঠানিক আইডি কার্ডের ছবি (JPG বা PNG, সর্বোচ্চ ১ MB)"}
                </span>
                <label className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-canvas px-6 py-8 text-center transition-colors ${fileError ? "border-red-400" : "border-line-strong hover:border-emerald-brand"}`}>
                  <UploadCloud className="h-7 w-7 text-teal-brand" />
                  <span className="mt-2 text-sm font-semibold text-ink">
                    {fileName ||
                      (locale === "en"
                        ? "Choose institutional ID photo"
                        : "প্রাতিষ্ঠানিক আইডি ছবি নির্বাচন করো")}
                  </span>
                  <span className="mt-1 text-xs text-ink-muted">
                    {locale === "en"
                      ? "Only real JPG/PNG files up to 1 MB are accepted."
                      : "শুধুমাত্র আসল JPG/PNG ফাইল (সর্বোচ্চ ১ MB) গ্রহণ করা হয়।"}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,.jpg,.jpeg,.png"
                    className="sr-only"
                    onChange={handleFileChange}
                  />
                </label>
                {fileError && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{fileError}</span>
                  </p>
                )}
              </div>

              {/* Mandatory privacy & consent notice (zero NID) */}
              <div className="rounded-xl border border-line bg-tint/70 p-4">
                <p className="text-xs font-bold text-ink">
                  {locale === "en"
                    ? "Privacy & ID handling notice (No NID required)"
                    : "গোপনীয়তা ও আইডি সুরক্ষা নীতি (কোনো NID নেওয়া হয় না)"}
                </p>
                <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-secondary">
                  <li>
                    •{" "}
                    {locale === "en"
                      ? "Why we take it: strictly to confirm you belong to your university or workplace directory."
                      : "কেন নেওয়া হচ্ছে: শুধুমাত্র তুমি তোমার বিশ্ববিদ্যালয় বা অফিসের সদস্য তা নিশ্চিত করতে।"}
                  </li>
                  <li>
                    •{" "}
                    {locale === "en"
                      ? "Who sees it: only authorized community moderators of your own institution."
                      : "কে দেখবে: শুধুমাত্র তোমার প্রতিষ্ঠানের অনুমোদিত কমিউনিটি মডারেটর।"}
                  </li>
                  <li>
                    •{" "}
                    {locale === "en"
                      ? "When it is deleted: the image is permanently wiped immediately after approval or rejection."
                      : "কখন মুছে ফেলা হবে: অনুমোদন বা বাতিলের সিদ্ধান্তের সাথে সাথেই ছবি স্থায়ীভাবে মুছে ফেলা হবে।"}
                  </li>
                  <li>
                    •{" "}
                    {locale === "en"
                      ? "Do NOT upload your National ID (NID), passport, or driving license."
                      : "জাতীয় পরিচয়পত্র (NID), পাসপোর্ট বা ড্রাইভিং লাইসেন্স কখনোই আপলোড করবে না।"}
                  </li>
                </ul>
                <label className="mt-3 flex cursor-pointer items-start gap-2.5">
                  <input
                    type="checkbox"
                    checked={consentChecked}
                    onChange={(e) => {
                      setConsentChecked(e.target.checked);
                      setSubmitError(null);
                    }}
                    className="mt-0.5 h-4 w-4 rounded border-line-strong text-emerald-brand focus:ring-emerald-brand"
                  />
                  <span className="text-xs font-medium text-ink">
                    {locale === "en"
                      ? "I understand and consent to uploading my institutional ID photo for one-time moderator verification."
                      : "আমি উপরের শর্তগুলো বুঝেছি এবং এককালীন মডারেটর যাচাইয়ের জন্য আমার প্রাতিষ্ঠানিক আইডি ছবি আপলোডে সম্মতি দিচ্ছি।"}
                  </span>
                </label>
              </div>

              {submitError && (
                <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={submitting}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong px-5 text-sm font-semibold text-ink hover:bg-tint disabled:opacity-50 cursor-pointer"
                >
                  {locale === "en" ? "Back" : "পিছনে"}
                </button>
                <button
                  type="button"
                  onClick={handleSubmitReview}
                  disabled={submitting || !consentChecked || !selectedFile}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-emerald-dark disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                  <span>
                    {submitting
                      ? locale === "en"
                        ? "Submitting..."
                        : "পাঠানো হচ্ছে..."
                      : locale === "en"
                      ? "Submit for moderator check"
                      : "মডারেটর যাচাইয়ে পাঠাও"}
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
                      ? "Verification submitted for moderator review"
                      : "যাচাইকরণের আবেদন সফলভাবে পাঠানো হয়েছে"}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed">
                    {locale === "en"
                      ? `Reference #${submittedReviewId ?? "pending"}. Your community moderator will review and delete the uploaded image immediately after approval or rejection.`
                      : `রেফারেন্স #${submittedReviewId ?? "pending"}। তোমার প্রতিষ্ঠানের মডারেটর যাচাই করার পরপরই আপলোড করা ছবি স্থায়ীভাবে মুছে ফেলা হবে।`}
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
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/pending-verification"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-line-strong px-4 text-sm font-semibold text-ink hover:bg-tint"
                  >
                    {locale === "en" ? "Verification status" : "যাচাইয়ের অবস্থা দেখো"}
                  </Link>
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
