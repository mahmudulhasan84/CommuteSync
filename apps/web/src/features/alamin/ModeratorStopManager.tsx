"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MapPinned, Check, Ban, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface StopItem {
  id: string;
  code: string;
  nameEn: string;
  nameBn: string;
  lat: number | null;
  lng: number | null;
  isApproved: boolean;
}

export const ModeratorStopManager = React.memo(function ModeratorStopManager() {
  const { locale } = useLanguage();
  const [stops, setStops] = useState<StopItem[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const loadStops = useCallback(async () => {
    const res = await fetch("/api/stops?includePending=true", {
      headers: { "x-user-email": "moderator@buet.ac.bd" },
    });
    if (!res.ok) return;
    const data = await res.json();
    setStops(data.stops ?? []);
  }, []);

  useEffect(() => {
    void loadStops();
  }, [loadStops]);

  const toggleApprove = async (s: StopItem, approve: boolean) => {
    setMsg(null);
    const res = await fetch("/api/stops/manage", {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        "x-user-email": "moderator@buet.ac.bd",
      },
      body: JSON.stringify({ id: s.id, isApproved: approve }),
    });
    if (res.ok) {
      setMsg(
        approve
          ? locale === "bn"
            ? "স্টপ অনুমোদিত হয়েছে।"
            : "Stop approved."
          : locale === "bn"
            ? "স্টপ নিষ্ক্রিয় করা হয়েছে।"
            : "Stop disabled."
      );
      await loadStops();
    }
  };

  // P-029 Ranked Priority Queue: pending (approved=false) proposals rise to top
  const rankedStops = useMemo(
    () =>
      [...stops].sort((a, b) => {
        if (a.isApproved !== b.isApproved) return a.isApproved ? 1 : -1;
        return a.nameEn.localeCompare(b.nameEn);
      }),
    [stops]
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MapPinned className="h-4 w-4 text-teal-700" />
          <h3 className="text-base font-semibold text-slate-900">
            {locale === "bn"
              ? "স্টপ চাহিদা প্রাধান্য কিউ — A-09"
              : "Stop Priority Queue — A-09"}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
            <Sparkles className="h-2.5 w-2.5" /> P-029
          </span>
        </div>
        {msg && <span className="text-xs font-medium text-teal-700">{msg}</span>}
      </div>

      <div className="max-h-72 overflow-y-auto space-y-2 pr-1 text-xs">
        {rankedStops.map((s, idx) => (
          <div
            key={s.id}
            className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 transition ${
              !s.isApproved
                ? "border-amber-300 bg-amber-50/40"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-bold text-slate-900 shrink-0">#{idx + 1}</span>
              <div className="min-w-0">
                <span className="font-semibold text-slate-900 truncate">
                  {locale === "bn" ? s.nameBn : s.nameEn}
                </span>
                <span className="ml-2 text-[11px] font-mono text-slate-400">
                  ({s.code})
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                  s.isApproved
                    ? "bg-teal-50 text-teal-800"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                {s.isApproved
                  ? locale === "bn"
                    ? "অনুমোদিত"
                    : "Approved"
                  : locale === "bn"
                    ? "অপেক্ষমাণ (false)"
                    : "Pending (false)"}
              </span>

              {!s.isApproved ? (
                <button
                  type="button"
                  onClick={() => toggleApprove(s, true)}
                  className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-2.5 py-1 text-white font-semibold hover:bg-teal-800"
                >
                  <Check className="h-3 w-3" /> {locale === "bn" ? "অনুমোদন" : "Approve"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleApprove(s, false)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-slate-600 hover:bg-slate-50"
                >
                  <Ban className="h-3 w-3" /> {locale === "bn" ? "বন্ধ" : "Disable"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
});
