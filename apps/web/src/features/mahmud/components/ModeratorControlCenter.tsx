"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShieldCheck,
  CarFront,
  AlertTriangle,
  MapPin,
  Activity,
  LogOut,
  Globe,
  Menu,
  X,
  CheckCircle2,
  XCircle,
  Eye,
  Loader2,
  AlertCircle,
  Building2,
} from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { useLanguage } from "@/lib/language-context";
import { ModeratorSafetyPanel } from "@/features/mahmud/components/ModeratorSafetyPanel";
import { ModeratorDocsPanel } from "@/features/mahmud/components/ModeratorDocsPanel";
import { ModeratorStopManager } from "@/features/alamin/ModeratorStopManager";
import { ModeratorWorkerMonitor } from "@/features/alamin/ModeratorWorkerMonitor";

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

type ModTab =
  | "overview"
  | "id-reviews"
  | "docs-orgs"
  | "safety"
  | "stops"
  | "workers";

export function ModeratorControlCenter({
  moderatorName,
  moderatorEmail,
  institutionName,
}: {
  moderatorName: string;
  moderatorEmail: string;
  institutionName: string;
}) {
  const router = useRouter();
  const { locale, toggleLocale } = useLanguage();
  const [activeTab, setActiveTab] = useState<ModTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [queue, setQueue] = useState<IdReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [decidingId, setDecidingId] = useState<string | null>(null);
  const [genderCheckedMap, setGenderCheckedMap] = useState<Record<string, boolean>>({});
  const [rejectReasons, setRejectReasons] = useState<Record<string, string>>({});
  const [previewId, setPreviewId] = useState<string | null>(null);

  const [docsPending, setDocsPending] = useState(0);
  const [vehicleCount, setVehicleCount] = useState(0);
  const [orgReqCount, setOrgReqCount] = useState(0);
  const [openReportsCount, setOpenReportsCount] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);

  const loadSummaryAndQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [idRes, vRes, iRes, rRes] = await Promise.all([
        fetch("/api/mod/id-reviews", { cache: "no-store" }),
        fetch("/api/mod/vehicles", { cache: "no-store" }),
        fetch("/api/mod/institutions", { cache: "no-store" }),
        fetch("/api/mod/reports", { cache: "no-store" }),
      ]);

      if (idRes.ok) {
        const d = (await idRes.json()) as { reviews?: IdReviewItem[] };
        setQueue(d.reviews ?? []);
      }
      let pVehicles = 0;
      if (vRes.ok) {
        const d = (await vRes.json()) as { vehicles?: Array<{ docsVerified: boolean }> };
        const list = d.vehicles ?? [];
        setVehicleCount(list.length);
        pVehicles = list.filter((v) => !v.docsVerified).length;
      }
      let pOrgs = 0;
      if (iRes.ok) {
        const d = (await iRes.json()) as { requests?: Array<{ status: string }> };
        const list = d.requests ?? [];
        pOrgs = list.filter((r) => r.status === "PENDING").length;
        setOrgReqCount(pOrgs);
      }
      setDocsPending(pVehicles + pOrgs);

      if (rRes.ok) {
        const d = (await rRes.json()) as { reports?: Array<{ status: string }> };
        setOpenReportsCount((d.reports ?? []).filter((r) => r.status === "OPEN").length);
      }
    } catch {
      setError(locale === "bn" ? "তথ্য লোড করা যায়নি।" : "Could not load moderator data.");
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    void loadSummaryAndQueue();
  }, [loadSummaryAndQueue]);

  const pendingIds = queue.filter((q) => q.status === "PENDING").length;
  const approvedIds = queue.filter((q) => q.status === "APPROVED").length;

  const decideId = async (id: string, decision: "APPROVED" | "REJECTED") => {
    setError(null);
    setNotice(null);
    const reason = rejectReasons[id]?.trim() ?? "";
    if (decision === "REJECTED" && reason.length < 3) {
      setError(
        locale === "bn"
          ? "বাতিল করার আগে সংক্ষিপ্ত কারণ লেখা বাধ্যতামূলক।"
          : "Please enter a short reason before rejecting an ID."
      );
      return;
    }
    setDecidingId(id);
    try {
      const res = await fetch(`/api/mod/id-reviews/${encodeURIComponent(id)}/decision`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision,
          reason: decision === "REJECTED" ? reason : undefined,
          genderVerified: decision === "APPROVED" ? Boolean(genderCheckedMap[id]) : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data?.error?.message ?? "সিদ্ধান্ত সংরক্ষণ করা যায়নি।");
        return;
      }
      setNotice(
        decision === "APPROVED"
          ? locale === "bn"
            ? "আইডি অনুমোদিত হয়েছে এবং ছবি স্থায়ীভাবে মুছে ফেলা হয়েছে।"
            : "ID approved and uploaded image permanently deleted."
          : locale === "bn"
          ? "আইডি আবেদন বাতিল হয়েছে এবং ছবি মুছে ফেলা হয়েছে।"
          : "ID rejected and uploaded image permanently deleted."
      );
      await loadSummaryAndQueue();
    } finally {
      setDecidingId(null);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/mod/auth/logout", { method: "POST" });
      router.push("/moderator/login");
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  const navItems: Array<{
    id: ModTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    { id: "overview", label: locale === "bn" ? "ওভারভিউ" : "Overview", icon: LayoutDashboard },
    {
      id: "id-reviews",
      label: locale === "bn" ? "আইডি যাচাই" : "ID Verification",
      icon: ShieldCheck,
      badge: pendingIds > 0 ? pendingIds : undefined,
    },
    {
      id: "docs-orgs",
      label: locale === "bn" ? "গাড়ি ও প্রতিষ্ঠান" : "Vehicles & Orgs",
      icon: CarFront,
      badge: docsPending > 0 ? docsPending : undefined,
    },
    {
      id: "safety",
      label: locale === "bn" ? "নিরাপত্তা, ইউজার ও লগ" : "Safety, Users & Audit",
      icon: AlertTriangle,
      badge: openReportsCount > 0 ? openReportsCount : undefined,
    },
    { id: "stops", label: locale === "bn" ? "স্টপেজ ব্যবস্থাপনা" : "Manage Stops", icon: MapPin },
    { id: "workers", label: locale === "bn" ? "সার্ভিস হেলথ" : "Worker Monitor", icon: Activity },
  ];

  const sidebar = (
    <div className="flex h-full flex-col justify-between bg-slate-950 p-4 text-slate-200">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-8 w-8" />
            <div className="leading-tight">
              <div className="text-sm font-bold text-white">CommuteSync</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Moderator Panel
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-emerald-600/20 text-emerald-300 ring-1 ring-emerald-500/40"
                    : "text-slate-400 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-300 tabular-nums">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-slate-800 pt-4">
        <div className="rounded-xl bg-slate-900 px-3 py-2.5">
          <div className="truncate text-xs font-bold text-white">{moderatorName}</div>
          <div className="truncate text-[11px] text-slate-400">{moderatorEmail}</div>
          <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
            <Building2 className="h-3 w-3" />
            <span className="truncate">{institutionName}</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void handleLogout()}
          disabled={loggingOut}
          className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 text-xs font-semibold text-slate-200 hover:bg-slate-800 hover:text-white disabled:opacity-50 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{locale === "bn" ? "লগআউট" : "Sign out"}</span>
        </button>
      </div>
    </div>
  );

  const idQueueSection = (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-ink">
          {locale === "bn" ? "প্রাতিষ্ঠানিক আইডি যাচাইকরণ তালিকা" : "ID Verification Queue"}
        </h2>
        <span className="rounded-full bg-tint px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
          {locale === "bn"
            ? "সিদ্ধান্তের পর আপলোড করা ছবি স্বয়ংক্রিয়ভাবে মুছে যায়"
            : "Uploaded ID images are auto-deleted after decision"}
        </span>
      </div>

      {notice && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-brand/30 bg-emerald-soft px-3.5 py-2 text-xs font-medium text-emerald-dark">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-4">
        {loading ? (
          <div className="flex items-center gap-2 py-6 text-xs text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{locale === "bn" ? "লোড হচ্ছে..." : "Loading ID reviews..."}</span>
          </div>
        ) : queue.length === 0 ? (
          <p className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
            {locale === "bn"
              ? "কোনো আইডি আবেদন নেই।"
              : "No ID review submissions in your queue."}
          </p>
        ) : (
          <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
            {queue.map((item) => (
              <div key={item.id} className="bg-canvas p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-ink">{item.user.name}</span>
                      <span className="text-xs text-ink-muted">
                        {new Date(item.createdAt).toLocaleString(
                          locale === "bn" ? "bn-BD" : "en-BD",
                          { dateStyle: "short", timeStyle: "short" }
                        )}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-secondary">
                      {item.user.email} · {item.idNumber}
                    </p>
                    {item.reason && (
                      <p className="mt-1 text-xs text-ink-muted">
                        {locale === "bn" ? "কারণ:" : "Reason:"} {item.reason}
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
                          <span>{locale === "bn" ? "ছবি দেখো" : "View ID"}</span>
                        </button>
                        <label className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-2 text-[11px] font-medium text-ink-secondary cursor-pointer">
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
                          <span>{locale === "bn" ? "নারী যাচাইকৃত" : "Female verified"}</span>
                        </label>
                        <button
                          type="button"
                          disabled={decidingId === item.id}
                          onClick={() => void decideId(item.id, "APPROVED")}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{locale === "bn" ? "অনুমোদন" : "Approve"}</span>
                        </button>
                        <button
                          type="button"
                          disabled={decidingId === item.id}
                          onClick={() => void decideId(item.id, "REJECTED")}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink-secondary hover:text-ink disabled:opacity-50 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>{locale === "bn" ? "বাতিল" : "Reject"}</span>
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
                          ? locale === "bn"
                            ? "অনুমোদিত"
                            : "Approved"
                          : locale === "bn"
                          ? "বাতিল"
                          : "Rejected"}
                      </span>
                    )}
                  </div>
                </div>

                {item.status === "PENDING" && (
                  <input
                    value={rejectReasons[item.id] ?? ""}
                    onChange={(e) =>
                      setRejectReasons((prev) => ({
                        ...prev,
                        [item.id]: e.target.value,
                      }))
                    }
                    placeholder={
                      locale === "bn"
                        ? "বাতিল করতে চাইলে কারণ লেখো (বাধ্যতামূলক)"
                        : "Required reason when rejecting"
                    }
                    className="mt-2.5 h-8 w-full rounded-lg border border-line bg-surface px-3 text-xs text-ink"
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Fixed Standalone Sidebar */}
      <aside className="hidden w-[256px] shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebar}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-[264px] max-w-[82vw]">{sidebar}</aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="truncate text-lg font-bold text-slate-900">
              {navItems.find((i) => i.id === activeTab)?.label ?? "Moderator Panel"}
            </h1>
          </div>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Globe className="h-3.5 w-3.5 text-emerald-600" />
            <span>{locale === "bn" ? "বাং | EN" : "EN | বাং"}</span>
          </button>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          {activeTab === "overview" && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="text-xs font-medium text-slate-500">
                    {locale === "bn" ? "অপেক্ষমাণ আইডি" : "Pending IDs"}
                  </span>
                  <p className="mt-1.5 text-3xl font-bold text-amber-600 tabular-nums">
                    {pendingIds}
                  </p>
                  <span className="mt-1 block text-xs text-slate-400">
                    {approvedIds} {locale === "bn" ? "অনুমোদিত" : "approved"}
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="text-xs font-medium text-slate-500">
                    {locale === "bn" ? "নিবন্ধিত গাড়ি" : "Vehicles"}
                  </span>
                  <p className="mt-1.5 text-3xl font-bold text-slate-900 tabular-nums">
                    {vehicleCount}
                  </p>
                  <span className="mt-1 block text-xs text-slate-400">
                    {docsPending} {locale === "bn" ? "টি যাচাই বাকি" : "pending docs/orgs"}
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="text-xs font-medium text-slate-500">
                    {locale === "bn" ? "নতুন প্রতিষ্ঠান অনুরোধ" : "Org Requests"}
                  </span>
                  <p className="mt-1.5 text-3xl font-bold text-teal-700 tabular-nums">
                    {orgReqCount}
                  </p>
                  <span className="mt-1 block text-xs text-slate-400">
                    {locale === "bn" ? "অনুমোদনের অপেক্ষায়" : "waiting approval"}
                  </span>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <span className="text-xs font-medium text-slate-500">
                    {locale === "bn" ? "খোলা অভিযোগ" : "Open Reports"}
                  </span>
                  <p className="mt-1.5 text-3xl font-bold text-rose-600 tabular-nums">
                    {openReportsCount}
                  </p>
                  <span className="mt-1 block text-xs text-slate-400">
                    {locale === "bn" ? "ব্যবস্থা নেওয়া প্রয়োজন" : "needs review"}
                  </span>
                </div>
              </div>

              {idQueueSection}
            </>
          )}

          {activeTab === "id-reviews" && idQueueSection}

          {activeTab === "docs-orgs" && (
            <ModeratorDocsPanel onPendingChange={setDocsPending} />
          )}

          {activeTab === "safety" && <ModeratorSafetyPanel />}

          {activeTab === "stops" && <ModeratorStopManager />}

          {activeTab === "workers" && <ModeratorWorkerMonitor />}
        </main>
      </div>

      {/* Private ID Image Preview Modal */}
      {previewId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-line bg-surface p-4 shadow-xl">
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-sm font-bold text-ink">
                {locale === "bn"
                  ? "ব্যক্তিগত প্রাতিষ্ঠানিক আইডি ছবি"
                  : "Private Institutional ID Preview"}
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
              {locale === "bn"
                ? "অনুমোদন বা বাতিলের সিদ্ধান্তের সাথে সাথেই এই ছবি স্থায়ীভাবে মুছে ফেলা হবে।"
                : "This image is permanently deleted immediately after your Approve or Reject decision."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
