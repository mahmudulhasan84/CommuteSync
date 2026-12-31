"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  Bell,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Filter,
  HeartPulse,
  Lock,
  Play,
  Power,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { A08VarietyConfig } from "./a08-catalog";

const SAMPLE_JOBS = [
  { id: "j1", name: "rides.generate7d", state: "completed", time: "19:41:49", retries: 0, err: null },
  { id: "j2", name: "match.compute", state: "completed", time: "19:40:11", retries: 0, err: null },
  { id: "j3", name: "cost.monthly", state: "completed", time: "19:37:32", retries: 0, err: null },
  { id: "j4", name: "test.ping", state: "failed", time: "19:31:26", retries: 3, err: "Connection failed: [REDACTED_DB_URL]" },
];

const QUEUES_6 = [
  "test.ping",
  "rides.generate7d",
  "match.compute",
  "ride.settle",
  "cost.monthly",
  "demand.aggregate",
];

const QUEUE_CHART = [
  { q: "rides", count: 8 },
  { q: "match", count: 14 },
  { q: "settle", count: 5 },
  { q: "monthly", count: 3 },
];

export const A08LivePreview = React.memo(function A08LivePreview({
  variety,
  onSelect,
}: {
  variety: A08VarietyConfig;
  onSelect?: (v: A08VarietyConfig) => void;
}) {
  const [healthy, setHealthy] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>("j4");
  const [filterText, setFilterText] = useState("");
  const [cronMonth, setCronMonth] = useState("2026-11");

  const renderUnique = () => {
    switch (variety.id) {
      case 1: // Vercel-Style Deployment Log
        return (
          <div className="rounded-xl bg-slate-900 text-slate-100 font-mono text-xs p-4 space-y-1.5">
            {SAMPLE_JOBS.map((j) => (
              <div key={j.id} className="flex justify-between">
                <span>[{j.time}] {j.name}</span>
                <span className={j.state === "failed" ? "text-rose-400" : "text-emerald-400"}>{j.state}</span>
              </div>
            ))}
          </div>
        );
      case 2: // 3-Tier Queue Kanban
        return (
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border bg-amber-50/50 p-3"><div className="font-bold text-amber-700 mb-1">QUEUED</div><div>demand.aggregate</div></div>
            <div className="rounded-xl border bg-emerald-50/50 p-3"><div className="font-bold text-emerald-700 mb-1">COMPLETED</div><div>rides.generate7d · match.compute</div></div>
            <div className="rounded-xl border bg-rose-50/50 p-3"><div className="font-bold text-rose-700 mb-1">FAILED (3x)</div><div>test.ping · [REDACTED]</div></div>
          </div>
        );
      case 3: // Dark Cyber Telemetry HUD
        return (
          <div className="rounded-xl bg-slate-950 text-cyan-100 border border-slate-800 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5"><Activity className="h-5 w-5 text-emerald-400" /><div><div className="font-bold">Render Worker /health: 200 OK</div><div className="text-slate-400">DIRECT_URL pg-boss active · 0 secrets leaked</div></div></div>
            <button type="button" onClick={() => setHealthy((h) => !h)} className="rounded-lg bg-cyan-600 px-3 py-1 font-semibold text-white">{healthy ? "Online" : "Asleep"}</button>
          </div>
        );
      case 4: // 2-Col Health + Cron Split
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3.5 bg-slate-50 space-y-1"><div className="font-bold">Worker Health</div><div className="text-emerald-700 font-semibold">● Online (Render PORT 4000)</div></div>
            <div className="rounded-xl border p-3.5 bg-slate-50 flex items-center justify-between"><span className="font-bold">Demo Cron: 2026-11</span><button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1">Run</button></div>
          </div>
        );
      case 5: // Recharts Job Throughput Bars
        return (
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={QUEUE_CHART} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis dataKey="q" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="count" fill="#0f766e" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      case 6: // Accordion Error Inspector
        return (
          <div className="space-y-2 text-xs">
            {SAMPLE_JOBS.map((j) => (
              <div key={j.id} className="rounded-xl border p-2.5">
                <button type="button" onClick={() => setExpandedId(expandedId === j.id ? null : j.id)} className="w-full flex justify-between font-semibold">
                  <span>{j.name}</span>
                  <span className={j.state === "failed" ? "text-rose-600" : "text-emerald-700"}>{j.state}</span>
                </button>
                {expandedId === j.id && j.err && <div className="mt-1.5 text-[11px] text-rose-700 font-mono bg-rose-50 p-2 rounded">{j.err}</div>}
              </div>
            ))}
          </div>
        );
      case 7: // Render Wake-Up Stepper
        return (
          <div className="grid grid-cols-4 gap-2 text-xs">
            {["1. Asleep", "2. POST /wake", "3. pg-boss Run", "4. Job Done"].map((s) => (
              <div key={s} className="rounded-xl border border-teal-500/40 bg-teal-50/40 p-2.5 font-semibold text-center">{s}</div>
            ))}
          </div>
        );
      case 8: // 4-Tile Bento Ops Hub
        return (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            <div className="rounded-xl border p-3"><div>Status</div><b className="text-emerald-700">Online</b></div>
            <div className="rounded-xl border p-3"><div>Queues</div><b>6 Active</b></div>
            <div className="rounded-xl border p-3"><div>Last Jobs</div><b>20</b></div>
            <div className="rounded-xl border p-3"><div>Secrets</div><b className="text-teal-700">Redacted</b></div>
          </div>
        );
      case 9: // Radial Uptime Gauge
        return (
          <div className="flex items-center gap-4 rounded-xl border p-4 text-xs">
            <div className="h-16 w-16 rounded-full border-4 border-emerald-600 flex items-center justify-center font-bold text-emerald-700">100%</div>
            <div><div className="font-bold">Worker Health &amp; Queue Uptime</div><div className="text-slate-500">Graceful SIGTERM drain + 3-retry backoff active</div></div>
          </div>
        );
      case 10: // Compact Header Status Pill
        return (
          <div className="flex items-center justify-between rounded-full border border-emerald-200 bg-emerald-50/70 px-4 py-2 text-xs">
            <div className="flex items-center gap-2 font-semibold text-emerald-900">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Worker Online · 6 Queues · 20 Recent Jobs</span>
            </div>
            <button type="button" className="inline-flex items-center gap-1 rounded-full bg-white border px-3 py-1 font-semibold text-slate-700 hover:bg-slate-50">
              <RefreshCw className="h-3 w-3" /> Refresh
            </button>
          </div>
        );
      case 11: // Pro 5-Col Job Data Table
        return (
          <table className="w-full text-left text-xs border rounded-xl overflow-hidden">
            <thead className="bg-slate-100"><tr><th className="p-2">Queue</th><th className="p-2">Time</th><th className="p-2">Retries</th><th className="p-2 text-right">State</th></tr></thead>
            <tbody className="divide-y">
              {SAMPLE_JOBS.map((j) => (
                <tr key={j.id}><td className="p-2 font-mono">{j.name}</td><td className="p-2">{j.time}</td><td className="p-2">{j.retries}/3</td><td className="p-2 text-right font-bold">{j.state}</td></tr>
              ))}
            </tbody>
          </table>
        );
      case 12: // Terminal Live Tail
        return (
          <div className="rounded-xl bg-black text-lime-400 font-mono p-4 text-xs space-y-1">
            <div className="flex items-center gap-1.5 font-bold"><Terminal className="h-4 w-4" /> $ curl localhost:4000/health</div>
            <div>{`{"ok":true,"service":"commutesync-worker","timezone":"Asia/Dhaka"}`}</div>
          </div>
        );
      case 13: // Secret-Redaction Shield Card
        return (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50/60 p-4 flex items-center gap-3 text-xs">
            <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" />
            <div><b>Secret-Redaction Active:</b> All PostgreSQL URLs &amp; tokens are automatically replaced with <code>[REDACTED_DB_URL]</code> before rendering.</div>
          </div>
        );
      case 14: // Warm Editorial Ops Digest
        return (
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-xs space-y-2">
            <div className="font-serif text-sm font-bold text-amber-950">Daily Worker Digest · Asia/Dhaka</div>
            <p className="text-amber-900/80 leading-relaxed">
              Today the background worker processed <b>3 completed runs</b> (`rides.generate7d`, `match.compute`, `cost.monthly`) and isolated <b>1 sanitized retry</b> (`test.ping`) with zero secret exposure.
            </p>
          </div>
        );
      case 15: // Mobile Bottom-Dock Monitor
        return (
          <div className="mx-auto max-w-sm rounded-2xl border-2 border-slate-300 bg-slate-50 p-3 text-xs space-y-3">
            <div className="text-center font-semibold text-slate-700">rides.generate7d · Completed</div>
            <div className="flex items-center justify-between rounded-xl bg-slate-900 text-white px-3 py-2">
              <span className="text-emerald-400 font-semibold">● Online</span>
              <div className="flex gap-2">
                <button type="button" className="rounded bg-slate-700 px-2.5 py-1">Refresh</button>
                <button type="button" className="rounded bg-teal-600 px-2.5 py-1 font-semibold">Run Month</button>
              </div>
            </div>
          </div>
        );
      case 16: // Vertical Execution Timeline
        return (
          <div className="relative pl-5 space-y-3 text-xs before:absolute before:left-2 before:top-1 before:bottom-1 before:w-0.5 before:bg-slate-200">
            {SAMPLE_JOBS.map((j) => (
              <div key={j.id} className="relative flex items-center justify-between">
                <span className={`absolute -left-4 h-2.5 w-2.5 rounded-full ${j.state === "failed" ? "bg-rose-500" : "bg-teal-600"}`} />
                <span className="font-mono font-semibold">{j.name}</span>
                <span className="text-slate-500">{j.time} · {j.state}</span>
              </div>
            ))}
          </div>
        );
      case 17: // Ticket-Stub Job Cards
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {SAMPLE_JOBS.map((j) => (
              <div key={j.id} className={`rounded-r-xl border border-l-4 p-2.5 flex justify-between items-center ${j.state === "failed" ? "border-l-rose-500 bg-rose-50/40" : "border-l-teal-600 bg-white"}`}>
                <div><div className="font-mono font-bold">{j.name}</div><div className="text-[11px] text-slate-500">{j.time}</div></div>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold">{j.retries} retries</span>
              </div>
            ))}
          </div>
        );
      case 18: // Glassmorphic Floating Ops
        return (
          <div className="rounded-2xl bg-gradient-to-br from-teal-500/15 via-cyan-500/10 to-slate-100 backdrop-blur-md border border-white/60 p-4 shadow-inner flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5"><Server className="h-5 w-5 text-teal-700" /><div><div className="font-bold text-slate-900">Glass Ops Floating Card</div><div className="text-slate-600">pg-boss connected · 20/20 jobs clean</div></div></div>
            <span className="rounded-full bg-white/80 px-3 py-1 font-bold text-teal-800 shadow-sm">200 OK</span>
          </div>
        );
      case 19: // High-Contrast Ops Matrix
        return (
          <div className="rounded-none border-2 border-black bg-white p-3 text-xs font-bold">
            <div className="border-b-2 border-black pb-1.5 mb-2 flex justify-between uppercase tracking-wider"><span>WCAG AAA WORKER MATRIX</span><span>ONLINE</span></div>
            <div className="grid grid-cols-2 gap-2">
              {SAMPLE_JOBS.map((j) => (
                <div key={j.id} className="border border-black p-1.5 flex justify-between"><span>{j.name}</span><span>{j.state.toUpperCase()}</span></div>
              ))}
            </div>
          </div>
        );
      case 20: // 6-Queue Status Grid
        return (
          <div className="grid grid-cols-3 gap-2 text-xs">
            {QUEUES_6.map((q) => (
              <div key={q} className="rounded-lg border p-2 font-mono flex justify-between"><span>{q}</span><span className="text-emerald-600">●</span></div>
            ))}
          </div>
        );
      case 21: // Graceful Shutdown Monitor
        return (
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2.5"><Power className="h-5 w-5 text-indigo-700" /><div><div className="font-bold text-indigo-950">SIGTERM / SIGINT Drain Ready</div><div className="text-indigo-700">boss.stop({`{ graceful: true }`}) verified</div></div></div>
            <span className="rounded-lg bg-indigo-700 text-white px-2.5 py-1 font-semibold">Protected</span>
          </div>
        );
      case 22: // Retry-Backoff Visualizer
        return (
          <div className="rounded-xl border p-4 text-xs space-y-2">
            <div className="font-bold flex justify-between"><span>test.ping Exponential Backoff</span><span className="text-rose-600">3 / 3 Attempts</span></div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded bg-amber-100 p-2 text-center font-semibold">Attempt 1 (10s)</div>
              <div className="rounded bg-orange-100 p-2 text-center font-semibold">Attempt 2 (30s)</div>
              <div className="rounded bg-rose-100 p-2 text-center font-semibold text-rose-800">Attempt 3 (Failed)</div>
            </div>
          </div>
        );
      case 23: // Cron-First Demo Console
        return (
          <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2"><Calendar className="h-4 w-4 text-teal-700" /><span className="font-bold">Monthly Settlement Cron</span></div>
            <div className="flex items-center gap-2">
              <input type="text" value={cronMonth} onChange={(e) => setCronMonth(e.target.value)} className="w-24 rounded-lg border bg-white px-2.5 py-1 font-mono" />
              <button type="button" className="inline-flex items-center gap-1 rounded-lg bg-teal-700 text-white px-3 py-1 font-semibold"><Play className="h-3 w-3" /> Run Month</button>
            </div>
          </div>
        );
      case 24: // Minimalist Text-Only Log
        return (
          <div className="divide-y text-xs text-slate-700">
            {SAMPLE_JOBS.map((j) => (
              <div key={j.id} className="py-1.5 flex justify-between">
                <span>{j.name}</span>
                <span className="text-slate-500">{j.time} — {j.state}</span>
              </div>
            ))}
          </div>
        );
      case 25: // Dual-Theme Split
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl overflow-hidden border text-xs">
            <div className="bg-white p-4 space-y-2"><div className="font-bold">Light Controls</div><button type="button" className="rounded bg-teal-700 text-white px-3 py-1">Wake Worker</button></div>
            <div className="bg-slate-900 text-emerald-400 font-mono p-4 space-y-1"><div>&gt; rides.generate7d OK</div><div>&gt; match.compute OK</div></div>
          </div>
        );
      case 26: // Heartbeat Pulse Waveform
        return (
          <div className="rounded-xl border bg-slate-950 text-emerald-400 p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><HeartPulse className="h-5 w-5 animate-pulse" /><span className="font-mono font-bold">/health HEARTBEAT · 42ms</span></div>
            <svg viewBox="0 0 120 28" className="h-7 w-28 stroke-emerald-400 fill-none" strokeWidth="2">
              <polyline points="0,14 25,14 35,4 45,24 55,8 65,14 120,14" />
            </svg>
          </div>
        );
      case 27: // Key-Value Worker Spec Card
        return (
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 rounded-xl border bg-slate-50 p-4 text-xs">
            <div className="flex justify-between"><span className="text-slate-500">PORT</span><b>4000</b></div>
            <div className="flex justify-between"><span className="text-slate-500">TIMEZONE</span><b>Asia/Dhaka</b></div>
            <div className="flex justify-between"><span className="text-slate-500">DIRECT_URL</span><code>[REDACTED]</code></div>
            <div className="flex justify-between"><span className="text-slate-500">UPTIME</span><b className="text-emerald-700">99.98%</b></div>
          </div>
        );
      case 28: // Toast-Style Job Alerts
        return (
          <div className="space-y-2 text-xs">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 flex items-center gap-2"><Bell className="h-4 w-4 text-emerald-700" /><span><b>rides.generate7d</b> completed at 19:41:49</span></div>
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-2.5 flex items-center gap-2"><AlertTriangle className="h-4 w-4 text-rose-700" /><span><b>test.ping</b> failed (3 retries · secret redacted)</span></div>
          </div>
        );
      case 29: // Collapsible Drawer Inspector
        return (
          <div className="rounded-xl border overflow-hidden text-xs">
            <div className="bg-slate-100 px-3 py-2 font-bold flex justify-between"><span>Job Inspector Drawer</span><span className="text-slate-500">j4 · test.ping</span></div>
            <div className="p-3 font-mono text-[11px] bg-white text-slate-700">{`{ "queue": "test.ping", "retries": 3, "error": "[REDACTED_DB_URL]" }`}</div>
          </div>
        );
      case 30: // Flashcard: Online vs Asleep
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs bg-gradient-to-r from-slate-50 to-white">
            <div><div className="font-bold">{healthy ? "Active Render Container" : "Sleeping Free-Tier Worker"}</div><div className="text-slate-500">{healthy ? "Polling pg-boss every 2s" : "Jobs safely queued in PostgreSQL until /wake"}</div></div>
            <button type="button" onClick={() => setHealthy((h) => !h)} className="rounded-lg border bg-white px-3 py-1.5 font-semibold shadow-sm">Toggle State</button>
          </div>
        );
      case 31: // Horizontal 4-Stage Pipeline
        return (
          <div className="flex items-center justify-between gap-2 text-xs">
            {["Created", "Active", "Retried (0)", "Completed"].map((st, idx) => (
              <React.Fragment key={st}>
                <div className="flex-1 rounded-lg border bg-teal-50/50 p-2 text-center font-semibold">{st}</div>
                {idx < 3 && <span className="text-slate-400">→</span>}
              </React.Fragment>
            ))}
          </div>
        );
      case 32: // Pill Matrix of Queue Health
        return (
          <div className="flex flex-wrap gap-2 text-xs">
            {QUEUES_6.map((q, i) => (
              <span key={q} className={`rounded-full px-3 py-1 font-mono font-semibold ${i === 0 ? "bg-rose-100 text-rose-800" : "bg-teal-100 text-teal-800"}`}>{q}</span>
            ))}
          </div>
        );
      case 33: // Sidebar Compact Ops Widget
        return (
          <div className="mx-auto max-w-xs rounded-xl border bg-slate-50 p-3 text-xs space-y-2">
            <div className="flex justify-between font-bold"><span>Worker</span><span className="text-emerald-700">● Online</span></div>
            <div className="text-[11px] text-slate-500">Last: rides.generate7d (19:41)</div>
            <button type="button" className="w-full rounded-lg bg-slate-900 text-white py-1.5 font-semibold">Run 2026-11</button>
          </div>
        );
      case 34: // Donut Success vs Failed
        return (
          <div className="flex items-center gap-4 rounded-xl border p-4 text-xs">
            <svg viewBox="0 0 36 36" className="h-14 w-14 -rotate-90">
              <circle cx="18" cy="18" r="15" fill="none" stroke="#e2e8f0" strokeWidth="4" />
              <circle cx="18" cy="18" r="15" fill="none" stroke="#0f766e" strokeWidth="4" strokeDasharray="75 25" />
            </svg>
            <div><div className="font-bold">75% Immediate Success</div><div className="text-slate-500">3 Completed · 1 Retried (test.ping)</div></div>
          </div>
        );
      case 35: // Sticky-Header Scrollable 20
        return (
          <div className="max-h-32 overflow-y-auto rounded-xl border text-xs">
            <div className="sticky top-0 bg-slate-100 px-3 py-1.5 font-bold border-b">Last 20 Jobs (Pinned Header)</div>
            <div className="divide-y px-3">
              {SAMPLE_JOBS.concat(SAMPLE_JOBS).map((j, idx) => (
                <div key={`${j.id}-${idx}`} className="py-1.5 flex justify-between"><span className="font-mono">{j.name}</span><span>{j.state}</span></div>
              ))}
            </div>
          </div>
        );
      case 36: // Executive Ops Summary
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs bg-white">
            <div><div className="text-slate-500 uppercase tracking-wider text-[10px]">Executive KPI</div><div className="text-lg font-bold text-slate-900">0 Secret Leaks · 100% Queue Integrity</div></div>
            <span className="rounded-lg bg-emerald-100 text-emerald-800 px-3 py-1 font-bold">Healthy</span>
          </div>
        );
      case 37: // Gradient Dusk Ops Card
        return (
          <div className="rounded-xl overflow-hidden border text-xs">
            <div className="bg-gradient-to-r from-teal-700 to-slate-800 text-white px-4 py-2.5 font-bold flex justify-between"><span>CommuteSync Worker</span><span>Asia/Dhaka</span></div>
            <div className="p-3 bg-white flex justify-between"><span>rides.generate7d</span><span className="text-emerald-700 font-semibold">completed</span></div>
          </div>
        );
      case 38: // Checklist of Worker Guarantees
        return (
          <div className="space-y-1.5 text-xs">
            {["GET /health returns 200 OK", "POST /wake protected by WORKER_WAKE_SECRET", "SIGTERM drains active jobs gracefully", "DB URLs redacted from error logs"].map((item) => (
              <div key={item} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-600" /><span>{item}</span></div>
            ))}
          </div>
        );
      case 39: // Monochrome Ink Ops Log
        return (
          <div className="border-y-2 border-slate-900 py-3 font-serif text-xs space-y-1">
            <div className="font-bold uppercase tracking-widest">Ink Ledger — Worker Run #204</div>
            <div className="flex justify-between"><span>rides.generate7d</span><span>19:41:49 · Completed</span></div>
          </div>
        );
      case 40: // Searchable Job Filter Bar
        return (
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2 rounded-lg border px-2.5 py-1.5">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input value={filterText} onChange={(e) => setFilterText(e.target.value)} placeholder="Filter queue (e.g. match)..." className="w-full outline-none" />
              <Filter className="h-3.5 w-3.5 text-slate-400" />
            </div>
            <div className="divide-y rounded-lg border px-3">
              {SAMPLE_JOBS.filter((j) => j.name.includes(filterText)).map((j) => (
                <div key={j.id} className="py-1.5 flex justify-between font-mono"><span>{j.name}</span><span>{j.state}</span></div>
              ))}
            </div>
          </div>
        );
      case 41: // Render Free-Tier Sleep Guard
        return (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 flex items-center gap-3 text-xs">
            <Clock className="h-5 w-5 text-amber-700 shrink-0" />
            <div><b>15-Min Idle Sleep Guard:</b> Render free tier sleeps after 15m; jobs wait safely in Postgres until <code>POST /wake</code> triggers.</div>
          </div>
        );
      case 42: // Badge-First Job Strip
        return (
          <div className="space-y-1.5 text-xs">
            {SAMPLE_JOBS.map((j) => (
              <div key={j.id} className="flex items-center gap-2.5 rounded-lg border px-3 py-1.5">
                <span className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${j.state === "failed" ? "bg-rose-600 text-white" : "bg-emerald-600 text-white"}`}>{j.state}</span>
                <span className="font-mono font-semibold">{j.name}</span>
                <span className="ml-auto text-slate-400">{j.time}</span>
              </div>
            ))}
          </div>
        );
      case 43: // Progress Ring + Cron Runner
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-full border-2 border-teal-600 border-t-transparent animate-spin" />
              <div><div className="font-bold">cost.monthly (2026-11)</div><div className="text-slate-500">Computing rider &amp; host shares</div></div>
            </div>
            <button type="button" className="rounded-lg bg-teal-700 text-white px-3 py-1.5 font-semibold">Trigger</button>
          </div>
        );
      case 44: // 2-Col Queue + Error Audit
        return (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border p-3"><div className="font-bold mb-1">Active Queues (6)</div><div className="font-mono text-[11px] text-slate-600">rides.generate7d, match.compute...</div></div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-3"><div className="font-bold text-rose-800 mb-1">Sanitized Error</div><div className="font-mono text-[11px] text-rose-700">[REDACTED_DB_URL]</div></div>
          </div>
        );
      case 45: // Compact Footer Status Strip
        return (
          <div className="rounded-lg bg-slate-900 text-slate-300 px-4 py-2 flex items-center justify-between text-[11px]">
            <span>CommuteSync Worker · pg-boss</span>
            <span className="text-emerald-400 font-semibold">● Online (0 errors)</span>
          </div>
        );
      case 46: // Interactive /wake Ping Tester
        return (
          <div className="rounded-xl border p-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2"><Lock className="h-4 w-4 text-teal-700" /><span><code>POST /wake</code> (x-wake-secret)</span></div>
            <button type="button" className="inline-flex items-center gap-1 rounded-lg bg-slate-900 text-white px-3 py-1.5 font-semibold"><Zap className="h-3 w-3 text-amber-400" /> Send Wake Ping</button>
          </div>
        );
      case 47: // Ribbon-Tagged Ops Console
        return (
          <div className="relative overflow-hidden rounded-xl border p-4 text-xs">
            <span className="absolute top-2 right-2 rounded bg-teal-700 text-white px-2 py-0.5 text-[10px] font-bold">LIVE 200</span>
            <div className="font-bold">Ribbon Ops Console</div>
            <div className="text-slate-500 mt-1">Last 20 pg-boss jobs · Sanitized &amp; Dhaka-time formatted</div>
          </div>
        );
      case 48: // Multi-Metric Ops Dashboard
        return (
          <div className="grid grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl border p-2.5"><div className="text-slate-500">Throughput</div><div className="text-base font-bold">30 / hr</div></div>
            <div className="rounded-xl border p-2.5"><div className="text-slate-500">Avg Latency</div><div className="text-base font-bold">118 ms</div></div>
            <div className="rounded-xl border p-2.5"><div className="text-slate-500">Secret Leaks</div><div className="text-base font-bold text-emerald-700">0</div></div>
          </div>
        );
      case 49: // Zero-Clutter Moderator Strip
        return (
          <div className="flex items-center justify-between rounded-xl border px-4 py-2.5 text-xs">
            <span className="font-semibold">rides.generate7d · match.compute · cost.monthly</span>
            <span className="text-emerald-700 font-bold">All Healthy</span>
          </div>
        );
      case 50: // Full Render + pg-boss Studio
      default:
        return (
          <div className="rounded-xl border border-teal-200 bg-slate-50 p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-bold text-slate-900"><Cpu className="h-4 w-4 text-teal-700" /> Full Render + pg-boss Studio</span>
              <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 font-semibold">Online · 6 Queues</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {SAMPLE_JOBS.slice(0, 3).map((j) => (
                <div key={j.id} className="rounded-lg bg-white border p-2 font-mono"><div className="font-bold">{j.name}</div><div className="text-emerald-700">{j.state}</div></div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <motion.div
      key={variety.code}
      initial={{ opacity: 0.75, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-teal-700 text-white px-2.5 py-0.5 text-[11px] font-bold">
            <Sparkles className="h-3 w-3" />
            {variety.code}
          </span>
          <span className="ml-2 text-sm font-bold text-slate-900">
            {variety.nameBn} — {variety.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
            {variety.pattern}
          </span>
          {onSelect && (
            <button
              type="button"
              onClick={() => onSelect(variety)}
              className="inline-flex items-center gap-1 rounded-lg bg-teal-700 px-3 py-1 text-[11px] font-semibold text-white hover:bg-teal-800"
            >
              <CheckCircle2 className="h-3 w-3" />
              Select {variety.code}
            </button>
          )}
        </div>
      </div>

      <p className="text-xs text-slate-600">{variety.description}</p>
      {renderUnique()}
    </motion.div>
  );
});
