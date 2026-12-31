"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  KeyRound,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export function HostControlsPanel() {
  const { locale } = useLanguage();

  // Boarding PIN check-in (H-11)
  const [bookingId, setBookingId] = useState("");
  const [pin, setPin] = useState("");
  const [checkinLoading, setCheckinLoading] = useState(false);
  const [checkinMsg, setCheckinMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Cancel entire ride (H-05)
  const [rideId, setRideId] = useState("");
  const [cancelReason, setCancelReason] = useState("");
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelMsg, setCancelMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  // Women-only ride toggle (H-13)
  const [womenOnly, setWomenOnly] = useState(false);

  useEffect(() => {
    const onFillCheckin = (e: Event) => {
      const id = (e as CustomEvent<{ bookingId?: string }>).detail?.bookingId;
      if (id) setBookingId(id);
    };
    const onFillCancel = (e: Event) => {
      const id = (e as CustomEvent<{ rideId?: string }>).detail?.rideId;
      if (id) setRideId(id);
    };
    window.addEventListener("commutesync:fill-checkin", onFillCheckin);
    window.addEventListener("commutesync:fill-cancel-ride", onFillCancel);
    return () => {
      window.removeEventListener("commutesync:fill-checkin", onFillCheckin);
      window.removeEventListener("commutesync:fill-cancel-ride", onFillCancel);
    };
  }, []);

  const handleCheckin = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckinMsg(null);
    const cleanId = bookingId.trim();
    const cleanPin = pin.trim();
    if (!cleanId) {
      setCheckinMsg({
        type: "err",
        text: locale === "en" ? "Enter the passenger booking ID." : "যাত্রীর বুকিং ID দাও।",
      });
      return;
    }
    if (!/^\d{4}$/.test(cleanPin)) {
      setCheckinMsg({
        type: "err",
        text: locale === "en" ? "Enter a valid 4-digit PIN." : "৪ সংখ্যার সঠিক PIN দাও।",
      });
      return;
    }

    setCheckinLoading(true);
    try {
      const res = await fetch(`/api/bookings/${encodeURIComponent(cleanId)}/checkin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin: cleanPin }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      if (!res.ok) {
        setCheckinMsg({
          type: "err",
          text:
            data.error?.message ||
            (locale === "en" ? "PIN check-in failed." : "PIN চেক-ইন সফল হয়নি।"),
        });
        return;
      }
      setCheckinMsg({
        type: "ok",
        text:
          locale === "en"
            ? "Passenger checked in successfully!"
            : "যাত্রীর চেক-ইন সফলভাবে সম্পন্ন হয়েছে!",
      });
      setPin("");
    } catch {
      setCheckinMsg({
        type: "err",
        text: locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।",
      });
    } finally {
      setCheckinLoading(false);
    }
  };

  const handleCancelRide = async (e: React.FormEvent) => {
    e.preventDefault();
    setCancelMsg(null);
    const cleanRideId = rideId.trim();
    const cleanReason = cancelReason.trim();
    if (!cleanRideId || cleanReason.length < 3) {
      setCancelMsg({
        type: "err",
        text:
          locale === "en"
            ? "Ride ID and a clear reason (at least 3 characters) are required."
            : "রাইড ID এবং বাতিলের কারণ (কমপক্ষে ৩ অক্ষর) লেখা বাধ্যতামূলক।",
      });
      return;
    }

    setCancelLoading(true);
    try {
      const res = await fetch(`/api/rides/${encodeURIComponent(cleanRideId)}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason: cleanReason }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        notifiedPassengers?: number;
        error?: { message?: string };
      };
      if (!res.ok) {
        setCancelMsg({
          type: "err",
          text:
            data.error?.message ||
            (locale === "en" ? "Could not cancel ride." : "রাইড বাতিল করা যায়নি।"),
        });
        return;
      }
      setCancelMsg({
        type: "ok",
        text:
          locale === "en"
            ? `Ride cancelled. ${data.notifiedPassengers ?? 0} rider(s) notified with zero fee.`
            : `রাইড বাতিল হয়েছে। ${data.notifiedPassengers ?? 0} জন যাত্রীকে বিনা চার্জে জানানো হয়েছে।`,
      });
      setCancelReason("");
    } catch {
      setCancelMsg({
        type: "err",
        text: locale === "en" ? "Network error." : "নেটওয়ার্ক সমস্যা হয়েছে।",
      });
    } finally {
      setCancelLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <div>
        <h2 className="text-base font-bold text-ink">
          {locale === "en" ? "Host Trip & Safety Controls" : "হোস্ট ট্রিপ ও নিরাপত্তা কন্ট্রোল"}
        </h2>
        <p className="mt-0.5 text-xs text-ink-muted">
          {locale === "en"
            ? "Verify passengers at pickup with their 4-digit PIN, cancel rides with a reason, and manage women-only visibility."
            : "৪-সংখ্যার PIN দিয়ে যাত্রী চেক-ইন, কারণসহ রাইড বাতিল এবং শুধুমাত্র নারী-রাইড নীতি।"}
        </p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {/* Boarding PIN Check-in */}
        <form
          onSubmit={handleCheckin}
          className="rounded-xl border border-line bg-canvas p-4"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-emerald-brand" />
            <h3 className="text-xs font-bold text-ink">
              {locale === "en" ? "Boarding PIN Check-in" : "বোর্ডিং PIN চেক-ইন"}
            </h3>
          </div>
          <p className="mt-1 text-[11px] text-ink-muted">
            {locale === "en"
              ? "Opens 30 min before departure. 5 wrong attempts lock check-in for 10 min."
              : "রাইড ছাড়ার ৩০ মিনিট আগে চালু হয়। পরপর ৫ বার ভুল দিলে ১০ মিনিট বন্ধ থাকবে।"}
          </p>

          <div className="mt-3 space-y-2.5">
            <input
              type="text"
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value)}
              placeholder={locale === "en" ? "Booking ID" : "বুকিং ID"}
              className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-xs text-ink"
            />
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
              placeholder={locale === "en" ? "4-digit PIN" : "৪ সংখ্যার PIN"}
              className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm font-bold tracking-[0.25em] tabular-nums text-ink"
            />
            <button
              type="submit"
              disabled={checkinLoading}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-brand px-4 text-xs font-semibold text-white hover:bg-emerald-dark disabled:opacity-50 cursor-pointer"
            >
              {checkinLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{locale === "en" ? "Verify & Check in" : "যাচাই ও চেক-ইন"}</span>
            </button>
          </div>

          {checkinMsg && (
            <p
              className={`mt-2.5 flex items-start gap-1.5 text-xs font-medium ${
                checkinMsg.type === "ok" ? "text-emerald-dark" : "text-red-600"
              }`}
            >
              {checkinMsg.type === "ok" ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              )}
              <span>{checkinMsg.text}</span>
            </p>
          )}
        </form>

        {/* Cancel Entire Ride */}
        <form
          onSubmit={handleCancelRide}
          className="rounded-xl border border-line bg-canvas p-4"
        >
          <div className="flex items-center gap-2">
            <Ban className="h-4 w-4 text-red-600" />
            <h3 className="text-xs font-bold text-ink">
              {locale === "en" ? "Cancel Entire Ride" : "পুরো রাইড বাতিল করো"}
            </h3>
          </div>
          <p className="mt-1 text-[11px] text-ink-muted">
            {locale === "en"
              ? "All booked riders are notified immediately with zero late fee."
              : "সব বুক করা যাত্রীকে সাথে সাথে জানানো হবে এবং কোনো লেট-ফি কাটা হবে না।"}
          </p>

          <div className="mt-3 space-y-2.5">
            <input
              type="text"
              value={rideId}
              onChange={(e) => setRideId(e.target.value)}
              placeholder={locale === "en" ? "Ride ID" : "রাইড ID"}
              className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-xs text-ink"
            />
            <input
              type="text"
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder={
                locale === "en"
                  ? "Mandatory reason (e.g., car maintenance)"
                  : "বাধ্যতামূলক কারণ (যেমন: গাড়ির সমস্যা)"
              }
              className="h-9 w-full rounded-lg border border-line-strong bg-surface px-3 text-xs text-ink"
            />
            <button
              type="submit"
              disabled={cancelLoading}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-red-200 bg-red-600 px-4 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
            >
              {cancelLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>{locale === "en" ? "Cancel ride & notify riders" : "রাইড বাতিল ও নোটিশ পাঠাও"}</span>
            </button>
          </div>

          {cancelMsg && (
            <p
              className={`mt-2.5 flex items-start gap-1.5 text-xs font-medium ${
                cancelMsg.type === "ok" ? "text-emerald-dark" : "text-red-600"
              }`}
            >
              {cancelMsg.type === "ok" ? (
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              ) : (
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              )}
              <span>{cancelMsg.text}</span>
            </p>
          )}
        </form>
      </div>

      {/* Women-Only Policy Toggle */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-tint/60 p-4">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" />
          <div>
            <p className="text-xs font-bold text-ink">
              {locale === "en" ? "Women-only ride preference" : "শুধুমাত্র নারী-রাইড নীতি"}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-ink-secondary">
              {locale === "en"
                ? "When enabled for a published ride, only verified female riders can see or request seats. Gender changes require moderator approval."
                : "চালু থাকলে শুধুমাত্র ভেরিফায়েড নারী যাত্রীরা এই রাইড দেখতে ও আসনের অনুরোধ করতে পারবেন। জেন্ডার পরিবর্তন করতে মডারেটর অনুমোদন লাগে।"}
            </p>
          </div>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={womenOnly}
          onClick={() => setWomenOnly((v) => !v)}
          className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
            womenOnly ? "bg-emerald-brand" : "bg-line-strong"
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              womenOnly ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
    </section>
  );
}
