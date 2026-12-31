"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Users, Check, LogOut, Sparkles, Phone } from "lucide-react";
import { formatPoishaBDT, splitCngFareEqual, takaToPoisha } from "@commutesync/core";
import { useLanguage } from "@/lib/language-context";

interface PoolItem {
  id: string;
  dateStr: string;
  timeHHmm: string;
  status: string;
  memberCount: number;
  members: Array<{ userId: string; name: string | null; phone: string | null }>;
}

export const DemandPoolPanel = React.memo(function DemandPoolPanel() {
  const { locale } = useLanguage();
  const [pools, setPools] = useState<PoolItem[]>([]);
  const [fareTaka, setFareTaka] = useState(200);

  const loadPools = useCallback(async () => {
    const res = await fetch("/api/demand-pools", {
      headers: { "x-user-email": "passenger@bracbank.com" },
    });
    if (!res.ok) return;
    const data = await res.json();
    setPools(data.pools ?? []);
  }, []);

  useEffect(() => {
    void loadPools();
  }, [loadPools]);

  const fareSplit = useMemo(
    () => splitCngFareEqual(takaToPoisha(fareTaka), 3),
    [fareTaka]
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Users className="h-4 w-4 text-teal-700" />
              {locale === "bn" ? "Demand Pool ও সিএনজি শেয়ার (A-11)" : "Demand Pool & CNG Share (A-11)"}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
              <Sparkles className="h-2.5 w-2.5" /> D-008 · D-011 · D-030 · D-032
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {locale === "bn"
              ? "সবাই রাজি (CONFIRMED) না হওয়া পর্যন্ত নাম ও ফোন নম্বর গোপন থাকে"
              : "Names & phone numbers stay hidden until all members confirm"}
          </p>
        </div>

        {/* D-008 CNG Interest Pulse Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-teal-300 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">
          <span className="h-2 w-2 rounded-full bg-teal-600 animate-ping" />
          <span>
            {locale === "bn"
              ? `${pools.length}টি সক্রিয় ±১৫মি সিএনজি পুল`
              : `${pools.length} active ±15m CNG pools`}
          </span>
        </div>
      </div>

      {/* D-032 Equal Split + Remainder-to-Payer */}
      <div className="rounded-xl border border-slate-200 p-3.5 space-y-2.5 text-xs bg-slate-50/50">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">
              {locale === "bn" ? "আসল সিএনজি ভাড়া (৳):" : "Actual CNG Fare (৳):"}
            </span>
            <input
              type="number"
              min={30}
              value={fareTaka}
              onChange={(e) => setFareTaka(Math.max(30, Number(e.target.value)))}
              className="w-20 rounded-lg border border-slate-200 bg-white px-2 py-1 font-bold"
            />
          </div>
          <span className="text-[11px] font-semibold text-teal-800">
            {locale === "bn"
              ? "বাকি টাকা/পয়সা পেয়ারের · মাসিক লেজারে যাবে না"
              : "Remainder → Payer · Not added to monthly ledger"}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-lg bg-teal-50 border border-teal-200 p-2">
            <div className="font-bold text-slate-900">Payer</div>
            <div className="font-semibold text-teal-800">
              {formatPoishaBDT(fareSplit.payerPoisha, locale)}
            </div>
          </div>
          <div className="rounded-lg bg-white border border-slate-200 p-2">
            <div className="font-bold text-slate-900">Rider 2</div>
            <div>{formatPoishaBDT(fareSplit.perRiderPoisha, locale)}</div>
          </div>
          <div className="rounded-lg bg-white border border-slate-200 p-2">
            <div className="font-bold text-slate-900">Rider 3</div>
            <div>{formatPoishaBDT(fareSplit.perRiderPoisha, locale)}</div>
          </div>
        </div>
      </div>

      {pools.length === 0 ? (
        <p className="text-xs text-slate-500">
          {locale === "bn" ? "এখনো কোনো সক্রিয় সিএনজি গ্রুপ নেই।" : "No active CNG demand pools yet."}
        </p>
      ) : (
        <div className="space-y-2.5 text-xs">
          {pools.map((p) => {
            const isRevealed = p.status === "ACTIVE" || p.status === "CONFIRMED";
            return (
              <div
                key={p.id}
                className="rounded-xl border border-slate-200 p-3 flex flex-wrap items-center justify-between gap-3"
              >
                {/* D-011 Progressive Seat-Dot Rail */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[0, 1, 2].map((slotIdx) => (
                        <span
                          key={slotIdx}
                          className={`h-2.5 w-2.5 rounded-full ${
                            slotIdx < p.memberCount
                              ? "bg-teal-700"
                              : "border border-dashed border-slate-400"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-semibold text-slate-900">
                      {p.dateStr} • {p.timeHHmm} ({p.memberCount}/3)
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px] font-medium">
                      {p.status}
                    </span>
                  </div>

                  {isRevealed ? (
                    <div className="flex flex-wrap gap-2 text-[11px] text-emerald-800">
                      {p.members.map((m) => (
                        <span
                          key={m.userId}
                          className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5"
                        >
                          <Phone className="h-3 w-3" />
                          {m.name ?? "Member"} {m.phone ? `(${m.phone})` : ""}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-500">
                      {locale === "bn"
                        ? "সবাই রাজি না হওয়া পর্যন্ত নাম ও ফোন গোপন আছে"
                        : "Verified commuters · Names & phones hidden until all accept"}
                    </div>
                  )}
                </div>

                {/* D-030 Compact Leave / Accept Bar */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/demand-pools", {
                        method: "PATCH",
                        headers: {
                          "content-type": "application/json",
                          "x-user-email": "passenger@bracbank.com",
                        },
                        body: JSON.stringify({ action: "LEAVE", poolId: p.id }),
                      });
                      await loadPools();
                    }}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <LogOut className="h-3 w-3" /> {locale === "bn" ? "বের হোন" : "Leave"}
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await fetch("/api/demand-pools", {
                        method: "PATCH",
                        headers: {
                          "content-type": "application/json",
                          "x-user-email": "passenger@bracbank.com",
                        },
                        body: JSON.stringify({ action: "ACCEPT", poolId: p.id }),
                      });
                      await loadPools();
                    }}
                    className="inline-flex items-center gap-1 rounded-xl bg-teal-700 px-3.5 py-1.5 font-bold text-white hover:bg-teal-800"
                  >
                    <Check className="h-3 w-3" /> {locale === "bn" ? "রাজি" : "Accept"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </motion.section>
  );
});
