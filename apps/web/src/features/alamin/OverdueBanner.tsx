"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  CarFront,
  CheckCircle2,
  Lock,
  ShieldAlert,
  Unlock,
  XCircle,
} from "lucide-react";
import { formatPoishaBDT } from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

interface UnpaidSettlement {
  month: string;
  payerId: string;
  hostId: string;
  amountPoisha: number;
  paidAt: string | null;
}

/**
 * A-07 (A7-101, A7-201, A7-301): Overdue Lock, 1-Tap Instant Unlock & Always-Open Safety Trio.
 */
export const OverdueBanner = React.memo(function OverdueBanner() {
  const { locale } = useLanguage();
  const [overdue, setOverdue] = useState(false);
  const [amountPoisha, setAmountPoisha] = useState(0);
  const [unpaidSettlement, setUnpaidSettlement] = useState<UnpaidSettlement | null>(null);
  const [unlocking, setUnlocking] = useState(false);
  const [unlockMsg, setUnlockMsg] = useState<string | null>(null);

  const loadStatus = useCallback(async () => {
    try {
      const [ovRes, stRes] = await Promise.all([
        fetch("/api/overdue", { headers: { "x-user-email": "passenger@bracbank.com" } }),
        fetch("/api/statements", { headers: { "x-user-email": "passenger@bracbank.com" } }),
      ]);
      if (ovRes.ok) {
        const data = await ovRes.json();
        setOverdue(Boolean(data.overdue));
        setAmountPoisha(Number(data.overdueAmountPoisha ?? 0));
      }
      if (stRes.ok) {
        const stData = await stRes.json();
        const firstUnpaid = (stData.settlements ?? []).find(
          (s: UnpaidSettlement) => !s.paidAt
        );
        setUnpaidSettlement(firstUnpaid ?? null);
      }
    } catch {
      // Ignore transient load error
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const handleInstantUnlock = async () => {
    if (!unpaidSettlement) {
      setUnlockMsg(
        locale === "bn"
          ? "নিচের মাসিক হিসাব থেকে বকেয়া Settlement-এ 'দিয়েছি' চাপুন।"
          : "Click 'Mark Paid' on your overdue settlement in Monthly Statements below."
      );
      return;
    }
    setUnlocking(true);
    setUnlockMsg(null);
    try {
      const res = await fetch("/api/statements", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-user-email": "passenger@bracbank.com",
        },
        body: JSON.stringify({
          action: "MARK_PAID",
          month: unpaidSettlement.month,
          payerId: unpaidSettlement.payerId,
          hostId: unpaidSettlement.hostId,
        }),
      });
      if (res.ok) {
        setUnlockMsg(
          locale === "bn"
            ? "পেমেন্ট চিহ্নিত হয়েছে — নতুন বুকিং ও ওয়েটলিস্ট সাথে সাথে চালু হয়েছে ✓"
            : "Payment marked — new bookings & waitlist unlocked immediately ✓"
        );
        await loadStatus();
      }
    } finally {
      setUnlocking(false);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          {overdue ? (
            <Lock className="h-4 w-4 text-rose-600" />
          ) : (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          )}
          <span>
            {locale === "bn" ? "বকেয়া ও সংযোগ স্ট্যাটাস (A-07)" : "Overdue & Access Status (A-07)"}
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-semibold text-teal-800">
          A7-101 · A7-201 · A7-301
        </span>
      </div>

      {/* A7-101: Overdue Lock Banner + ACCEPTED Safe */}
      {overdue ? (
        <div className="rounded-xl border border-rose-300 bg-rose-50/70 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-rose-900">
            <AlertTriangle className="h-4 w-4 text-rose-700 shrink-0" />
            <span>
              {locale === "bn" ? (
                <>
                  <b>বকেয়া রয়েছে ({formatPoishaBDT(amountPoisha, "bn")}):</b> নতুন বুকিং ও ওয়েটলিস্ট বন্ধ আছে; তবে আপনার আগের <b>ACCEPTED</b> বুকিং সচল থাকবে।
                </>
              ) : (
                <>
                  <b>Overdue ({formatPoishaBDT(amountPoisha, "en")}):</b> New bookings &amp; waitlist are locked; existing <b>ACCEPTED</b> bookings remain active.
                </>
              )}
            </span>
          </div>
          <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-semibold">
            ACCEPTED Safe ✓
          </span>
        </div>
      ) : (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2 text-emerald-900">
          <span>
            {locale === "bn"
              ? "কোনো বকেয়া নেই — নতুন বুকিং, ওয়েটলিস্ট এবং সব রাইড সুবিধা চালু রয়েছে।"
              : "No overdue balance — new bookings, waitlist, and all ride features are open."}
          </span>
          <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[11px] font-semibold">
            Account Active ✓
          </span>
        </div>
      )}

      {/* A7-201: Interactive 'দিয়েছি' -> Instant Unlock */}
      {overdue && (
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {overdue ? (
              <Lock className="h-4 w-4 text-rose-600" />
            ) : (
              <Unlock className="h-4 w-4 text-emerald-600" />
            )}
            <span>
              Status:{" "}
              <b className="text-rose-700">
                {locale === "bn"
                  ? `বকেয়া লকড (${formatPoishaBDT(amountPoisha, "bn")})`
                  : `Overdue Locked (${formatPoishaBDT(amountPoisha, "en")})`}
              </b>
            </span>
          </div>
          <button
            type="button"
            disabled={unlocking}
            onClick={handleInstantUnlock}
            className="rounded-lg bg-teal-700 px-3 py-1.5 font-semibold text-white hover:bg-teal-800 disabled:opacity-60 transition"
          >
            {unlocking
              ? locale === "bn" ? "আনলক হচ্ছে..." : "Unlocking..."
              : locale === "bn" ? "দিয়েছি (Unlock Now)" : "Mark Paid (Unlock Now)"}
          </button>
        </div>
      )}

      {unlockMsg && <div className="text-xs font-medium text-teal-700">{unlockMsg}</div>}

      {/* A7-301: Always-Open Safety & Host Trio */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 flex items-center gap-2">
          <CarFront className="h-4 w-4 text-emerald-700 shrink-0" />
          <div>
            <b>{locale === "bn" ? "Host রাইড দেওয়া" : "Host Rides"}</b>
            <div className="text-emerald-800 text-[11px]">
              {locale === "bn" ? "বকেয়া থাকলেও সচল ✓" : "Active even if overdue ✓"}
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-emerald-700 shrink-0" />
          <div>
            <b>{locale === "bn" ? "SOS এলার্ট" : "SOS Alert"}</b>
            <div className="text-emerald-800 text-[11px]">
              {locale === "bn" ? "সবসময় সচল ✓" : "Always active ✓"}
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-2.5 flex items-center gap-2">
          <XCircle className="h-4 w-4 text-emerald-700 shrink-0" />
          <div>
            <b>{locale === "bn" ? "রাইড বাতিল" : "Cancel Ride"}</b>
            <div className="text-emerald-800 text-[11px]">
              {locale === "bn" ? "সবসময় সচল ✓" : "Always active ✓"}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
});
