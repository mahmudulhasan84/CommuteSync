"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  CarFront,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { DashboardShell } from "@/components/DashboardShell";
import { CorridorMapSvg } from "@/components/CorridorMapSvg";
import { CORRIDORS } from "@/lib/data";
import { useLanguage } from "@/lib/language-context";
import { formatBDT, formatNumber, t } from "@/lib/i18n";
import { MahmudHostSlot } from "@/features/mahmud";
import { AlaminHostSlot } from "@/features/alamin";

interface HostBookingRow {
  id: string;
  rideId: string;
  fromSeq: number;
  toSeq: number;
  status: string;
  maxSharePoisha: number;
  passenger: { id: string; name: string; email: string; status: string };
  ride: {
    id: string;
    departureAt: string;
    status: string;
    isWomenOnly: boolean;
    route: { code: string; nameEn: string; nameBn: string };
  };
}

export default function HostDashboardPage() {
  const { locale } = useLanguage();
  const [requests, setRequests] = useState<HostBookingRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [unauth, setUnauth] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [actingId, setActingId] = useState<string | null>(null);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/bookings/host", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) {
        setUnauth(true);
        setRequests([]);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        bookings?: HostBookingRow[];
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Could not load booking requests." : "বুকিং অনুরোধ লোড করা যায়নি।")
        );
        return;
      }
      setUnauth(false);
      setRequests(data.bookings ?? []);
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const corridor = CORRIDORS[0]; // Uttara -> Motijheel
  const seatsTotal = 3;
  const acceptedCount = requests.filter(
    (r) => r.status === "ACCEPTED" || r.status === "CHECKED_IN"
  ).length;
  const filledSeats = Math.min(seatsTotal, acceptedCount);
  const monthlyPool = 16800;
  const riderContribution = Math.round((monthlyPool / (seatsTotal + 1)) * filledSeats);

  const handleDecision = async (id: string, action: "accept" | "reject") => {
    setActingId(id);
    setError(null);
    setNotice(null);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(id)}/${action}`, {
        method: "POST",
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setError(
          data.error?.message ||
            (locale === "en" ? "Action failed." : "অ্যাকশন সম্পন্ন হয়নি।")
        );
        return;
      }
      setNotice(
        action === "accept"
          ? locale === "en"
            ? "Seat approved. The boarding PIN was sent only to the passenger."
            : "আসন অনুমোদিত হয়েছে। বোর্ডিং PIN শুধুমাত্র যাত্রীর কাছে পাঠানো হয়েছে।"
          : locale === "en"
          ? "Booking request rejected."
          : "বুকিং অনুরোধ প্রত্যাখ্যান করা হয়েছে।"
      );
      await loadBookings();
      window.dispatchEvent(new CustomEvent("commutesync:rides-changed"));
    } catch {
      setError(locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।");
    } finally {
      setActingId(null);
    }
  };

  const todayDhaka = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
  }).format(new Date());
  const activeRideId =
    requests.find((r) => {
      if (r.ride.status !== "SCHEDULED" && r.ride.status !== "IN_PROGRESS") {
        return false;
      }
      const rideDay = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Dhaka",
      }).format(new Date(r.ride.departureAt));
      return rideDay === todayDhaka;
    })?.rideId ?? null;

  return (
    <DashboardShell
      title={locale === "en" ? "Ride host console" : "রাইড হোস্ট কনসোল"}
      subtitle={
        locale === "en"
          ? "Manage your recurring corridor seats, verify incoming peers, and track monthly fuel recovery."
          : "নিয়মিত রুটের আসন সংখ্যা, যাত্রীদের অনুরোধ ও মাসিক জ্বালানি খরচ আদায় পরিচালনা করো।"
      }
    >
      {/* KPI row */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Filled passenger seats" : "বুকড আসন সংখ্যা"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatNumber(filledSeats, locale)} / {formatNumber(seatsTotal, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <span className="text-xs font-medium text-ink-muted">
            {locale === "en" ? "Monthly route pool" : "মোট মাসিক রুট খরচ"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-ink tabular-nums">
            {formatBDT(monthlyPool, locale)}
          </p>
        </div>

        <div className="rounded-2xl border border-line bg-emerald-soft p-5">
          <span className="text-xs font-medium text-emerald-dark">
            {locale === "en" ? "Projected fuel recovery" : "যাত্রীদের থেকে প্রাপ্ত শেয়ার"}
          </span>
          <p className="mt-1.5 text-3xl font-bold text-emerald-dark tabular-nums">
            {formatBDT(riderContribution, locale)}
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Route overview */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-ink">
                {locale === "en" ? "Published recurring route" : "প্রকাশিত নিয়মিত রুট"}
              </h2>
              <p className="mt-0.5 text-xs text-ink-secondary">
                {t(corridor.name, locale)} · 07:45 AM
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-tint px-3 py-1.5 text-xs font-semibold text-ink">
              <CarFront className="h-3.5 w-3.5 text-emerald-brand" />
              {locale === "en" ? "Toyota Axio · White" : "টয়োটা অ্যাক্সিও · সাদা"}
            </span>
          </div>

          <div className="mt-4">
            <CorridorMapSvg
              corridor={corridor}
              pickupIndex={0}
              dropoffIndex={6}
              locale={locale}
              compact
            />
          </div>

          {/* Seat Inventory Visual */}
          <div className="mt-5">
            <span className="block text-xs font-semibold text-ink-secondary">
              {locale === "en" ? "Vehicle seat layout" : "গাড়ির আসন অবস্থা"}
            </span>
            <div className="mt-2.5 grid grid-cols-4 gap-2.5">
              <div className="rounded-xl border border-ink bg-ink p-3 text-center text-xs font-semibold text-white">
                {locale === "en" ? "Host (You)" : "হোস্ট (তুমি)"}
              </div>
              {Array.from({ length: seatsTotal }).map((_, idx) => {
                const filled = idx < filledSeats;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3 text-center text-xs font-semibold ${
                      filled
                        ? "border-emerald-brand bg-emerald-soft text-emerald-dark"
                        : "border-dashed border-line-strong bg-canvas text-ink-muted"
                    }`}
                  >
                    {filled
                      ? locale === "en"
                        ? "Reserved"
                        : "বুকড"
                      : locale === "en"
                      ? "Open seat"
                      : "ফাঁকা আসন"}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live Join Requests */}
        <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-teal-brand" />
            <h2 className="text-base font-bold text-ink">
              {locale === "en" ? "Verified rider requests" : "ভেরিফায়েড যাত্রীর অনুরোধ"}
            </h2>
          </div>

          {notice && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-emerald-brand/30 bg-emerald-soft px-3 py-2 text-xs font-medium text-emerald-dark">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {error && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mt-4 space-y-3">
            {loading ? (
              <div className="flex items-center gap-2 py-6 text-xs text-ink-muted">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{locale === "en" ? "Loading requests..." : "অনুরোধ লোড হচ্ছে..."}</span>
              </div>
            ) : unauth ? (
              <div className="rounded-xl border border-line bg-canvas p-4 text-xs text-ink-secondary">
                <p>
                  {locale === "en"
                    ? "Sign in with your verified Host account to manage incoming seat requests."
                    : "যাত্রীদের সিট অনুরোধ দেখতে ও অনুমোদন করতে হোস্ট অ্যাকাউন্টে লগইন করো।"}
                </p>
                <Link
                  href="/login"
                  className="mt-3 inline-flex h-8 items-center rounded-lg bg-emerald-brand px-3.5 text-xs font-semibold text-white hover:bg-emerald-dark"
                >
                  {locale === "en" ? "Sign in" : "লগইন করো"}
                </Link>
              </div>
            ) : requests.length === 0 ? (
              <div className="rounded-xl border border-dashed border-line bg-canvas p-6 text-center text-xs text-ink-muted">
                {locale === "en"
                  ? "No incoming booking requests right now."
                  : "এই মুহূর্তে কোনো নতুন বুকিং অনুরোধ নেই।"}
              </div>
            ) : (
              requests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-line bg-canvas p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-sm font-bold text-ink">
                        {req.passenger.name}
                      </span>
                      <span className="mt-0.5 flex items-center gap-1 text-xs text-emerald-dark">
                        <ShieldCheck className="h-3 w-3" />
                        {req.passenger.email}
                      </span>
                    </div>
                    <span className="rounded-full bg-tint px-2 py-0.5 text-[10px] font-semibold text-ink-secondary">
                      {req.status}
                    </span>
                  </div>

                  <p className="mt-2 text-xs text-ink-secondary tabular-nums">
                    {locale === "en" ? req.ride.route.nameEn : req.ride.route.nameBn} · Stop #
                    {req.fromSeq} → #{req.toSeq}
                  </p>
                  <p className="mt-1 flex items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
                    <span className="truncate">Booking ID: {req.id}</span>
                    {req.status === "ACCEPTED" && (
                      <button
                        type="button"
                        onClick={() =>
                          window.dispatchEvent(
                            new CustomEvent("commutesync:fill-checkin", {
                              detail: { bookingId: req.id },
                            })
                          )
                        }
                        className="shrink-0 font-sans font-semibold text-emerald-700 hover:underline cursor-pointer"
                      >
                        {locale === "en" ? "Use in Check-in" : "চেক-ইনে ব্যবহার"}
                      </button>
                    )}
                  </p>

                  {req.status === "PENDING" ? (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        disabled={actingId === req.id}
                        onClick={() => handleDecision(req.id, "accept")}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-brand text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>{locale === "en" ? "Approve seat" : "অনুমোদন"}</span>
                      </button>
                      <button
                        type="button"
                        disabled={actingId === req.id}
                        onClick={() => handleDecision(req.id, "reject")}
                        className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-lg border border-line-strong bg-surface text-xs font-semibold text-ink-secondary hover:text-ink disabled:opacity-50 cursor-pointer"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        <span>{locale === "en" ? "Decline" : "বাতিল"}</span>
                      </button>
                    </div>
                  ) : (
                    <div
                      className={`mt-3 rounded-lg px-2.5 py-1.5 text-center text-xs font-semibold ${
                        req.status === "ACCEPTED" || req.status === "CHECKED_IN"
                          ? "bg-emerald-soft text-emerald-dark"
                          : "bg-tint text-ink-muted"
                      }`}
                    >
                      {req.status === "ACCEPTED"
                        ? locale === "en"
                          ? "Seat approved (PIN sent to passenger)"
                          : "আসন অনুমোদিত (PIN যাত্রীকে পাঠানো হয়েছে)"
                        : req.status}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {!loading && !unauth && (
        <>
          <MahmudHostSlot activeRideId={activeRideId} />
          <AlaminHostSlot />
        </>
      )}
    </DashboardShell>
  );
}
