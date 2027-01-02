"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  CarFront,
  Building2,
  CheckCircle2,
  XCircle,
  Eye,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface ModVehicleRow {
  id: string;
  model: string;
  color: string;
  plateNumber: string;
  seatCount: number;
  licenseNumber: string | null;
  docsVerified: boolean;
  docsReviewNote: string | null;
  hasDoc: boolean;
  owner: { id: string; name: string; email: string };
}

interface InstitutionReqRow {
  id: string;
  name: string;
  domain: string;
  type: "CAMPUS" | "CORPORATE";
  requestedBy: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}

export function ModeratorDocsPanel({
  onPendingChange,
}: {
  onPendingChange?: (count: number) => void;
}) {
  const { locale } = useLanguage();
  const [vehicles, setVehicles] = useState<ModVehicleRow[]>([]);
  const [requests, setRequests] = useState<InstitutionReqRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [previewVehicleId, setPreviewVehicleId] = useState<string | null>(null);

  const onPendingChangeRef = React.useRef(onPendingChange);
  useEffect(() => {
    onPendingChangeRef.current = onPendingChange;
  }, [onPendingChange]);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [vRes, iRes] = await Promise.all([
        fetch("/api/mod/vehicles", { cache: "no-store" }),
        fetch("/api/mod/institutions", { cache: "no-store" }),
      ]);
      const vData = vRes.ok ? await vRes.json() : { vehicles: [] };
      const iData = iRes.ok ? await iRes.json() : { requests: [] };
      const vList: ModVehicleRow[] = vData.vehicles ?? [];
      const iList: InstitutionReqRow[] = iData.requests ?? [];
      setVehicles(vList);
      setRequests(iList);
      const pendingTotal =
        vList.filter((v) => !v.docsVerified).length +
        iList.filter((r) => r.status === "PENDING").length;
      onPendingChangeRef.current?.(pendingTotal);
    } catch {
      setError(
        locale === "bn" ? "তথ্য লোড করা যায়নি।" : "Could not load review queues."
      );
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const decideVehicle = async (id: string, decision: "APPROVED" | "REJECTED") => {
    setBusyId(id);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/mod/vehicles/${encodeURIComponent(id)}/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          decision,
          note: notes[id]?.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error?.message ?? "সিদ্ধান্ত সংরক্ষণ করা যায়নি।");
        return;
      }
      setNotice(
        decision === "APPROVED"
          ? locale === "bn"
            ? "গাড়ির কাগজ অনুমোদিত হয়েছে এবং আপলোড করা ছবি স্থায়ীভাবে মুছে ফেলা হয়েছে।"
            : "Vehicle approved and uploaded document image permanently deleted."
          : locale === "bn"
          ? "গাড়ির কাগজ বাতিল করা হয়েছে ও ছবি মুছে ফেলা হয়েছে।"
          : "Vehicle rejected and uploaded document image permanently deleted."
      );
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  const decideInstitution = async (id: string, decision: "APPROVED" | "REJECTED") => {
    setBusyId(id);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/mod/institutions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, decision }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error?.message ?? "সিদ্ধান্ত সংরক্ষণ করা যায়নি।");
        return;
      }
      setNotice(
        decision === "APPROVED"
          ? locale === "bn"
            ? "প্রতিষ্ঠানটি সক্রিয়ভাবে যুক্ত করা হয়েছে।"
            : "Institution approved and activated."
          : locale === "bn"
          ? "প্রতিষ্ঠানের অনুরোধ বাতিল করা হয়েছে।"
          : "Institution request rejected."
      );
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-brand/30 bg-emerald-soft px-3.5 py-2 text-xs font-medium text-emerald-dark">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}
      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Vehicle License & Fitness Review */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="flex items-center gap-2 text-base font-bold text-ink">
            <CarFront className="h-4 w-4 shrink-0 text-emerald-brand" />
            <span>
              {locale === "bn"
                ? "গাড়ির লাইসেন্স ও কাগজ যাচাই"
                : "Vehicle License & Document Review"}
            </span>
          </h2>
          <span className="max-w-full rounded-full bg-tint px-2.5 py-1 text-[11px] font-medium text-ink-secondary">
            {locale === "bn"
              ? "সিদ্ধান্তের পর কাগজের ছবি স্বয়ংক্রিয়ভাবে মুছে যায়"
              : "Auto-deleted after decision"}
          </span>
        </div>

        <div className="mt-4">
          {loading ? (
            <div className="flex items-center gap-2 py-4 text-xs text-ink-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{locale === "bn" ? "লোড হচ্ছে..." : "Loading vehicles..."}</span>
            </div>
          ) : vehicles.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
              {locale === "bn"
                ? "এখনো কোনো গাড়ি নিবন্ধিত হয়নি।"
                : "No vehicles submitted in your institution yet."}
            </p>
          ) : (
            <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
              {vehicles.map((v) => (
                <div key={v.id} className="bg-canvas p-4 space-y-2.5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-ink">
                          {v.model} · {v.plateNumber}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            v.docsVerified
                              ? "bg-emerald-soft text-emerald-dark"
                              : "bg-amber-soft text-amber-brand"
                          }`}
                        >
                          {v.docsVerified
                            ? locale === "bn"
                              ? "অনুমোদিত"
                              : "Verified"
                            : locale === "bn"
                            ? "যাচাই বাকি"
                            : "Pending"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-ink-secondary">
                        {v.owner.name} ({v.owner.email}) · {locale === "bn" ? "লাইসেন্স:" : "License:"}{" "}
                        <strong>{v.licenseNumber || (locale === "bn" ? "দেওয়া হয়নি" : "Not provided")}</strong>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {v.hasDoc && (
                        <button
                          type="button"
                          onClick={() => setPreviewVehicleId(v.id)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-2.5 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>{locale === "bn" ? "কাগজ দেখো" : "View Doc"}</span>
                        </button>
                      )}
                      {!v.docsVerified && (
                        <>
                          <button
                            type="button"
                            disabled={busyId === v.id}
                            onClick={() => void decideVehicle(v.id, "APPROVED")}
                            className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{locale === "bn" ? "অনুমোদন" : "Approve"}</span>
                          </button>
                          <button
                            type="button"
                            disabled={busyId === v.id}
                            onClick={() => void decideVehicle(v.id, "REJECTED")}
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink-secondary hover:text-ink disabled:opacity-50 cursor-pointer"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            <span>{locale === "bn" ? "বাতিল" : "Reject"}</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  {!v.docsVerified && (
                    <input
                      value={notes[v.id] ?? ""}
                      onChange={(e) =>
                        setNotes((prev) => ({ ...prev, [v.id]: e.target.value }))
                      }
                      placeholder={
                        locale === "bn"
                          ? "মন্তব্য বা বাতিলের কারণ (ঐচ্ছিক)"
                          : "Optional review note / rejection reason"
                      }
                      className="h-8 w-full rounded-lg border border-line bg-surface px-3 text-xs text-ink"
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Institution Onboarding Requests */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-ink">
          <Building2 className="h-4 w-4 text-teal-brand" />
          {locale === "bn"
            ? "নতুন প্রতিষ্ঠান যোগের অনুরোধ"
            : "Institution Onboarding Requests"}
        </h2>

        <div className="mt-4">
          {loading ? (
            <div className="flex items-center gap-2 py-4 text-xs text-ink-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>{locale === "bn" ? "লোড হচ্ছে..." : "Loading requests..."}</span>
            </div>
          ) : requests.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
              {locale === "bn"
                ? "কোনো নতুন প্রতিষ্ঠানের অনুরোধ নেই।"
                : "No pending institution requests."}
            </p>
          ) : (
            <div className="divide-y divide-line overflow-hidden rounded-xl border border-line">
              {requests.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-col gap-3 bg-canvas p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-ink">{r.name}</span>
                      <span className="rounded-full bg-tint px-2 py-0.5 text-[10px] font-semibold text-ink-secondary">
                        @{r.domain}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {locale === "bn" ? "অনুরোধকারী:" : "Requested by:"} {r.requestedBy} · {r.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {r.status === "PENDING" ? (
                      <>
                        <button
                          type="button"
                          disabled={busyId === r.id}
                          onClick={() => void decideInstitution(r.id, "APPROVED")}
                          className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{locale === "bn" ? "অনুমোদন" : "Approve"}</span>
                        </button>
                        <button
                          type="button"
                          disabled={busyId === r.id}
                          onClick={() => void decideInstitution(r.id, "REJECTED")}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink-secondary hover:text-ink disabled:opacity-50 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          <span>{locale === "bn" ? "বাতিল" : "Reject"}</span>
                        </button>
                      </>
                    ) : (
                      <span
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                          r.status === "APPROVED"
                            ? "bg-emerald-soft text-emerald-dark"
                            : "bg-amber-soft text-amber-brand"
                        }`}
                      >
                        {r.status}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {previewVehicleId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-line bg-surface p-4 shadow-xl">
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-sm font-bold text-ink">
                {locale === "bn" ? "গাড়ির কাগজ প্রিভিউ" : "Vehicle Document Preview"}
              </h3>
              <button
                type="button"
                onClick={() => setPreviewVehicleId(null)}
                className="text-ink-muted hover:text-ink cursor-pointer"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-line bg-canvas">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/mod/vehicles/${encodeURIComponent(previewVehicleId)}/doc`}
                alt="Vehicle fitness document"
                className="max-h-[65vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
