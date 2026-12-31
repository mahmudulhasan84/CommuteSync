"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  KeyRound,
  Loader2,
  Plus,
  ShieldBan,
  SkipForward,
  AlertCircle,
  X,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

const REPORT_CATEGORIES = [
  "HARASSMENT",
  "RECKLESS_DRIVING",
  "UNPAID_SHARE",
  "FAKE_IDENTITY",
  "PUNCTUALITY",
] as const;
type ReportCategory = (typeof REPORT_CATEGORIES)[number];

interface BookingRow {
  id: string;
  rideId: string;
  fromSeq: number;
  toSeq: number;
  status: string;
  maxSharePoisha: number;
  cancelledAt: string | null;
  cancelType: string | null;
  hasBoardingPin: boolean;
  isExpired: boolean;
  createdAt: string;
  ride: {
    id: string;
    departureAt: string;
    status: string;
    isWomenOnly: boolean;
    route: { nameEn: string; nameBn: string; code: string };
    host: { id: string; name: string };
  };
}

const REPORT_CATEGORY_LABELS: Record<ReportCategory, { en: string; bn: string }> = {
  HARASSMENT: { en: "Harassment / inappropriate behavior", bn: "হয়রানি / অসদাচরণ" },
  RECKLESS_DRIVING: { en: "Reckless driving", bn: "বেপরোয়া গাড়ি চালানো" },
  UNPAID_SHARE: { en: "Unpaid fuel share", bn: "বকেয়া ভাড়া / খরচ" },
  FAKE_IDENTITY: { en: "Fake identity / unverified car", bn: "ভুয়া পরিচয় / অনিবন্ধিত গাড়ি" },
  PUNCTUALITY: { en: "Repeated lateness / no-show", bn: "বারবার দেরি / না আসা" },
};

const TWO_HOURS_MS = 2 * 60 * 60 * 1000;

function isTodayInDhakaClient(iso: string): boolean {
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dhaka" });
  return fmt.format(new Date(iso)) === fmt.format(new Date());
}

interface BlockRow {
  blockerId: string;
  blockedId: string;
  blocked: { id: string; name: string };
}

