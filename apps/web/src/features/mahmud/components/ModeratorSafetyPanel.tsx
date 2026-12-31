"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Flag,
  Loader2,
  UserX,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface SosAlertRow {
  id: string;
  status: "OPEN" | "ACKNOWLEDGED" | "RESOLVED";
  locationText: string | null;
  createdAt: string;
  user: { id: string; name: string; email: string };
  ride: { id: string; departureAt: string; route?: { code: string; nameEn: string } | null } | null;
}

interface ModUserRow {
  id: string;
  name: string;
  email: string;
  status: "PENDING" | "VERIFIED" | "SUSPENDED";
  roles: string[];
  idNumber: string | null;
}

interface ReportRow {
  id: string;
  reason: string;
  details: string | null;
  status: "OPEN" | "RESOLVED" | "DISMISSED";
  resolution: string | null;
  createdAt: string;
  reporter: { id: string; name: string; email: string };
  targetUser: { id: string; name: string; email: string };
}

interface AuditLogRow {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  createdAt: string;
  metaJson: Record<string, unknown> | null;
  actor: { id: string; name: string; email: string };
}

export function ModeratorSafetyPanel() {
  const { locale } = useLanguage();
  const [tab, setTab] = useState<"reports" | "users" | "audit">("reports");
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [alerts, setAlerts] = useState<SosAlertRow[]>([]);
  const [reports, setReports] = useState<ReportRow[]>([]);
  const [logs, setLogs] = useState<AuditLogRow[]>([]);
  const [users, setUsers] = useState<ModUserRow[]>([]);
  const [updatingSosId, setUpdatingSosId] = useState<string | null>(null);

  // Report resolution state
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [resolvingId, setResolvingId] = useState<string | null>(null);

  // Suspend / Unsuspend form state
  const [targetUserId, setTargetUserId] = useState("");
  const [suspendReason, setSuspendReason] = useState("");
  const [suspendAction, setSuspendAction] = useState<"SUSPEND" | "UNSUSPEND">("SUSPEND");
  const [suspendLoading, setSuspendLoading] = useState(false);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [sosRes, repRes, logRes, usrRes] = await Promise.all([
        fetch("/api/sos", { cache: "no-store" }),
        fetch("/api/mod/reports", { cache: "no-store" }),
        fetch("/api/mod/audit-logs", { cache: "no-store" }),
        fetch("/api/mod/users", { cache: "no-store" }),
      ]);

      if (sosRes.status === 401 || sosRes.status === 403) {
        setUnauth(true);
        return;
      }

      setUnauth(false);
      const loadErrors: string[] = [];
      if (sosRes.ok) {
        const d = (await sosRes.json()) as { alerts?: SosAlertRow[] };
        setAlerts(d.alerts ?? []);
      } else {
        loadErrors.push(locale === "en" ? "SOS alerts" : "SOS অ্যালার্ট");
      }
      if (repRes.ok) {
        const d = (await repRes.json()) as { reports?: ReportRow[] };
        setReports(d.reports ?? []);
      } else {
        loadErrors.push(locale === "en" ? "reports" : "রিপোর্ট");
      }
      if (logRes.ok) {
        const d = (await logRes.json()) as { logs?: AuditLogRow[] };
        setLogs(d.logs ?? []);
      } else {
        loadErrors.push(locale === "en" ? "audit logs" : "অডিট লগ");
      }
      if (usrRes.ok) {
        const d = (await usrRes.json()) as { users?: ModUserRow[] };
        setUsers(d.users ?? []);
      } else {
        loadErrors.push(locale === "en" ? "users" : "সদস্য তালিকা");
      }
      if (loadErrors.length > 0) {
        setError(
          locale === "en"
            ? `Failed to load: ${loadErrors.join(", ")}.`
            : `লোড করা যায়নি: ${loadErrors.join(", ")}।`
        );
      }
    } catch {
      setError(locale === "en" ? "Failed to load moderator data." : "মডারেটর ডেটা লোড হয়নি।");
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleSosStatus = async (
    alertId: string,
    status: "ACKNOWLEDGED" | "RESOLVED"
  ) => {
    setUpdatingSosId(alertId);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/sos/${alertId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Could not update SOS alert." : "SOS অ্যালার্ট আপডেট করা যায়নি।")
        );
        return;
      }
      setNotice(
        locale === "en"
          ? `SOS alert marked as ${status}.`
          : `SOS অ্যালার্টটি ${status === "RESOLVED" ? "সমাধান" : "গ্রহণ"} করা হয়েছে।`
      );
      await loadAll();
    } catch {
      setError(
        locale === "en"
          ? "Network error while updating SOS alert."
          : "SOS অ্যালার্ট আপডেটের সময় নেটওয়ার্ক সমস্যা হয়েছে।"
      );
    } finally {
      setUpdatingSosId(null);
    }
  };

  const handleResolveReport = async (
    reportId: string,
    status: "RESOLVED" | "DISMISSED"
  ) => {
    setResolvingId(reportId);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/mod/reports/${reportId}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          resolution: notes[reportId]?.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Could not update report." : "রিপোর্ট আপডেট করা যায়নি।")
        );
        return;
      }
      setNotice(
        locale === "en"
          ? `Report marked as ${status}.`
          : `রিপোর্টটি ${status === "RESOLVED" ? "সমাধান" : "খারিজ"} করা হয়েছে।`
      );
      await loadAll();
    } catch {
      setError(
        locale === "en"
          ? "Network error while updating report."
          : "রিপোর্ট আপডেট করার সময় নেটওয়ার্ক সমস্যা হয়েছে।"
      );
    } finally {
      setResolvingId(null);
    }
  };

  const handleUserAction = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const id = targetUserId.trim();
    const reason = suspendReason.trim();
    if (!id) {
      setError(locale === "en" ? "User ID is required." : "ব্যবহারকারীর ID দাও।");
      return;
    }
    if (suspendAction === "SUSPEND" && reason.length < 3) {
      setError(
        locale === "en"
          ? "A mandatory reason is required to suspend a user."
          : "সদস্য স্থগিত করতে কারণ লেখা বাধ্যতামূলক।"
      );
      return;
    }
    setSuspendLoading(true);
    try {
      const res = await fetch(`/api/mod/users/${encodeURIComponent(id)}/suspend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: suspendAction, reason }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        status?: "SUSPENDED" | "VERIFIED" | "PENDING";
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Action failed." : "অ্যাকশন সম্পন্ন হয়নি।")
        );
        return;
      }
      const restoredStatus = data.status ?? "PENDING";
      setNotice(
        suspendAction === "SUSPEND"
          ? locale === "en"
            ? "User suspended and future bookings/rides cancelled."
            : "ব্যবহারকারীকে স্থগিত করা হয়েছে এবং ভবিষ্যতের বুকিং/রাইড বাতিল হয়েছে।"
          : locale === "en"
          ? `User unsuspended and restored to ${restoredStatus}.`
          : `ব্যবহারকারীর স্থগিতাদেশ প্রত্যাহার করা হয়েছে (বর্তমান অবস্থা: ${restoredStatus})।`
      );
      setTargetUserId("");
      setSuspendReason("");
      await loadAll();
    } catch {
      setError(
        locale === "en"
          ? "Network error while updating user status."
          : "ব্যবহারকারীর অবস্থা পরিবর্তনের সময় নেটওয়ার্ক সমস্যা হয়েছে।"
      );
    } finally {
      setSuspendLoading(false);
    }
  };

  if (unauth) {
    return (
      <section className="rounded-2xl border border-line bg-surface p-5 text-xs text-ink-secondary">
        <p>
          {locale === "en"
            ? "Sign in with a verified Moderator account to view SOS alerts, reports, user controls, and audit logs."
            : "SOS অ্যালার্ট, রিপোর্ট, সদস্য নিয়ন্ত্রণ ও অডিট লগ দেখতে মডারেটর অ্যাকাউন্টে লগইন করো।"}
        </p>
        <Link
          href="/login"
          className="mt-3 inline-flex h-8 items-center rounded-lg bg-emerald-brand px-3.5 text-xs font-semibold text-white hover:bg-emerald-dark"
        >
          {locale === "en" ? "Sign in" : "লগইন করো"}
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {/* SOS Alerts pinned at top */}
      <div className="rounded-2xl border border-red-200 bg-red-50/60 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <h2 className="text-sm font-bold text-red-900">
              {locale === "en"
                ? `Pinned SOS Alerts (${alerts.length})`
                : `পিন করা SOS অ্যালার্ট (${alerts.length})`}
            </h2>
          </div>
          <span className="rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700">
            OPEN / ACK / RESOLVED
          </span>
        </div>

        {loading ? (
          <p className="mt-3 text-xs text-red-800/80">
            {locale === "en" ? "Checking alerts..." : "অ্যালার্ট যাচাই হচ্ছে..."}
          </p>
        ) : alerts.length === 0 ? (
          <p className="mt-2 text-xs text-red-800/80">
            {locale === "en"
              ? "No active SOS alerts right now."
              : "এই মুহূর্তে কোনো SOS অ্যালার্ট নেই।"}
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {alerts.map((a) => (
              <li
                key={a.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-200 bg-white p-3 text-xs"
              >
                <div>
                  <span className="font-bold text-ink">{a.user.name}</span>{" "}
                  <span className="text-ink-muted">
                    ({a.ride?.route?.nameEn ?? (locale === "en" ? "Unknown route" : "অজানা রুট")})
                  </span>
                  {a.locationText && (
                    <span className="ml-2 font-mono text-[11px] text-ink-secondary">
                      {a.locationText}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      a.status === "OPEN"
                        ? "bg-red-600 text-white"
                        : a.status === "ACKNOWLEDGED"
                        ? "bg-amber-brand text-white"
                        : "bg-emerald-soft text-emerald-dark"
                    }`}
                  >
                    {a.status}
                  </span>
                  {a.status === "OPEN" && (
                    <button
                      type="button"
                      disabled={updatingSosId === a.id}
                      onClick={() => handleSosStatus(a.id, "ACKNOWLEDGED")}
                      className="h-7 rounded-lg bg-amber-brand px-2.5 text-[11px] font-semibold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
                    >
                      {locale === "en" ? "Acknowledge" : "গ্রহণ"}
                    </button>
                  )}
                  {a.status !== "RESOLVED" && (
                    <button
                      type="button"
                      disabled={updatingSosId === a.id}
                      onClick={() => handleSosStatus(a.id, "RESOLVED")}
                      className="h-7 rounded-lg bg-emerald-brand px-2.5 text-[11px] font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                    >
                      {locale === "en" ? "Resolve" : "সমাধান"}
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Tabbed Safety Panel */}
      <div className="rounded-2xl border border-line bg-surface p-5">
        {notice && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-brand/30 bg-emerald-soft px-3.5 py-2 text-xs font-medium text-emerald-dark">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{notice}</span>
          </div>
        )}
        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2 border-b border-line pb-3">
          <button
            type="button"
            onClick={() => setTab("reports")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              tab === "reports"
                ? "bg-emerald-soft text-emerald-dark"
                : "text-ink-secondary hover:bg-tint"
            }`}
          >
            <Flag className="h-3.5 w-3.5" />
            <span>{locale === "en" ? `Reports (${reports.length})` : `রিপোর্ট (${reports.length})`}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("users")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              tab === "users"
                ? "bg-emerald-soft text-emerald-dark"
                : "text-ink-secondary hover:bg-tint"
            }`}
          >
            <UserX className="h-3.5 w-3.5" />
            <span>{locale === "en" ? `Users (${users.length})` : `সদস্য নিয়ন্ত্রণ (${users.length})`}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab("audit")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
              tab === "audit"
                ? "bg-emerald-soft text-emerald-dark"
                : "text-ink-secondary hover:bg-tint"
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{locale === "en" ? `Audit Log (${logs.length})` : `অডিট লগ (${logs.length})`}</span>
          </button>
        </div>

        {/* Reports Tab */}
        {tab === "reports" && (
          <div className="mt-4 space-y-3">
            {reports.length === 0 ? (
              <p className="py-4 text-xs text-ink-muted">
                {locale === "en" ? "No reports in queue." : "কোনো রিপোর্ট নেই।"}
              </p>
            ) : (
              reports.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-line bg-canvas p-4 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-bold text-ink">{r.reason}</span>
                      <span className="ml-2 text-ink-muted">
                        {r.reporter.name} → {r.targetUser.name}
                      </span>
                    </div>
                    <span className="rounded-full bg-tint px-2 py-0.5 text-[10px] font-bold text-ink-secondary">
                      {r.status}
                    </span>
                  </div>
                  {r.details && <p className="mt-1.5 text-ink-secondary">{r.details}</p>}
                  {r.status === "OPEN" && (
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={notes[r.id] ?? ""}
                        onChange={(e) =>
                          setNotes((prev) => ({ ...prev, [r.id]: e.target.value }))
                        }
                        placeholder={
                          locale === "en" ? "Resolution note..." : "সমাধানের নোট..."
                        }
                        className="h-8 flex-1 min-w-[180px] rounded-lg border border-line-strong bg-surface px-2.5 text-xs text-ink"
                      />
                      <button
                        type="button"
                        disabled={resolvingId === r.id}
                        onClick={() => handleResolveReport(r.id, "RESOLVED")}
                        className="h-8 rounded-lg bg-emerald-brand px-3 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                      >
                        {locale === "en" ? "Resolve" : "সমাধান"}
                      </button>
                      <button
                        type="button"
                        disabled={resolvingId === r.id}
                        onClick={() => handleResolveReport(r.id, "DISMISSED")}
                        className="h-8 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink hover:bg-tint disabled:opacity-50 cursor-pointer"
                      >
                        {locale === "en" ? "Dismiss" : "খারিজ"}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Users Tab */}
        {tab === "users" && (
          <div className="mt-4 space-y-4 text-xs">
            <form onSubmit={handleUserAction} className="max-w-lg space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setSuspendAction("SUSPEND")}
                  className={`h-8 rounded-lg px-3 font-semibold cursor-pointer ${
                    suspendAction === "SUSPEND"
                      ? "bg-red-600 text-white"
                      : "border border-line-strong bg-canvas text-ink"
                  }`}
                >
                  {locale === "en" ? "Suspend user" : "স্থগিত করো"}
                </button>
                <button
                  type="button"
                  onClick={() => setSuspendAction("UNSUSPEND")}
                  className={`h-8 rounded-lg px-3 font-semibold cursor-pointer ${
                    suspendAction === "UNSUSPEND"
                      ? "bg-emerald-brand text-white"
                      : "border border-line-strong bg-canvas text-ink"
                  }`}
                >
                  {locale === "en" ? "Unsuspend user" : "স্থগিতাদেশ প্রত্যাহার"}
                </button>
              </div>
              <select
                value={targetUserId}
                onChange={(e) => setTargetUserId(e.target.value)}
                className="h-9 w-full rounded-lg border border-line-strong bg-canvas px-3 text-xs text-ink"
              >
                <option value="">
                  {locale === "en" ? "Select a member..." : "সদস্য নির্বাচন করো..."}
                </option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} · {u.email} [{u.status}]
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={suspendReason}
                onChange={(e) => setSuspendReason(e.target.value)}
                placeholder={
                  suspendAction === "SUSPEND"
                    ? locale === "en"
                      ? "Mandatory reason for suspension"
                      : "স্থগিতের বাধ্যতামূলক কারণ"
                    : locale === "en"
                    ? "Optional note"
                    : "ঐচ্ছিক নোট"
                }
                className="h-9 w-full rounded-lg border border-line-strong bg-canvas px-3 text-xs text-ink"
              />
              <button
                type="submit"
                disabled={suspendLoading}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-4 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {suspendLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>
                  {suspendAction === "SUSPEND"
                    ? locale === "en"
                      ? "Confirm Suspend"
                      : "স্থগিত নিশ্চিত করো"
                    : locale === "en"
                    ? "Confirm Unsuspend"
                    : "প্রত্যাহার নিশ্চিত করো"}
                </span>
              </button>
            </form>

            {users.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full text-left text-xs">
                  <thead className="bg-tint/60">
                    <tr className="border-b border-line text-[11px] text-ink-muted">
                      <th className="px-3 py-2 font-semibold">{locale === "en" ? "Name" : "নাম"}</th>
                      <th className="px-3 py-2 font-semibold">{locale === "en" ? "Email" : "ইমেইল"}</th>
                      <th className="px-3 py-2 font-semibold">{locale === "en" ? "Role" : "রোল"}</th>
                      <th className="px-3 py-2 font-semibold">{locale === "en" ? "Status" : "অবস্থা"}</th>
                      <th className="px-3 py-2 font-semibold">{locale === "en" ? "Action" : "অ্যাকশন"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td className="px-3 py-2 font-medium text-ink">{u.name}</td>
                        <td className="px-3 py-2 text-ink-secondary">{u.email}</td>
                        <td className="px-3 py-2 text-ink-muted">{u.roles.join(", ")}</td>
                        <td className="px-3 py-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              u.status === "VERIFIED"
                                ? "bg-emerald-soft text-emerald-dark"
                                : u.status === "SUSPENDED"
                                ? "bg-red-100 text-red-700"
                                : "bg-tint text-ink-secondary"
                            }`}
                          >
                            {u.status}
                          </span>
                        </td>
                        <td className="px-3 py-2">
                          <button
                            type="button"
                            onClick={() => {
                              setTargetUserId(u.id);
                              setSuspendAction(u.status === "SUSPENDED" ? "UNSUSPEND" : "SUSPEND");
                            }}
                            className="font-semibold text-emerald-brand hover:underline cursor-pointer"
                          >
                            {u.status === "SUSPENDED"
                              ? locale === "en"
                                ? "Select to unsuspend"
                                : "প্রত্যাহারের জন্য নির্বাচন"
                              : locale === "en"
                              ? "Select to suspend"
                              : "স্থগিতের জন্য নির্বাচন"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Audit Log Tab (Read-Only) */}
        {tab === "audit" && (
          <div className="mt-4 overflow-x-auto">
            {logs.length === 0 ? (
              <p className="py-4 text-xs text-ink-muted">
                {locale === "en" ? "No audit entries yet." : "কোনো অডিট লগ পাওয়া যায়নি।"}
              </p>
            ) : (
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-line text-[11px] text-ink-muted">
                    <th className="py-2 pr-3 font-semibold">{locale === "en" ? "Time" : "সময়"}</th>
                    <th className="py-2 pr-3 font-semibold">{locale === "en" ? "Actor" : "মডারেটর"}</th>
                    <th className="py-2 pr-3 font-semibold">{locale === "en" ? "Action" : "কাজ"}</th>
                    <th className="py-2 font-semibold">{locale === "en" ? "Target" : "লক্ষ্য"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {logs.map((log) => (
                    <tr key={log.id}>
                      <td className="py-2.5 pr-3 whitespace-nowrap tabular-nums text-ink-muted">
                        {new Date(log.createdAt).toLocaleString(
                          locale === "en" ? "en-BD" : "bn-BD",
                          { dateStyle: "short", timeStyle: "short" }
                        )}
                      </td>
                      <td className="py-2.5 pr-3 font-medium text-ink">{log.actor.name}</td>
                      <td className="py-2.5 pr-3 font-mono text-[11px] text-emerald-dark">
                        {log.action}
                      </td>
                      <td className="py-2.5 font-mono text-[11px] text-ink-secondary">
                        {log.entityType}:{log.entityId}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
