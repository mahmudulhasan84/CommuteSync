"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Receipt, CheckCircle2, AlertCircle } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatPoishaBDT } from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

interface StatementRow {
  id: string;
  month: string;
  totalPayablePoisha: number;
  totalReceivablePoisha: number;
  issuedAt: string;
}

interface SettlementItem {
  month: string;
  payerId: string;
  hostId: string;
  amountPoisha: number;
  dueAt: string;
  paidAt: string | null;
  confirmedAt: string | null;
}

export const MonthlyStatementPanel = React.memo(function MonthlyStatementPanel({
  role,
}: {
  role: "PASSENGER" | "HOST";
}) {
  const { locale } = useLanguage();
  const [currentMonth, setCurrentMonth] = useState("");
  const [estimatedPayable, setEstimatedPayable] = useState(0);
  const [estimatedReceivable, setEstimatedReceivable] = useState(0);
  const [statements, setStatements] = useState<StatementRow[]>([]);
  const [settlements, setSettlements] = useState<SettlementItem[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const email = role === "HOST" ? "tanvir@bracbank.com" : "passenger@bracbank.com";

  const loadStatements = useCallback(async () => {
    const res = await fetch("/api/statements", {
      headers: { "x-user-email": email },
    });
    if (!res.ok) return;
    const data = await res.json();
    setCurrentMonth(data.currentMonth ?? "");
    setEstimatedPayable(data.estimatedCurrentMonth?.totalPayablePoisha ?? 0);
    setEstimatedReceivable(data.estimatedCurrentMonth?.totalReceivablePoisha ?? 0);
    setStatements(data.statements ?? []);
    setSettlements(data.settlements ?? []);
  }, [email]);

  useEffect(() => {
    void loadStatements();
  }, [loadStatements]);

  const handleAction = async (
    action: "MARK_PAID" | "CONFIRM_RECEIVED" | "DISPUTE_NOT_RECEIVED",
    s: SettlementItem
  ) => {
    setStatusMsg(null);
    const res = await fetch("/api/statements", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-user-email": email,
      },
      body: JSON.stringify({
        action,
        month: s.month,
        payerId: s.payerId,
        hostId: s.hostId,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusMsg(data.error?.message ?? "আপডেট করা যায়নি।");
      return;
    }
    setStatusMsg(locale === "bn" ? "হিসাব আপডেট হয়েছে।" : "Settlement updated.");
    await loadStatements();
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/70 via-white to-violet-50/60 p-5 shadow-sm space-y-4 backdrop-blur"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Receipt className="h-4 w-4 text-teal-700" />
            {locale === "bn" ? "মাসিক হিসাব ও পরিশোধ (A-06)" : "Monthly Statement & Settlements (A-06)"}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {locale === "bn"
              ? currentMonth
                ? `চলতি মাস (${currentMonth}) প্রাক্কলিত হিসাব · সমাপ্ত মাস অফিশিয়াল স্টেটমেন্ট`
                : "চলতি মাসের প্রাক্কলিত হিসাব"
              : currentMonth
                ? `Current month (${currentMonth}) shown as estimated · Closed months official`
                : "Current month shown as estimated"}
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-semibold text-teal-800">
          A-06 · A6-101 · A6-201 · A6-301
        </span>
      </div>

      {/* A6-101: Closed vs প্রাক্কলিত Split Card */}
      {(() => {
        const latestClosed = statements[0];
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-3.5 space-y-1.5">
              <div className="flex items-center justify-between font-bold text-teal-900">
                <span>
                  {latestClosed
                    ? `${latestClosed.month} (${locale === "bn" ? "সমাপ্ত মাস" : "Closed Month"})`
                    : locale === "bn"
                      ? "সর্বশেষ সমাপ্ত মাস"
                      : "Latest Closed Month"}
                </span>
                <span className="rounded-full bg-teal-700 text-white px-2 py-0.5 text-[10px]">
                  Issued
                </span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>{locale === "bn" ? "দেয় (Payable):" : "Payable:"}</span>
                <b>{formatPoishaBDT(latestClosed?.totalPayablePoisha ?? 0, locale)}</b>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>{locale === "bn" ? "প্রাপ্য (Receivable):" : "Receivable:"}</span>
                <b>{formatPoishaBDT(latestClosed?.totalReceivablePoisha ?? 0, locale)}</b>
              </div>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3.5 space-y-1.5">
              <div className="flex items-center justify-between font-bold text-amber-900">
                <span>
                  {currentMonth || "Current"} ({locale === "bn" ? "চলতি মাস" : "Current Month"})
                </span>
                <span className="rounded-full bg-amber-600 text-white px-2 py-0.5 text-[10px]">
                  {locale === "bn" ? "প্রাক্কলিত" : "Estimated"}
                </span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>{locale === "bn" ? "আনুমানিক দেয়:" : "Est. Payable:"}</span>
                <b>{formatPoishaBDT(estimatedPayable, locale)}</b>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>{locale === "bn" ? "আনুমানিক প্রাপ্য:" : "Est. Receivable:"}</span>
                <b>{formatPoishaBDT(estimatedReceivable, locale)}</b>
              </div>
            </div>
          </div>
        );
      })()}

      {/* S-044 Frosted Bento KPIs + Recharts Monthly Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <div className="lg:col-span-6 grid grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3">
            <div className="text-[11px] text-slate-500">
              {role === "HOST"
                ? locale === "bn" ? "প্রাক্কলিত প্রাপ্য" : "Est. Receivable"
                : locale === "bn" ? "প্রাক্কলিত দেয়" : "Est. Payable"}
            </div>
            <div className="text-base font-bold text-slate-900 mt-1">
              {formatPoishaBDT(role === "HOST" ? estimatedReceivable : estimatedPayable, locale)}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white/80 p-3">
            <div className="text-[11px] text-slate-500">
              {locale === "bn" ? "মোট Settlement" : "Settlements"}
            </div>
            <div className="text-base font-bold text-amber-600 mt-1">
              {settlements.length}
            </div>
          </div>
          <div className="rounded-xl border border-teal-500/40 bg-white/90 p-3">
            <div className="text-[11px] text-teal-700 font-semibold">
              {locale === "bn" ? "চলতি মাস" : "Active Month"}
            </div>
            <div className="text-base font-bold text-teal-900 mt-1">
              {currentMonth || "—"}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 h-32 rounded-xl border border-slate-200/70 bg-white/80 p-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={[
                {
                  name: currentMonth || "Current",
                  taka: Math.round((role === "HOST" ? estimatedReceivable : estimatedPayable) / 100),
                },
                ...settlements.slice(0, 3).map((s) => ({
                  name: s.month,
                  taka: Math.round(s.amountPoisha / 100),
                })),
              ]}
              margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
            >
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="taka" fill="#0f766e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {statusMsg && (
        <div className="text-xs text-teal-700 font-medium">{statusMsg}</div>
      )}

      {settlements.length === 0 ? (
        <p className="text-xs text-slate-500">
          {locale === "bn"
            ? "বিগত মাসের কোনো চূড়ান্ত Settlement এখনো ইস্যু হয়নি।"
            : "No finalized past-month settlements issued yet."}
        </p>
      ) : (
        <div className="space-y-2 text-xs">
          {settlements.map((s) => {
            const stateLabel = s.confirmedAt
              ? locale === "bn"
                ? "নিশ্চিত (Confirmed)"
                : "CONFIRMED"
              : s.paidAt
                ? locale === "bn"
                  ? "পরিশোধিত (Paid)"
                  : "PAID"
                : locale === "bn"
                  ? "বাকি (Unpaid)"
                  : "UNPAID";
            return (
              <div
                key={`${s.month}-${s.payerId}-${s.hostId}`}
                className="rounded-xl border border-slate-200 bg-white/90 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2"
              >
                {/* A6-201: Pair Settlement + 7-Day Due Pill */}
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900">{s.month}</span>
                    <span className="font-bold text-teal-700">
                      {formatPoishaBDT(s.amountPoisha, locale)}
                    </span>
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                      Due: {new Date(s.dueAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" })} (+7 দিন)
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    1 Pair Settlement · Unique ({s.month} · {s.payerId.slice(0, 6)} → {s.hostId.slice(0, 6)}) ·{" "}
                    <span className={s.confirmedAt ? "text-emerald-700 font-semibold" : s.paidAt ? "text-teal-700 font-semibold" : "text-amber-700 font-semibold"}>
                      {stateLabel}
                    </span>
                  </div>
                </div>

                {/* A6-301: Interactive দিয়েছি / পেয়েছি / পাইনি Action Pills */}
                <div className="flex items-center gap-1.5">
                  {s.confirmedAt ? (
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {locale === "bn" ? "পেয়েছি নিশ্চিত" : "Confirmed"}
                    </span>
                  ) : s.paidAt ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {locale === "bn" ? "পরিশোধিত" : "Paid"}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 font-medium">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {locale === "bn" ? "বাকি" : "Unpaid"}
                    </span>
                  )}

                  {role === "PASSENGER" && !s.paidAt && (
                    <button
                      type="button"
                      onClick={() => handleAction("MARK_PAID", s)}
                      className="rounded-lg bg-teal-700 px-2.5 py-1 text-white font-semibold hover:bg-teal-800 transition"
                    >
                      {locale === "bn" ? "দিয়েছি" : "Mark Paid"}
                    </button>
                  )}

                  {role === "HOST" && s.paidAt && !s.confirmedAt && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleAction("CONFIRM_RECEIVED", s)}
                        className="rounded-lg bg-emerald-600 px-2.5 py-1 text-white font-semibold hover:bg-emerald-700 transition"
                      >
                        {locale === "bn" ? "পেয়েছি" : "Received"}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAction("DISPUTE_NOT_RECEIVED", s)}
                        className="rounded-lg bg-rose-600 px-2.5 py-1 text-white font-semibold hover:bg-rose-700 transition"
                      >
                        {locale === "bn" ? "পাইনি" : "Not Received"}
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.section>
  );
});
