"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Receipt, CheckCircle2, AlertCircle } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatPoishaBDT } from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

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
                ? `চলতি মাস (${currentMonth}) প্রাক্কলিত হিসাব`
                : "চলতি মাসের প্রাক্কলিত হিসাব"
              : currentMonth
                ? `Current month (${currentMonth}) shown as estimated`
                : "Current month shown as estimated"}
          </p>
        </div>
      </div>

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
        <div className="divide-y divide-slate-100 text-xs">
          {settlements.map((s) => (
            <div key={`${s.month}-${s.payerId}-${s.hostId}`} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-semibold text-slate-900">{s.month}</span>
                <span className="ml-2 font-medium text-teal-700">
                  {formatPoishaBDT(s.amountPoisha, locale)}
                </span>
                <span className="ml-2 text-slate-500">
                  Due: {new Date(s.dueAt).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka" })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {s.paidAt ? (
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {locale === "bn" ? "পরিশোধিত" : "Paid"}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-700">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {locale === "bn" ? "বাকি" : "Unpaid"}
                  </span>
                )}

                {role === "PASSENGER" && !s.paidAt && (
                  <button
                    type="button"
                    onClick={() => handleAction("MARK_PAID", s)}
                    className="rounded-lg bg-teal-700 px-2.5 py-1 text-white font-medium hover:bg-teal-800"
                  >
                    {locale === "bn" ? "দিয়েছি" : "Mark Paid"}
                  </button>
                )}

                {role === "HOST" && s.paidAt && !s.confirmedAt && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleAction("CONFIRM_RECEIVED", s)}
                      className="rounded-lg bg-emerald-700 px-2.5 py-1 text-white font-medium hover:bg-emerald-800"
                    >
                      {locale === "bn" ? "পেয়েছি" : "Received"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAction("DISPUTE_NOT_RECEIVED", s)}
                      className="rounded-lg border border-rose-300 px-2.5 py-1 text-rose-700 font-medium hover:bg-rose-50"
                    >
                      {locale === "bn" ? "পাইনি" : "Not Received"}
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
});
