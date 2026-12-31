"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Users, Check, LogOut } from "lucide-react";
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
  const [fareTaka, setFareTaka] = useState(150);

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
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <Users className="h-4 w-4 text-teal-700" />
            {locale === "bn" ? "Demand Pool ও সিএনজি শেয়ার (A-11)" : "Demand Pool & CNG Share (A-11)"}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {locale === "bn"
              ? "সবাই রাজি (CONFIRMED) না হওয়া পর্যন্ত নাম ও ফোন নম্বর গোপন থাকে"
              : "Names & phone numbers stay hidden until all members confirm"}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-600">{locale === "bn" ? "সিএনজি ভাড়া (৳):" : "CNG Fare (৳):"}</span>
          <input
            type="number"
            min={30}
            value={fareTaka}
            onChange={(e) => setFareTaka(Number(e.target.value))}
            className="w-20 rounded-lg border border-slate-200 px-2 py-1"
          />
          <span className="text-teal-700 font-semibold">
            {locale === "bn"
              ? `জনপ্রতি ${formatPoishaBDT(fareSplit.perRiderPoisha, "bn")}`
              : `${formatPoishaBDT(fareSplit.perRiderPoisha, "en")}/person`}
          </span>
        </div>
      </div>

      {pools.length === 0 ? (
        <p className="text-xs text-slate-500">
          {locale === "bn" ? "এখনো কোনো সক্রিয় সিএনজি গ্রুপ নেই।" : "No active CNG demand pools yet."}
        </p>
      ) : (
        <div className="divide-y divide-slate-100 text-xs">
          {pools.map((p) => (
            <div key={p.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-medium text-slate-900">
                  {p.dateStr} • {p.timeHHmm} ({p.memberCount}/3)
                </span>
                <span className="ml-2 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[11px]">
                  {p.status}
                </span>
              </div>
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
                      body: JSON.stringify({ action: "ACCEPT", poolId: p.id }),
                    });
                    await loadPools();
                  }}
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-white"
                >
                  <Check className="h-3 w-3" /> {locale === "bn" ? "রাজি" : "Accept"}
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
                      body: JSON.stringify({ action: "LEAVE", poolId: p.id }),
                    });
                    await loadPools();
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-slate-600"
                >
                  <LogOut className="h-3 w-3" /> {locale === "bn" ? "বের হোন" : "Leave"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
});
