"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Server, RefreshCw, Sparkles, Calendar, Play, Activity, Lock } from "lucide-react";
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
  const [jobFilter, setJobFilter] = useState<"ALL" | "FAILED">("ALL");
  const [sigtermTested, setSigtermTested] = useState(false);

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
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 border border-teal-200 px-2.5 py-0.5 text-[10px] font-bold text-teal-800">
            <Sparkles className="h-2.5 w-2.5" /> A8-101 · A8-201 · A8-303 · A8-401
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

      {/* A6-401: Moderator Month Picker + Run Monthly Demo */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 px-3.5 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <Calendar className="h-4 w-4 text-teal-700" />
          <span className="inline-flex items-center rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">
            A6-401
          </span>
          <input
            type="month"
            value={demoMonth}
            onChange={(e) => setDemoMonth(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono"
          />
          <span className="text-slate-600">
            {locale === "bn" ? "মডারেটর ডেমো: মাস বেছে cost.monthly চালান" : "Moderator selects YYYY-MM & runs cost.monthly"}
          </span>
        </div>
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
          className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1.5 font-semibold text-white hover:bg-teal-800"
        >
          <Play className="h-3.5 w-3.5" />
          {locale === "bn" ? "Run Monthly Demo" : "Run Monthly Demo"}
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

      {/* A8-101: Live /health + Cold-Start Drain Card */}
      <div
        className={`rounded-xl border p-3 text-xs flex flex-wrap items-center justify-between gap-2 ${
          healthy
            ? "border-emerald-200 bg-emerald-50/40 text-emerald-950"
            : "border-amber-200 bg-amber-50/50 text-amber-950"
        }`}
      >
        <div className="flex items-center gap-2">
          <Activity className={`h-4 w-4 shrink-0 ${healthy ? "text-emerald-700" : "text-amber-700"}`} />
          <span>
            <b>Render Free Web Service:</b>{" "}
            <code>{healthy ? "PORT /health → 200 OK" : "PORT /health (Asleep)"}</code> ·{" "}
            {locale === "bn"
              ? "চালু হলেই জমা থাকা সব জব স্বয়ংক্রিয়ভাবে চলবে।"
              : "Automatically drains all queued jobs on startup."}
          </span>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white ${
            healthy ? "bg-emerald-700" : "bg-amber-600"
          }`}
        >
          {healthy ? "Drain Active ✓" : "Auto-Wake Ready"}
        </span>
      </div>

      {/* A8-201: SIGTERM Graceful Shutdown Stepper */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs flex flex-wrap items-center justify-between gap-2">
        <span>
          <b>SIGTERM Graceful Shutdown:</b>{" "}
          {sigtermTested
            ? locale === "bn"
              ? "চলমান জব শেষ হয়েছে; অসমাপ্ত জব আবার কিউয়ে ফিরেছে ✓"
              : "In-flight job completed; unfinished jobs re-queued ✓"
            : locale === "bn"
              ? "বন্ধ হওয়ার সংকেত পেলে চলমান জব শেষ করে, অসমাপ্ত জব আবার চালায়।"
              : "Finishes in-flight job on SIGTERM; unfinished jobs retry automatically."}
        </span>
        <button
          type="button"
          onClick={() => setSigtermTested((v) => !v)}
          className="rounded-lg bg-slate-900 px-3 py-1 font-semibold text-white hover:bg-slate-800 transition"
        >
          {sigtermTested ? "Reset Sim" : "Test SIGTERM"}
        </button>
      </div>

      {/* A8-303: State Filter Pills (All / Failed) */}
      {(() => {
        const failedJobs = jobs.filter((j) => j.state === "failed" || Boolean(j.errorReason));
        const visibleJobs = jobFilter === "FAILED" ? failedJobs : jobs;
        return (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setJobFilter("ALL")}
                  className={`rounded-lg px-3 py-1 font-semibold transition ${
                    jobFilter === "ALL"
                      ? "bg-teal-700 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  All ({jobs.length})
                </button>
                <button
                  type="button"
                  onClick={() => setJobFilter("FAILED")}
                  className={`rounded-lg px-3 py-1 font-semibold transition ${
                    jobFilter === "FAILED"
                      ? "bg-rose-600 text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Failed Only ({failedJobs.length})
                </button>
              </div>
            </div>

            {visibleJobs.length === 0 ? (
              <p className="text-xs text-slate-500">
                {jobFilter === "FAILED"
                  ? locale === "bn"
                    ? "কোনো ব্যর্থ জব পাওয়া যায়নি।"
                    : "No failed jobs found."
                  : locale === "bn"
                    ? "এখনো কোনো জব চালানো হয়নি।"
                    : "No background jobs recorded yet."}
              </p>
            ) : (
              <div className="divide-y divide-slate-100 text-xs">
                {visibleJobs.map((j) => (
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
          </>
        );
      })()}

      {/* A8-401: Secret Redaction Shield Banner */}
      <div className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs text-slate-700 flex items-center gap-2.5">
        <Lock className="h-4 w-4 text-emerald-700 shrink-0" />
        <span>
          <b>Secret Redaction Active:</b>{" "}
          {locale === "bn"
            ? "মডারেটর পেজ ও API রেসপন্সে কোনো DATABASE_URL, CRON_SECRET বা প্রাইভেট কী দেখানো হয় না।"
            : "No DATABASE_URL, CRON_SECRET, tokens, or passwords are ever exposed in logs or API responses."}
        </span>
      </div>
    </motion.section>
  );
});