export function MyBookingsPanel() {
  const { locale } = useLanguage();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [bookings, setBookings] = useState<BookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Skip Today confirmation state
  const [skipTarget, setSkipTarget] = useState<BookingRow | null>(null);
  const [skipSubmitting, setSkipSubmitting] = useState(false);
  const [skipError, setSkipError] = useState<string | null>(null);

  // Boarding PIN show/hide toggle per booking
  const [visiblePins, setVisiblePins] = useState<Record<string, boolean>>({});

  // Report modal state
  const [reportTarget, setReportTarget] = useState<BookingRow | null>(null);
  const [reportCategory, setReportCategory] = useState<ReportCategory>("PUNCTUALITY");
  const [reportDetails, setReportDetails] = useState("");
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const [reportError, setReportError] = useState<string | null>(null);

  // Block state
  const [blockingUserId, setBlockingUserId] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<BlockRow[]>([]);
  const [unblockingId, setUnblockingId] = useState<string | null>(null);

  // Book a Seat form state
  const [showBookForm, setShowBookForm] = useState(false);
  const [rideIdInput, setRideIdInput] = useState("");
  const [fromSeqInput, setFromSeqInput] = useState("1");
  const [toSeqInput, setToSeqInput] = useState("2");
  const [bookingSubmitting, setBookingSubmitting] = useState(false);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings/mine", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) {
        setUnauth(true);
        setBookings([]);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        bookings?: BookingRow[];
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Could not load bookings." : "বুকিং তালিকা লোড করা যায়নি।")
        );
        return;
      }
      setUnauth(false);
      setBookings(data.bookings ?? []);
      // Load silent blocks list
      const blkRes = await fetch("/api/blocks", { cache: "no-store" }).catch(() => null);
      if (blkRes && blkRes.ok) {
        const blkData = (await blkRes.json().catch(() => ({}))) as { blocks?: BlockRow[] };
        setBlocks(blkData.blocks ?? []);
      }
    } catch {
      setError(
        locale === "en"
          ? "Network error while loading bookings."
          : "বুকিং লোড করার সময় নেটওয়ার্ক সমস্যা হয়েছে।"
      );
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    loadBookings();
    const onBookingsChanged = () => void loadBookings();
    window.addEventListener("commutesync:bookings-changed", onBookingsChanged);
    return () => window.removeEventListener("commutesync:bookings-changed", onBookingsChanged);
  }, [loadBookings]);

  const { upcoming, past } = useMemo(() => {
    const now = Date.now();
    const up: BookingRow[] = [];
    const old: BookingRow[] = [];
    for (const b of bookings) {
      const depTime = new Date(b.ride.departureAt).getTime();
      const activeStatus =
        b.status === "PENDING" || b.status === "ACCEPTED" || b.status === "CHECKED_IN";
      if (activeStatus && !b.isExpired && depTime >= now - 60 * 60 * 1000) {
        up.push(b);
      } else {
        old.push(b);
      }
    }
    return { upcoming: up, past: old };
  }, [bookings]);

  const displayed = tab === "upcoming" ? upcoming : past;

  const isLateSkip = (depIso: string) =>
    new Date(depIso).getTime() - Date.now() < TWO_HOURS_MS;

  const handleConfirmSkip = async () => {
    if (!skipTarget) return;
    setSkipSubmitting(true);
    setSkipError(null);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/bookings/${skipTarget.id}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: "SKIP_TODAY" }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        lateCancel?: boolean;
        error?: { message?: string };
      };
      if (!res.ok) {
        setSkipError(
          data.error?.message ||
            (locale === "en" ? "Could not skip today." : "আজকের সিট বাতিল করা যায়নি।")
        );
        return;
      }
      setNotice(
        data.lateCancel
          ? locale === "en"
            ? "Skipped today (late cancel recorded — within 2 hours of departure)."
            : "আজকের আসন বাতিল হয়েছে (ছাড়ার ২ ঘণ্টার মধ্যে হওয়ায় লেট-ক্যানসেল হিসাব হয়েছে)।"
          : locale === "en"
          ? "Skipped today with no fee. Your seat is now open for another member."
          : "কোনো চার্জ ছাড়াই আজকের আসন বাতিল হয়েছে। আসনটি এখন অন্য সদস্যদের জন্য খালি।"
      );
      setSkipTarget(null);
      setSkipError(null);
      await loadBookings();
    } catch {
      setSkipError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setSkipSubmitting(false);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTarget) return;
    setReportSubmitting(true);
    setReportError(null);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/mod/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rideId: reportTarget.rideId,
          targetUserId: reportTarget.ride.host.id,
          category: reportCategory,
          details: reportDetails.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setReportError(
          data.error?.message ||
            (locale === "en" ? "Could not submit report." : "রিপোর্ট পাঠানো যায়নি।")
        );
        return;
      }
      setNotice(
        locale === "en"
          ? "Report submitted privately to your institution moderator."
          : "তোমার রিপোর্টটি গোপনে প্রতিষ্ঠানের মডারেটরের কাছে পাঠানো হয়েছে।"
      );
      setReportTarget(null);
      setReportDetails("");
      setReportError(null);
    } catch {
      setReportError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setReportSubmitting(false);
    }
  };

  const handleSilentBlock = async (booking: BookingRow) => {
    const confirmed = window.confirm(
      locale === "en"
        ? `Silently block ${booking.ride.host.name}? They will NOT be notified. Any future shared bookings will be cancelled with zero fee.`
        : `${booking.ride.host.name}-কে নীরবে ব্লক করতে চাও? তাকে কোনো নোটিফিকেশন পাঠানো হবে না এবং ভবিষ্যতের সব যৌথ বুকিং বিনা চার্জে বাতিল হবে।`
    );
    if (!confirmed) return;

    setBlockingUserId(booking.ride.host.id);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch("/api/blocks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ blockedUserId: booking.ride.host.id }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Could not block member." : "সদস্যকে ব্লক করা যায়নি।")
        );
        return;
      }
      setNotice(
        locale === "en"
          ? `${booking.ride.host.name} has been silently blocked. You will no longer be matched.`
          : `${booking.ride.host.name}-কে নীরবে ব্লক করা হয়েছে। ভবিষ্যতে তোমাদের ম্যাচ হবে না।`
      );
      await loadBookings();
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setBlockingUserId(null);
    }
  };

  const handleUnblock = async (blockedId: string) => {
    setUnblockingId(blockedId);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/blocks?blockedUserId=${encodeURIComponent(blockedId)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setError(locale === "en" ? "Could not unblock user." : "ব্লক খোলা যায়নি।");
        return;
      }
      setBlocks((prev) => prev.filter((b) => b.blockedId !== blockedId));
      setNotice(
        locale === "en"
          ? "Member unblocked successfully."
          : "সদস্যের ব্লক সফলভাবে খোলা হয়েছে।"
      );
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setUnblockingId(null);
    }
  };

  const handleBookSeat = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    const fromSeq = Number(fromSeqInput);
    const toSeq = Number(toSeqInput);
    if (!Number.isInteger(fromSeq) || !Number.isInteger(toSeq) || fromSeq < 0 || toSeq <= fromSeq) {
      setError(
        locale === "en"
          ? "Drop stop number must be greater than pickup stop number."
          : "নামার স্টপ নম্বর ওঠার স্টপ নম্বরের চেয়ে বড় হতে হবে।"
      );
      return;
    }
    setBookingSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rideId: rideIdInput.trim(),
          fromSeq,
          toSeq,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Could not request seat." : "সিট বুকিং অনুরোধ পাঠানো যায়নি।")
        );
        return;
      }
      setNotice(
        locale === "en"
          ? "Seat request sent to the host!"
          : "হোস্টের কাছে সিট বুকিংয়ের অনুরোধ পাঠানো হয়েছে!"
      );
      setRideIdInput("");
      setShowBookForm(false);
      await loadBookings();
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setBookingSubmitting(false);
    }
  };

  const statusBadge = (status: string, isExpired: boolean, cancelType?: string | null) => {
    if (isExpired) {
      return (
        <span className="rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-semibold text-ink-muted">
          {locale === "en" ? "Expired" : "মেয়াদোত্তীর্ণ"}
        </span>
      );
    }
    if (status === "CANCELLED" && cancelType === "SKIP_TODAY") {
      return (
        <span className="rounded-full bg-amber-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
          {locale === "en" ? "Skipped today" : "আজ বাদ দেওয়া"}
        </span>
      );
    }
    switch (status) {
      case "ACCEPTED":
        return (
          <span className="rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-semibold text-emerald-dark">
            {locale === "en" ? "Accepted" : "অনুমোদিত"}
          </span>
        );
      case "CHECKED_IN":
        return (
          <span className="rounded-full bg-teal-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-teal-brand">
            {locale === "en" ? "Checked in" : "চেক-ইন সম্পন্ন"}
          </span>
        );
      case "PENDING":
        return (
          <span className="rounded-full bg-amber-brand/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
            {locale === "en" ? "Pending" : "অপেক্ষমাণ"}
          </span>
        );
      case "REJECTED":
        return (
          <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
            {locale === "en" ? "Rejected" : "প্রত্যাখ্যাত"}
          </span>
        );
      default:
        return (
          <span className="rounded-full bg-tint px-2.5 py-0.5 text-[11px] font-semibold text-ink-secondary">
            {locale === "en" ? "Cancelled" : "বাতিল"}
          </span>
        );
    }
  };

  return (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-ink">
            {locale === "en" ? "My Bookings & Trip Controls" : "আমার বুকিং ও ট্রিপ কন্ট্রোল"}
          </h2>
          <p className="mt-0.5 text-xs text-ink-muted">
            {locale === "en"
              ? "Manage upcoming seats, skip today with 2-hour notice, boarding PIN, and safety actions."
              : "আসন্ন আসন, ২ ঘণ্টার রুল মেনে Skip Today, বোর্ডিং PIN ও নিরাপত্তা ব্যবস্থা।"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowBookForm((v) => !v)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-brand px-3.5 text-xs font-semibold text-white hover:bg-emerald-dark cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{locale === "en" ? "Book a seat" : "সিট বুক করো"}</span>
        </button>
      </div>

      {/* Book a Seat Request Form */}
      {showBookForm && (
        <form
          onSubmit={handleBookSeat}
          className="mt-4 rounded-xl border border-line bg-canvas p-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-ink">
              {locale === "en" ? "Request a seat on a ride" : "নতুন রাইডে আসনের অনুরোধ"}
            </h3>
            <button
              type="button"
              onClick={() => setShowBookForm(false)}
              className="text-ink-muted hover:text-ink cursor-pointer"
              aria-label="Close booking form"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <label className="block sm:col-span-1">
              <span className="mb-1 block text-[11px] font-semibold text-ink-secondary">
                {locale === "en" ? "Ride ID" : "রাইড ID"}
              </span>
              <input
                type="text"
                required
                value={rideIdInput}
                onChange={(e) => setRideIdInput(e.target.value)}
                placeholder="ride_..."
                className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-xs text-ink"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold text-ink-secondary">
                {locale === "en" ? "Pickup stop #" : "ওঠার স্টপ #"}
              </span>
              <input
                type="number"
                min={0}
                required
                value={fromSeqInput}
                onChange={(e) => setFromSeqInput(e.target.value)}
                className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-xs tabular-nums text-ink"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-[11px] font-semibold text-ink-secondary">
                {locale === "en" ? "Drop stop #" : "নামার স্টপ #"}
              </span>
              <input
                type="number"
                min={1}
                required
                value={toSeqInput}
                onChange={(e) => setToSeqInput(e.target.value)}
                className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-xs tabular-nums text-ink"
              />
            </label>
          </div>
          <div className="mt-3 flex justify-end">
            <button
              type="submit"
              disabled={bookingSubmitting}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-brand px-4 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
            >
              {bookingSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{locale === "en" ? "Send request" : "অনুরোধ পাঠাও"}</span>
            </button>
          </div>
        </form>
      )}

      {notice && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-emerald-brand/30 bg-emerald-soft px-3.5 py-2.5 text-xs font-medium text-emerald-dark">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {error && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="mt-4 flex gap-2 border-b border-line pb-2.5">
        <button
          type="button"
          onClick={() => setTab("upcoming")}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
            tab === "upcoming"
              ? "bg-emerald-soft text-emerald-dark"
              : "text-ink-secondary hover:bg-tint"
          }`}
        >
          {locale === "en" ? `Upcoming (${upcoming.length})` : `আসন্ন (${upcoming.length})`}
        </button>
        <button
          type="button"
          onClick={() => setTab("past")}
          className={`rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer ${
            tab === "past"
              ? "bg-emerald-soft text-emerald-dark"
              : "text-ink-secondary hover:bg-tint"
          }`}
        >
          {locale === "en" ? `Past (${past.length})` : `পূর্বের (${past.length})`}
        </button>
      </div>

      {/* Body */}
      <div className="mt-4">
        {loading ? (
          <div className="flex items-center gap-2 py-6 text-xs text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{locale === "en" ? "Loading your bookings..." : "বুকিং লোড হচ্ছে..."}</span>
          </div>
        ) : unauth ? (
          <div className="rounded-xl border border-line bg-canvas p-4 text-xs text-ink-secondary">
            <p>
              {locale === "en"
                ? "Sign in with your verified rider account to view and manage live bookings."
                : "লাইভ বুকিং দেখতে ও পরিচালনা করতে ভেরিফায়েড যাত্রী অ্যাকাউন্টে লগইন করো।"}
            </p>
            <Link
              href="/login"
              className="mt-2.5 inline-flex h-8 items-center rounded-lg bg-emerald-brand px-3.5 text-xs font-semibold text-white hover:bg-emerald-dark"
            >
              {locale === "en" ? "Sign in" : "লগইন করো"}
            </Link>
          </div>
        ) : displayed.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
            <CalendarClock className="mx-auto h-6 w-6 text-ink-muted/70" />
            <p className="mt-2">
              {tab === "upcoming"
                ? locale === "en"
                  ? "No upcoming bookings yet."
                  : "কোনো আসন্ন বুকিং নেই।"
                : locale === "en"
                ? "No past bookings found."
                : "কোনো পূর্বের বুকিং পাওয়া যায়নি।"}
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {displayed.map((b) => {
              const showPin = Boolean(visiblePins[b.id]);
              const canSkip =
                (b.status === "PENDING" || b.status === "ACCEPTED") &&
                !b.isExpired &&
                isTodayInDhakaClient(b.ride.departureAt);
              const routeName = locale === "en" ? b.ride.route.nameEn : b.ride.route.nameBn;

              return (
                <li
                  key={b.id}
                  className="rounded-xl border border-line bg-canvas p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-ink">{routeName}</span>
                        {statusBadge(b.status, b.isExpired, b.cancelType)}
                        {b.ride.isWomenOnly && (
                          <span className="rounded-full bg-purple-100 px-2 py-0.5 text-[10px] font-semibold text-purple-700">
                            {locale === "en" ? "Women-only" : "শুধুমাত্র নারী"}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-ink-secondary tabular-nums">
                        {locale === "en" ? "Host:" : "হোস্ট:"} {b.ride.host.name} ·{" "}
                        {new Date(b.ride.departureAt).toLocaleString(
                          locale === "en" ? "en-BD" : "bn-BD",
                          { dateStyle: "medium", timeStyle: "short" }
                        )}{" "}
                        · ৳{Math.round(b.maxSharePoisha / 100)}
                      </p>
                    </div>

                    {/* Boarding PIN status/toggle */}
                    {(b.status === "ACCEPTED" || b.hasBoardingPin) && (
                      <div className="flex items-center gap-1.5 rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs">
                        <KeyRound className="h-3.5 w-3.5 text-emerald-brand" />
                        <span className="font-semibold tabular-nums text-ink">
                          {showPin
                            ? locale === "en"
                              ? "Sent via alert"
                              : "নোটিফিকেশনে"
                            : "••••"}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setVisiblePins((prev) => ({
                              ...prev,
                              [b.id]: !prev[b.id],
                            }))
                          }
                          className="text-ink-muted hover:text-ink cursor-pointer"
                          aria-label={showPin ? "Hide PIN info" : "Show PIN info"}
                        >
                          {showPin ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
                    {canSkip && (
                      <button
                        type="button"
                        onClick={() => {
                          setSkipError(null);
                          setSkipTarget(b);
                        }}
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
                      >
                        <SkipForward className="h-3.5 w-3.5 text-amber-brand" />
                        <span>{locale === "en" ? "Skip Today" : "আজ যাব না"}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setReportError(null);
                        setReportTarget(b);
                        setReportDetails("");
                      }}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-semibold text-ink-secondary hover:bg-tint hover:text-ink cursor-pointer"
                    >
                      <Flag className="h-3.5 w-3.5" />
                      <span>{locale === "en" ? "Report" : "রিপোর্ট"}</span>
                    </button>

                    <button
                      type="button"
                      disabled={blockingUserId === b.ride.host.id}
                      onClick={() => handleSilentBlock(b)}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200 bg-surface px-3 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                    >
                      <ShieldBan className="h-3.5 w-3.5" />
                      <span>{locale === "en" ? "Block silently" : "নীরব ব্লক"}</span>
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Blocked Users List (H-13) */}
      {!unauth && blocks.length > 0 && (
        <div className="mt-5 border-t border-line pt-4">
          <h3 className="text-xs font-bold text-ink">
            {locale === "en"
              ? `Blocked members (${blocks.length})`
              : `ব্লক করা সদস্য (${blocks.length})`}
          </h3>
          <ul className="mt-2 space-y-2">
            {blocks.map((blk) => (
              <li
                key={blk.blockedId}
                className="flex items-center justify-between rounded-lg border border-line bg-canvas px-3 py-2 text-xs"
              >
                <span className="font-medium text-ink">{blk.blocked.name}</span>
                <button
                  type="button"
                  disabled={unblockingId === blk.blockedId}
                  onClick={() => handleUnblock(blk.blockedId)}
                  className="font-semibold text-emerald-brand hover:underline disabled:opacity-50 cursor-pointer"
                >
                  {locale === "en" ? "Unblock" : "ব্লক খোলো"}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Skip Today Confirmation */}
      {skipTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-xl">
            <h3 className="text-sm font-bold text-ink">
              {locale === "en" ? "Confirm Skip Today" : "Skip Today নিশ্চিত করো"}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
              {isLateSkip(skipTarget.ride.departureAt)
                ? locale === "en"
                  ? "This ride departs in less than 2 hours. Skipping now will release your seat and be recorded as a late cancellation."
                  : "রাইড ছাড়তে ২ ঘণ্টার কম সময় বাকি আছে। এখন বাতিল করলে আসন খালি হবে, তবে এটি লেট-ক্যানসেল হিসেবে গণ্য হবে।"
                : locale === "en"
                ? "Free cancellation window (more than 2 hours before departure). No late fee will be charged and your seat returns to the pool."
                : "রাইড ছাড়ার ২ ঘণ্টার বেশি সময় বাকি আছে। কোনো চার্জ ছাড়াই আজকের আসন বাতিল হবে।"}
            </p>
            {skipError && (
              <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{skipError}</span>
              </p>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setSkipError(null);
                  setSkipTarget(null);
                }}
                disabled={skipSubmitting}
                className="h-9 rounded-lg border border-line-strong px-4 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
              >
                {locale === "en" ? "Keep seat" : "থাকবে"}
              </button>
              <button
                type="button"
                onClick={handleConfirmSkip}
                disabled={skipSubmitting}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-amber-brand px-4 text-xs font-semibold text-white hover:opacity-90 disabled:opacity-50 cursor-pointer"
              >
                {skipSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{locale === "en" ? "Confirm Skip" : "বাতিল নিশ্চিত করো"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={handleSubmitReport}
            className="w-full max-w-md rounded-2xl border border-line bg-surface p-5 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-ink">
                {locale === "en" ? "Report ride issue" : "সমস্যা রিপোর্ট করো"}
              </h3>
              <button
                type="button"
                onClick={() => setReportTarget(null)}
                className="text-ink-muted hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              {locale === "en"
                ? `Reporting ${reportTarget.ride.host.name} on ${reportTarget.ride.route.nameEn}`
                : `${reportTarget.ride.route.nameBn} রাইডে ${reportTarget.ride.host.name} সম্পর্কে রিপোর্ট`}
            </p>
            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Category" : "রিপোর্টের ধরন"}
                </span>
                <select
                  value={reportCategory}
                  onChange={(e) => setReportCategory(e.target.value as ReportCategory)}
                  className="h-10 w-full rounded-lg border border-line-strong bg-canvas px-3 text-xs text-ink"
                >
                  {REPORT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {REPORT_CATEGORY_LABELS[cat][locale]}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-ink-secondary">
                  {locale === "en" ? "Details (optional)" : "বিস্তারিত (ঐচ্ছিক)"}
                </span>
                <textarea
                  rows={3}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  className="w-full rounded-lg border border-line-strong bg-canvas p-3 text-xs text-ink"
                  placeholder={
                    locale === "en"
                      ? "Share briefly what happened..."
                      : "কী ঘটেছিল সংক্ষেপে লেখো..."
                  }
                />
              </label>
            </div>
            {reportError && (
              <p className="mt-3 flex items-start gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{reportError}</span>
              </p>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setReportError(null);
                  setReportTarget(null);
                }}
                className="h-9 rounded-lg border border-line-strong px-4 text-xs font-semibold text-ink hover:bg-tint cursor-pointer"
              >
                {locale === "en" ? "Cancel" : "বাতিল"}
              </button>
              <button
                type="submit"
                disabled={reportSubmitting}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
              >
                {reportSubmitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>{locale === "en" ? "Submit report" : "রিপোর্ট পাঠাও"}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
