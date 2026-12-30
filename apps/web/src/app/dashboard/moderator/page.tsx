"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  GitMerge,
  Calculator,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { INITIAL_VERIFICATION_QUEUE, type VerificationQueueItem, CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { formatNumber, t } from "@/lib/i18n";
import { MahmudModeratorSlot } from "@/features/mahmud";
import { AlaminModeratorSlot } from "@/features/alamin";

export default function ModeratorDashboardPage() {
  const { locale } = useLanguage();
  const [queue, setQueue] = useState<VerificationQueueItem[]>(INITIAL_VERIFICATION_QUEUE);

  const pendingCount = queue.filter((q) => q.status === "pending").length;
  const approvedCount = queue.filter((q) => q.status === "approved").length;

  const decide = (id: string, status: "approved" | "rejected") => {
    setQueue((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  return (
    <DashboardShell
      title={locale === "en" ? "Moderator console" : "মডারেটর প্যানেল"}
      subtitle={
        locale === "en"
          ? "Review institutional ID submissions, verify active corridors, and monitor background workers."
          : "প্রাতিষ্ঠানিক আইডি যাচাই করো, সক্রিয় রুট পর্যবেক্ষণ করো ও ব্যাকগ্রাউন্ড সার্ভিসের অবস্থা দেখো।"
      }
    >
      {/* Top KPI row */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Pending ID reviews" : "অপেক্ষমাণ আইডি"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-amber-brand tabular-nums">
            {formatNumber(pendingCount, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Approved in session" : "অনুমোদিত সদস্য"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-emerald-brand tabular-nums">
            {formatNumber(approvedCount, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Active Dhaka corridors" : "সক্রিয় ঢাকা রুট"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatNumber(CORRIDORS.length, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-emerald-soft p-5">
          <span className="text-xs font-medium text-emerald-dark">
            {locale === "en" ? "Background workers" : "ব্যাকগ্রাউন্ড সার্ভিস"}
          </span>
          <p className="mt-1.5 text-xl font-bold text-emerald-dark">
            {locale === "en" ? "2 / 2 Healthy" : "২ / ২ সচল"}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Verification Queue */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-8">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-brand" />
              <h2 className="text-base font-bold text-ink">
                {locale === "en"
                  ? "Institutional ID verification queue"
                  : "প্রাতিষ্ঠানিক আইডি যাচাইকরণ তালিকা"}
              </h2>
            </div>
          </div>

          <div className="mt-4 divide-y divide-line overflow-hidden rounded-xl border border-line">
            {queue.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 bg-canvas p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-ink">
                      {t(item.name, locale)}
                    </span>
                    <span className="rounded-full bg-tint px-2 py-0.5 text-[11px] font-semibold text-ink-secondary">
                      {item.role === "host"
                        ? locale === "en"
                          ? "Ride Host"
                          : "হোস্ট"
                        : locale === "en"
                        ? "Rider"
                        : "যাত্রী"}
                    </span>
                    <span className="text-xs text-ink-muted">{t(item.submittedAt, locale)}</span>
                  </div>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {item.org} · {item.email} · {item.idNumber}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    {t(item.corridor, locale)}
                    {item.flag && (
                      <span className="ml-2 inline-flex items-center gap-1 text-teal-brand font-medium">
                        <AlertCircle className="h-3 w-3" />
                        {t(item.flag, locale)}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {item.status === "pending" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => decide(item.id, "approved")}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white hover:bg-emerald-dark cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{locale === "en" ? "Approve" : "অনুমোদন"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => decide(item.id, "rejected")}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink-secondary hover:text-ink cursor-pointer"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>{locale === "en" ? "Reject" : "বাতিল"}</span>
                      </button>
                    </>
                  ) : (
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        item.status === "approved"
                          ? "bg-emerald-soft text-emerald-dark"
                          : "bg-amber-soft text-amber-brand"
                      }`}
                    >
                      {item.status === "approved"
                        ? locale === "en"
                          ? "Approved"
                          : "অনুমোদিত"
                        : locale === "en"
                        ? "Rejected"
                        : "বাতিল"}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Background Services Health */}
        <section className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GitMerge className="h-4 w-4 text-teal-brand" />
                <h3 className="text-sm font-bold text-ink">
                  {locale === "en" ? "Route Matching Worker" : "রুট ম্যাচিং সার্ভিস"}
                </h3>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-brand" aria-label="Healthy" />
            </div>
            <dl className="mt-3 space-y-1.5 text-xs text-ink-secondary tabular-nums">
              <div className="flex justify-between">
                <dt>{locale === "en" ? "Avg overlap latency" : "গড় প্রসেসিং সময়"}</dt>
                <dd className="font-semibold text-ink">42 ms</dd>
              </div>
              <div className="flex justify-between">
                <dt>{locale === "en" ? "Daily corridor scans" : "দৈনিক রুট স্ক্যান"}</dt>
                <dd className="font-semibold text-ink">1,284</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-emerald-brand" />
                <h3 className="text-sm font-bold text-ink">
                  {locale === "en" ? "Monthly Ledger Worker" : "মাসিক খরচ সার্ভিস"}
                </h3>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-brand" aria-label="Healthy" />
            </div>
            <dl className="mt-3 space-y-1.5 text-xs text-ink-secondary tabular-nums">
              <div className="flex justify-between">
                <dt>{locale === "en" ? "Last cycle run" : "সর্বশেষ হিসাব রান"}</dt>
                <dd className="font-semibold text-ink">
                  {locale === "en" ? "Today, 06:00" : "আজ, ০৬:০০"}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt>{locale === "en" ? "Pools reconciled" : "মিলানো রুট পুল"}</dt>
                <dd className="font-semibold text-ink">49 / 49</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h3 className="text-sm font-bold text-ink">
              {locale === "en" ? "Corridor host count" : "করিডোর ভিত্তিক হোস্ট"}
            </h3>
            <ul className="mt-3 space-y-2 text-xs">
              {CORRIDORS.map((c) => (
                <li key={c.id} className="flex items-center justify-between text-ink-secondary">
                  <span>{t(c.shortName, locale)}</span>
                  <span className="font-semibold text-ink tabular-nums">
                    {formatNumber(c.activeHosts, locale)} {locale === "en" ? "hosts" : "জন"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <MahmudModeratorSlot />
      <AlaminModeratorSlot />
    </DashboardShell>
  );
}
