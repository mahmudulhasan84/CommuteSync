"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Server, RefreshCw, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface JobLogItem {
  id: string;
  name: string;
  state: string;
  retryCount: number;
  createdAt: string;
  errorReason: string | null;
}

export const ModeratorWorkerMonitor = React.memo(function ModeratorWorkerMonitor() {
  const { locale } = useLanguage();
  const [healthy, setHealthy] = useState(false);
  const [jobs, setJobs] = useState<JobLogItem[]>([]);
  const [demoMonth, setDemoMonth] = useState("2026-11");
  const [cronMsg, setCronMsg] = useState<string | null>(null);

  const loadJobs = useCallback(async () => {
    const res = await fetch("/api/worker/jobs", {
      headers: { "x-user-email": "moderator@buet.ac.bd" },
    });
    if (!res.ok) return;
    const data = await res.json();
    setHealthy(Boolean(data.workerHealthy));
    setJobs(data.jobs ?? []);
  }, []);

  useEffect(() => {
    void loadJobs();
  }, [loadJobs]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Server className="h-4 w-4 text-teal-700" />
          <h3 className="text-base font-semibold text-slate-900">
            {locale === "bn" ? "Worker জব পাইপলাইন (শেষ ২০টি) — A-08" : "Worker Job Pipeline (Last 20) — A-08"}
          </h3>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
            <Sparkles className="h-2.5 w-2.5" /> W-031
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
              healthy
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : "bg-amber-50 text-amber-700 border border-amber-200"
            }`}
          >
            {healthy ? "Worker Online" : "Worker Asleep"}
          </span>
          <button
            type="button"
            onClick={() => void loadJobs()}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3 w-3" />
            {locale === "bn" ? "রিফ্রেশ" : "Refresh"}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 border border-slate-200 px-3 py-2 text-xs">
        <span className="font-medium text-slate-700">
          {locale === "bn" ? "ডেমো মাসিক স্টেটমেন্ট (A-06):" : "Demo Monthly Statement (A-06):"}
        </span>
        <input
          type="month"
          value={demoMonth}
          onChange={(e) => setDemoMonth(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-2 py-1"
        />
        <button
          type="button"
          onClick={async () => {
            setCronMsg(null);
            const res = await fetch("/api/statements/cron", {
              method: "POST",
              headers: {
                "content-type": "application/json",
                "x-user-email": "moderator@buet.ac.bd",
              },
              body: JSON.stringify({ month: demoMonth }),
            });
            const data = await res.json();
            if (res.ok) {
              setCronMsg(
                locale === "bn"
                  ? `${data.queuedMonth} মাসের স্টেটমেন্ট জব কিউ হয়েছে।`
                  : `Statement job queued for ${data.queuedMonth}.`
              );
              await loadJobs();
            } else {
              setCronMsg(
                data.error?.message ??
                  (locale === "bn" ? "চালানো যায়নি।" : "Failed to queue statement job.")
              );
            }
          }}
          className="rounded-lg bg-teal-700 px-2.5 py-1 font-medium text-white hover:bg-teal-800"
        >
          {locale === "bn" ? "হিসাব চালান" : "Run Month"}
        </button>
        {cronMsg && <span className="text-teal-700 font-medium">{cronMsg}</span>}
      </div>

      {/* W-031 Horizontal 4-Stage Pipeline */}
      <div className="flex items-center justify-between gap-2 text-xs">
        {[
          { label: "Created", count: jobs.filter((j) => j.state === "created").length },
          { label: "Active", count: jobs.filter((j) => j.state === "active").length },
          { label: "Retried", count: jobs.reduce((sum, j) => sum + j.retryCount, 0) },
          { label: "Completed", count: jobs.filter((j) => j.state === "completed").length },
        ].map((stage, idx) => (
          <React.Fragment key={stage.label}>
            <div className="flex-1 rounded-lg border border-teal-200/80 bg-teal-50/40 p-2 text-center font-semibold text-slate-800">
              {stage.label} ({stage.count})
            </div>
            {idx < 3 && <span className="text-slate-400 font-bold">→</span>}
          </React.Fragment>
        ))}
      </div>

      {jobs.length === 0 ? (
        <p className="text-xs text-slate-500">
          {locale === "bn" ? "এখনো কোনো জব চালানো হয়নি।" : "No background jobs recorded yet."}
        </p>
      ) : (
        <div className="divide-y divide-slate-100 text-xs">
          {jobs.map((j) => (
            <div key={j.id} className="py-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-medium text-slate-900">{j.name}</span>
                <span className="ml-2 text-slate-500">
                  {new Date(j.createdAt).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}
                </span>
                {j.errorReason && (
                  <p className="text-[11px] text-rose-700 mt-0.5">{j.errorReason}</p>
                )}
              </div>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium">
                {j.state}
              </span>
            </div>
          ))}
        </div>
      )}
    </motion.section>
  );
});
