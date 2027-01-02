"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  ShieldCheck,
  AlertTriangle,
  MapPin,
  Activity,
  CheckCircle2,
  XCircle,
  GitMerge,
  Calculator,
  CarFront,
  AlertCircle,
  Eye,
  Loader2,
  X,
} from "lucide-react";
import {
  DashboardShell,
  type DashboardNavSection,
} from "@/components/DashboardShell";
import { CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { formatNumber, t } from "@/lib/i18n";
import { ModeratorSafetyPanel } from "@/features/mahmud/components/ModeratorSafetyPanel";
import { ModeratorDocsPanel } from "@/features/mahmud/components/ModeratorDocsPanel";
import { ModeratorWorkerMonitor } from "@/features/alamin/ModeratorWorkerMonitor";
import { ModeratorStopManager } from "@/features/alamin/ModeratorStopManager";

interface IdReviewItem {
  id: string;
  idNumber: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  reason: string | null;
  createdAt: string;
  reviewedAt: string | null;
  user: {
    id: string;
    name: string;
    email: string;
    status: string;
  };
}

export default function ModeratorDashboardPage() {
  const { locale } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");
  const [queue, setQueue] = useState<IdReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [decidingId, setDecidingId] = useState<string | null>(null);
  const [genderCheckedMap, setGenderCheckedMap] = useState<Record<string, boolean>>({});
  const [rejectReasons, setRejectReasons] = useState<Record<string, string>>(
    {}
  );
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [docsPending, setDocsPending] = useState(0);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/mod/id-reviews", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) {
        setUnauth(true);
        setQueue([]);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        reviews?: IdReviewItem[];
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en"
              ? "Could not load ID review queue."
              : "আইডি তালিকা লোড করা যায়নি।")
        );
        return;
      }
      setUnauth(false);
      setQueue(data.reviews ?? []);
    } catch {
      setError(
        locale === "en"
          ? "Network error while loading ID reviews."
          : "নেটওয়ার্ক সমস্যা হয়েছে।"
      );
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const pendingCount = queue.filter((q) => q.status === "PENDING").length;
  const approvedCount = queue.filter((q) => q.status === "APPROVED").length;
  const maxHosts = Math.max(...CORRIDORS.map((c) => c.activeHosts), 1);

  const decide = async (id: string, decision: "APPROVED" | "REJECTED") => {
    setError(null);
    setNotice(null);
    const reason = rejectReasons[id]?.trim() ?? "";
    if (decision === "REJECTED" && reason.length < 3) {
      setError(
        locale === "en"
          ? "Please enter a short reason before rejecting an ID."
          : "বাতিল করার আগে সংক্ষিপ্ত কারণ লেখা বাধ্যতামূলক।"
      );
      return;
    }

    setDecidingId(id);
    try {
      const res = await fetch(
        `/api/mod/id-reviews/${encodeURIComponent(id)}/decision`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            decision,
            reason: decision === "REJECTED" ? reason : undefined,
            genderVerified: decision === "APPROVED" ? Boolean(genderCheckedMap[id]) : undefined,
          }),
        }
      );
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en"
              ? "Decision could not be saved."
              : "সিদ্ধান্ত সংরক্ষণ করা যায়নি।")
        );
        return;
      }
      setNotice(
        decision === "APPROVED"
          ? locale === "en"
            ? "ID approved and uploaded image permanently wiped."
            : "আইডি অনুমোদিত হয়েছে এবং আপলোড করা ছবি স্থায়ীভাবে মুছে ফেলা হয়েছে।"
          : locale === "en"
          ? "ID rejected and uploaded image permanently wiped."
          : "আইডি বাতিল করা হয়েছে এবং আপলোড করা ছবি স্থায়ীভাবে মুছে ফেলা হয়েছে।"
      );
      if (previewId === id) setPreviewId(null);
      await loadQueue();
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setDecidingId(null);
    }
  };

  const sections: DashboardNavSection[] = [
    {
      id: "overview",
      label: locale === "en" ? "Overview" : "ওভারভিউ",
      icon: LayoutDashboard,
    },
    {
      id: "id-reviews",
      label: locale === "en" ? "ID Verification" : "আইডি যাচাই",
      icon: ShieldCheck,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    {
      id: "docs-orgs",
      label: locale === "en" ? "Vehicles & Orgs" : "গাড়ি ও প্রতিষ্ঠান",
      icon: CarFront,
      badge: docsPending > 0 ? docsPending : undefined,
    },
    {
      id: "safety",
      label: locale === "en" ? "Safety & SOS Alerts" : "নিরাপত্তা ও SOS",
      icon: AlertTriangle,
    },
    {
      id: "stops",
      label: locale === "en" ? "Manage Stops" : "স্টপেজ ব্যবস্থাপনা",
      icon: MapPin,
    },
    {
      id: "workers",
      label: locale === "en" ? "Worker Health" : "সার্ভিস হেলথ",
      icon: Activity,
    },
  ];

  const idQueueSection = (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-ink">
          {locale === "en"
            ? "ID Verification Queue"
            : "প্রাতিষ্ঠানিক আইডি যাচাইকরণ তালিকা"}
        </h2>
        <span className="rounded-full bg-tint px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
          {locale === "en"
            ? "Uploaded ID images are auto-deleted after decision"
            : "সিদ্ধান্তের সাথে সাথে আপলোড করা ছবি স্বয়ংক্রিয়ভাবে মুছে যায়"}
        </span>
      </div>

      {notice && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-brand/30 bg-emerald-soft px-3.5 py-2 text-xs font-medium text-emerald-dark">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-4">
        {loading ? (
          <div className="flex items-center gap-2 py-6 text-xs text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>
              {locale === "en"
                ? "Loading ID reviews..."
                : "আইডি তালিকা লোড হচ্ছে..."}
            </span>
          </div>
        ) : unauth ? (
          <div className="rounded-xl border border-line bg-canvas p-4 text-xs text-ink-secondary">
            <p>
              {locale === "en"
                ? "Sign in with a verified Moderator account to review institutional IDs."
                : "প্রাতিষ্ঠানিক আইডি যাচাই করতে মডারেটর অ্যাকাউন্টে লগইন করো।"}
            </p>
            <Link
              href="/login"
              className="mt-3 inline-flex h-8 items-center rounded-lg bg-emerald-brand px-3.5 text-xs font-semibold text-white hover:bg-emerald-dark"
            >
              {locale === "en" ? "Sign in" : "লগইন করো"}
            </Link>
          </div>
        ) : queue.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
            {locale === "en"
              ? "No ID review submissions in your institution queue."
              : "তোমার প্রতিষ্ঠানের কিউতে কোনো আইডি আবেদন নেই।"}
          </p>
        ) : (
          <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
            {queue.map((item) => (
              <div key={item.id} className="bg-canvas p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-ink">
                        {item.user.name}
                      </span>
                      <span className="text-xs text-ink-muted">
                        {new Date(item.createdAt).toLocaleString(
                          locale === "en" ? "en-BD" : "bn-BD",
                          { dateStyle: "short", timeStyle: "short" }
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {item.user.email} · {item.idNumber}
                    </p>
                    {item.reason && (
                      <p className="mt-1 text-xs text-ink-muted">
                        {locale === "en" ? "Reason:" : "কারণ:"} {item.reason}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {item.status === "PENDING" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setPreviewId(item.id)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-2.5 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>
                            {locale === "en" ? "View ID" : "ছবি দেখো"}
                          </span>
                        </button>
                        <label className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-canvas px-2 text-[11px] font-medium text-ink-secondary cursor-pointer">
                          <input
                            type="checkbox"
                            checked={Boolean(genderCheckedMap[item.id])}
                            onChange={(e) =>
                              setGenderCheckedMap((prev) => ({
                                ...prev,
                                [item.id]: e.target.checked,
                              }))
                            }
                            className="h-3.5 w-3.5 accent-emerald-brand"
                          />
                          <span>{locale === "en" ? "Female verified" : "নারী যাচাইকৃত"}</span>
                        </label>
                        <button
                          type="button"
                          disabled={decidingId === item.id}
                          onClick={() => decide(item.id, "APPROVED")}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{locale === "en" ? "Approve" : "অনুমোদন"}</span>
                        </button>
                        <button
                          type="button"
                          disabled={decidingId === item.id}
                          onClick={() => decide(item.id, "REJECTED")}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink-secondary hover:text-ink disabled:opacity-50 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>{locale === "en" ? "Reject" : "বাতিল"}</span>
                        </button>
                      </>
                    ) : (
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          item.status === "APPROVED"
                            ? "bg-emerald-soft text-emerald-dark"
                            : "bg-amber-soft text-amber-brand"
                        }`}
                      >
                        {item.status === "APPROVED"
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

                {item.status === "PENDING" && (
                  <div className="mt-2.5">
                    <input
                      type="text"
                      value={rejectReasons[item.id] ?? ""}
                      onChange={(e) =>
                        setRejectReasons((prev) => ({
                          ...prev,
                          [item.id]: e.target.value,
                        }))
                      }
                      placeholder={
                        locale === "en"
                          ? "Reason (required only when rejecting)..."
                          : "কারণ (বাতিল করার ক্ষেত্রে বাধ্যতামূলক)..."
                      }
                      className="h-8 w-full max-w-md rounded-lg border border-line-strong bg-surface px-2.5 text-xs text-ink"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );

  return (
    <DashboardShell
      title={locale === "en" ? "Moderator Operations" : "মডারেটর প্যানেল"}
      badge={
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-2.5 py-0.5 text-xs font-semibold text-emerald-dark">
          <span className="h-2 w-2 rounded-full bg-emerald-brand" />
          {locale === "en"
            ? "All systems operational"
            : "সকল সার্ভিস সচল"}
        </span>
      }
      sections={sections}
      activeSection={activeTab}
      onSectionChange={setActiveTab}
      showSos={false}
    >
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Top KPI row */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? "Pending ID Reviews" : "অপেক্ষমাণ আইডি"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-amber-brand tabular-nums">
                {formatNumber(pendingCount, locale)}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? "Approved Members" : "অনুমোদিত সদস্য"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-emerald-brand tabular-nums">
                {formatNumber(approvedCount, locale)}
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-5">
              <span className="text-xs font-medium text-ink-muted">
                {locale === "en" ? "Active Corridors" : "সক্রিয় ঢাকা রুট"}
              </span>
              <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
                {formatNumber(CORRIDORS.length, locale)}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-brand/20 bg-emerald-soft p-5">
              <span className="text-xs font-medium text-emerald-dark">
                {locale === "en" ? "Background Workers" : "ব্যাকগ্রাউন্ড সার্ভিস"}
              </span>
              <p className="mt-1.5 flex items-center gap-2 text-lg font-bold text-emerald-dark">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-brand" />
                {locale === "en" ? "2 / 2 Healthy" : "২ / ২ সচল"}
              </p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">{idQueueSection}</div>

            <div className="space-y-4 lg:col-span-4">
              <section className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-sm font-bold text-ink">
                  {locale === "en"
                    ? "Worker Health Monitor"
                    : "ওয়ার্কার হেলথ মনিটর"}
                </h3>
                <div className="mt-3 space-y-2.5">
                  <div className="flex items-center justify-between rounded-xl border border-line bg-canvas p-3">
                    <div className="flex items-center gap-2">
                      <GitMerge className="h-4 w-4 text-teal-brand" />
                      <div>
                        <span className="block text-xs font-bold text-ink">
                          {locale === "en"
                            ? "Route Matching Worker"
                            : "রুট ম্যাচিং সার্ভিস"}
                        </span>
                        <span className="text-[11px] text-ink-muted tabular-nums">
                          {locale === "en" ? "See Worker Monitor tab" : "ওয়ার্কার মনিটর ট্যাবে দেখো"}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-soft px-2 py-0.5 text-[10px] font-bold text-emerald-dark">
                      {locale === "en" ? "Healthy" : "সচল"}
                    </span>
                  </div>

                  <div className="flex items-center justify-between rounded-xl border border-line bg-canvas p-3">
                    <div className="flex items-center gap-2">
                      <Calculator className="h-4 w-4 text-emerald-brand" />
                      <div>
                        <span className="block text-xs font-bold text-ink">
                          {locale === "en"
                            ? "Monthly Ledger Worker"
                            : "মাসিক খরচ সার্ভিস"}
                        </span>
                        <span className="text-[11px] text-ink-muted tabular-nums">
                          {locale === "en" ? "Live DB queue status" : "লাইভ ডাটাবেস কিউ স্ট্যাটাস"}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-soft px-2 py-0.5 text-[10px] font-bold text-emerald-dark">
                      {locale === "en" ? "Healthy" : "সচল"}
                    </span>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="text-sm font-bold text-ink">
                  {locale === "en" ? "Corridor Load" : "করিডোর ভিত্তিক হোস্ট"}
                </h3>
                <ul className="mt-3 space-y-3 text-xs">
                  {CORRIDORS.map((c) => {
                    const pct = Math.round((c.activeHosts / maxHosts) * 100);
                    return (
                      <li key={c.id}>
                        <div className="mb-1 flex items-center justify-between">
                          <span className="font-medium text-ink">
                            {t(c.shortName, locale)}
                          </span>
                          <span className="font-semibold text-ink-secondary tabular-nums">
                            {formatNumber(c.activeHosts, locale)}{" "}
                            {locale === "en" ? "hosts" : "জন"}
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-tint">
                          <div
                            className="h-full rounded-full bg-teal-brand"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>
          </div>
        </div>
      )}

      {activeTab === "id-reviews" && idQueueSection}

      {activeTab === "docs-orgs" && (
        <ModeratorDocsPanel onPendingChange={setDocsPending} />
      )}

      {activeTab === "safety" && <ModeratorSafetyPanel />}

      {activeTab === "stops" && <ModeratorStopManager />}

      {activeTab === "workers" && <ModeratorWorkerMonitor />}

      {/* Private ID Image Preview Modal */}
      {previewId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-line bg-surface p-4 shadow-xl">
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-sm font-bold text-ink">
                {locale === "en"
                  ? "Private Institutional ID Preview"
                  : "ব্যক্তিগত প্রাতিষ্ঠানিক আইডি ছবি"}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewId(null)}
                className="text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-canvas">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/mod/id-reviews/${encodeURIComponent(previewId)}/image`}
                alt="Institutional ID submission"
                className="max-h-[65vh] w-full object-contain"
              />
            </div>
            <p className="mt-2.5 text-[11px] text-ink-muted">
              {locale === "en"
                ? "This image is permanently deleted immediately after your Approve or Reject decision."
                : "অনুমোদন বা বাতিলের সিদ্ধান্তের সাথে সাথেই এই ছবি স্থায়ীভাবে মুছে ফেলা হবে।"}
            </p>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}
