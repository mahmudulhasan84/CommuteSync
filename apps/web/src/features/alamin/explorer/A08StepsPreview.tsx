"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CheckCircle2,
  Lock,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { A08StepVariety } from "./a08-steps-catalog";

export const A08StepsPreview = React.memo(function A08StepsPreview({
  variety,
  onSelect,
}: {
  variety: A08StepVariety;
  onSelect?: (v: A08StepVariety) => void;
}) {
  const [sigtermDone, setSigtermDone] = useState(false);
  const [jobFilter, setJobFilter] = useState<"ALL" | "FAILED">("ALL");

  const renderUnique = () => {
    switch (variety.code) {
      case "A8-101":
        return (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-emerald-700" />
              <span>
                <b>Render Free Web Service:</b> <code>PORT /health → 200 OK</code> · চালু হলেই জমা থাকা সব জব স্বয়ংক্রিয়ভাবে চলবে।
              </span>
            </div>
            <span className="rounded-full bg-emerald-700 text-white px-2.5 py-0.5 text-[11px] font-semibold">
              Drain Active ✓
            </span>
          </div>
        );
      case "A8-102":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>১৫ মিনিট ঘুম → নতুন রাইড পোস্ট → ওয়ার্কার জেগে ম্যাচ সম্পন্ন</span><b className="text-emerald-700">Matched ✓</b></div>;
      case "A8-103":
        return <div className="rounded-xl border p-3.5 text-xs font-mono flex justify-between"><span>HTTP GET :4000/health</span><span className="rounded bg-emerald-100 text-emerald-800 px-2 py-0.5 font-bold">200 OK</span></div>;
      case "A8-104":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>RENDER_HEALTH: 200 OK · DRAINING QUEUED JOBS...</span><b className="text-emerald-400">ONLINE</b></div>;
      case "A8-105":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>15m Idle:</b> Render Free Sleep</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>On Wake:</b> Drain All Queued Jobs ✓</div></div>;
      case "A8-106":
        return <div className="rounded-xl border p-3.5 text-xs space-y-1.5"><div className="flex justify-between"><span>Queued Jobs Drained on Startup</span><b className="text-emerald-700">100%</b></div><div className="h-2 rounded-full bg-emerald-600" /></div>;
      case "A8-107":
        return <div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-3 text-xs"><b>/health 200 OK:</b> Render free tier ready + startup job drain verified.</div>;
      case "A8-108":
        return <div className="grid grid-cols-4 gap-2 text-xs text-center"><div className="rounded border p-2"><b>Render</b><div>Free Tier</div></div><div className="rounded border p-2"><b>/health</b><div>PORT</div></div><div className="rounded border p-2"><b>Drain</b><div>Auto</div></div><div className="rounded border p-2"><b>15m Wake</b><div>Match ✓</div></div></div>;
      case "A8-109":
        return <div className="rounded-xl border p-3.5 text-xs flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" /><span>Worker Online · Heartbeat OK · pg-boss listening</span></div>;
      case "A8-110":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>15m Sleep</span><span>→</span><span>Ride Created</span><span>→</span><b className="text-emerald-700">Wake &amp; Match ✓</b></div>;
      case "A8-111":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Render Web Service (/health)</span><b className="text-teal-800">Auto-Drain Ready</b></div>;
      case "A8-112":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>PORT /health: 200 OK</span><span>STARTUP DRAIN: ENABLED</span></div>;

      case "A8-201":
        return (
          <div className="rounded-xl border p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <b>SIGTERM Graceful Shutdown:</b>{" "}
              {sigtermDone
                ? "চলমান জব শেষ হয়েছে; অসমাপ্ত জব আবার কিউয়ে ফিরেছে ✓"
                : "বন্ধ হওয়ার সংকেত পেলে চলমান জব শেষ করে, অসমাপ্ত জব আবার চালায়।"}
            </div>
            <button
              type="button"
              onClick={() => setSigtermDone((v) => !v)}
              className="rounded-lg bg-slate-900 text-white px-3 py-1 font-semibold"
            >
              {sigtermDone ? "Reset Sim" : "Test SIGTERM"}
            </button>
          </div>
        );
      case "A8-202":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>চলমান জব:</b> শেষ করার চেষ্টা করে</div><div className="rounded border border-amber-200 bg-amber-50/40 p-2.5"><b>অসমাপ্ত জব:</b> পুনরায় কিউয়ে চলে</div></div>;
      case "A8-203":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between"><span>pg-boss Automatic Retry</span><span className="rounded-full bg-amber-100 text-amber-800 px-2.5 py-0.5 font-semibold">retryCount: 1 → Success ✓</span></div>;
      case "A8-204":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>SIGTERM -&gt; boss.stop(&#123; graceful: true &#125;)</span><b className="text-emerald-400">0 LOST JOBS</b></div>;
      case "A8-205":
        return <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-3.5 text-xs flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-700" /><span>রিস্টার্ট বা ডিপ্লয়ের সময় কোনো <code>match.run</code> বা <code>ride.settle</code> জব হারাবে না।</span></div>;
      case "A8-206":
        return <div className="rounded-xl border p-3.5 text-xs flex justify-between items-center"><span>Signal: <code>SIGINT / SIGTERM</code> · Grace Window Active</span><button type="button" onClick={() => setSigtermDone((v) => !v)} className="rounded border px-2.5 py-1">{sigtermDone ? "Drained ✓" : "Simulate"}</button></div>;
      case "A8-207":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>SIGTERM</b><div>Caught</div></div><div className="rounded border p-2"><b>In-Flight</b><div>Completed</div></div><div className="rounded border p-2"><b>Unfinished</b><div>Re-Queued</div></div></div>;
      case "A8-208":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">Render কনটেইনার রিস্টার্ট নিলেও অসমাপ্ত জবগুলো নতুন ইনস্ট্যান্সে স্বয়ংক্রিয়ভাবে চলবে।</div>;
      case "A8-209":
        return <div className="rounded-full border px-3.5 py-1.5 text-xs inline-flex font-medium">SIGTERM → Drain Active → Auto-Retry Unfinished</div>;
      case "A8-210":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-2.5"><b>In-Flight:</b> Finished</div><div className="rounded-r-lg border border-l-4 border-l-amber-500 p-2.5"><b>Interrupted:</b> Retried</div></div>;
      case "A8-211":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Graceful Shutdown Handler</span><b className="text-teal-800">pg-boss Safe Stop</b></div>;
      case "A8-212":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>ON SIGTERM: DRAIN ACTIVE JOB</span><span>UNFINISHED: AUTO-RETRY</span></div>;

      case "A8-301":
        return (
          <div className="rounded-xl border overflow-hidden text-xs">
            <div className="bg-slate-50 px-3 py-2 flex justify-between font-semibold border-b">
              <span>শেষ ২০টি জব (Last 20 Jobs)</span>
              <span className="text-slate-500">errorReason visible</span>
            </div>
            <div className="divide-y">
              <div className="px-3 py-2 flex justify-between"><span><code>match.run</code></span><span className="text-emerald-700 font-semibold">completed</span></div>
              <div className="px-3 py-2 flex justify-between bg-rose-50/40"><span><code>ride.settle</code> · <span className="text-rose-700">Timeout after 5000ms (retried)</span></span><span className="text-rose-700 font-semibold">failed (1)</span></div>
            </div>
          </div>
        );
      case "A8-302":
        return <details className="rounded-xl border p-3 text-xs" open><summary className="font-semibold cursor-pointer text-rose-700">ride.settle — failed (click for reason)</summary><div className="mt-1.5 text-slate-600">Reason: Transient DB timeout — automatically retried without secrets.</div></details>;
      case "A8-303":
        return <div className="flex gap-2 text-xs"><button type="button" onClick={() => setJobFilter("ALL")} className={`rounded-lg px-3 py-1 font-semibold ${jobFilter === "ALL" ? "bg-teal-700 text-white" : "border"}`}>All (20)</button><button type="button" onClick={() => setJobFilter("FAILED")} className={`rounded-lg px-3 py-1 font-semibold ${jobFilter === "FAILED" ? "bg-rose-600 text-white" : "border"}`}>Failed Only (1)</button></div>;
      case "A8-304":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>JOBS[0..19]: match.run=OK | ride.settle=ERR(&quot;Timeout&quot;)</span><span className="text-emerald-400">20 MAX</span></div>;
      case "A8-305":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>19</b><div>Completed</div></div><div className="rounded border p-2"><b>0</b><div>Retrying</div></div><div className="rounded border border-rose-200 bg-rose-50 p-2"><b>1</b><div>Failed</div></div></div>;
      case "A8-306":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>Job:</b> cost.monthly</div><div className="rounded border border-rose-200 p-2.5"><b>Failure Reason:</b> Safe diagnostic text</div></div>;
      case "A8-307":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-2.5">match.run · completed</div><div className="rounded-r-lg border border-l-4 border-l-rose-600 p-2.5">ride.settle · failed (reason logged)</div></div>;
      case "A8-308":
        return <div className="rounded-xl border p-3 text-xs flex justify-between items-center"><span><Server className="h-3.5 w-3.5 inline mr-1.5 text-teal-700" />Last 20 Worker Jobs</span><span className="inline-flex items-center gap-1 rounded border px-2 py-1"><RefreshCw className="h-3 w-3" /> Refresh</span></div>;
      case "A8-309":
        return <div className="rounded-xl border px-3 py-2 text-xs flex justify-between"><span><code>match.run</code> · completed</span><span className="text-slate-500">0 retries</span></div>;
      case "A8-310":
        return <div className="flex gap-2 text-xs"><span className="rounded-full bg-teal-50 border border-teal-200 px-2.5 py-1">match.run</span><span className="rounded-full bg-sky-50 border border-sky-200 px-2.5 py-1">ride.settle</span><span className="rounded-full bg-violet-50 border border-violet-200 px-2.5 py-1">cost.monthly</span></div>;
      case "A8-311":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Moderator Job Pipeline (20)</span><b>Diagnostics Ready</b></div>;
      case "A8-312":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>LAST 20 JOBS LOGGED</span><span>FAILURE REASONS VISIBLE</span></div>;

      case "A8-401":
        return (
          <div className="rounded-xl border border-slate-300 bg-white p-3.5 text-xs flex items-center gap-2.5">
            <Lock className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>
              <b>Secret Redaction Active:</b> মডারেটর পেজ ও API রেসপন্সে কোনো <code>DATABASE_URL</code>, <code>CRON_SECRET</code> বা প্রাইভেট কী দেখানো হয় না।
            </span>
          </div>
        );
      case "A8-402":
        return <div className="rounded-xl border p-3.5 text-xs font-mono flex justify-between"><span>postgres://user:<b>[REDACTED]</b>@neon.tech/db</span><span className="text-emerald-700 font-bold">Sanitized ✓</span></div>;
      case "A8-403":
        return <div className="rounded-xl bg-slate-950 text-cyan-100 p-4 font-mono text-xs flex justify-between"><span>STRIPPED: DATABASE_URL, CRON_SECRET, JWT</span><b className="text-emerald-400">SAFE_LOG</b></div>;
      case "A8-404":
        return <div className="rounded-xl border p-3.5 text-xs flex gap-4"><span>✓ DATABASE_URL Hidden</span><span>✓ CRON_SECRET Hidden</span><span>✓ Tokens Masked</span></div>;
      case "A8-405":
        return <div className="grid grid-cols-2 gap-2 text-xs"><div className="rounded border p-2.5"><b>Shown:</b> Safe errorReason</div><div className="rounded border border-emerald-200 bg-emerald-50/40 p-2.5"><b>Hidden:</b> All env secrets</div></div>;
      case "A8-406":
        return <div className="rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs text-emerald-900 font-medium inline-flex">0 Secrets Exposed · Log Sanitizer Active</div>;
      case "A8-407":
        return <div className="grid grid-cols-3 gap-2 text-xs text-center"><div className="rounded border p-2"><b>Env Vars</b><div>Hidden</div></div><div className="rounded border p-2"><b>DB URL</b><div>Masked</div></div><div className="rounded border p-2"><b>API Auth</b><div>Moderator</div></div></div>;
      case "A8-408":
        return <div className="rounded-xl border p-3.5 text-xs flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-teal-700" /><span><code>/api/worker/jobs</code> শুধু <b>MODERATOR</b> রোলের জন্য; অন্য ইউজারদের 403 ফেরত দেয়।</span></div>;
      case "A8-409":
        return <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-950">ব্যর্থতার কারণ দেখালেও কোনো ক্রেডেনশিয়াল বা কানেকশন স্ট্রিং কখনোই ব্রাউজারে পাঠানো হয় না।</div>;
      case "A8-410":
        return <div className="rounded-r-lg border border-l-4 border-l-emerald-600 p-3 text-xs"><b>Zero Secret Leak:</b> Verified in <code>/api/worker/jobs</code> serializer.</div>;
      case "A8-411":
        return <div className="rounded-xl border border-teal-200 bg-gradient-to-r from-teal-50/70 to-white p-3.5 text-xs flex justify-between"><span>Privacy &amp; Secret Guard</span><b className="text-emerald-700">Zero Secrets ✓</b></div>;
      case "A8-412":
        return <div className="rounded-xl border-2 border-black bg-white p-3.5 text-xs font-bold text-black flex justify-between"><span>MODERATOR LOGS:</span><span>NO SECRETS EXPOSED</span></div>;
      default:
        return null;
    }
  };

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-xs font-bold">
            <Sparkles className="h-3 w-3" /> {variety.code}
          </span>
          <h2 className="text-base font-bold text-slate-900">
            {variety.nameBn} — {variety.name}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
            {variety.pattern}
          </span>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(variety)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-700 text-white px-3 py-1 text-xs font-semibold hover:bg-teal-800"
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Select {variety.code}
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-600">{variety.description}</p>
      {renderUnique()}
    </motion.div>
  );
});
