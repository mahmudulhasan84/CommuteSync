export interface A08StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A08StepVariety, "id">> = [
  // Step 1: Render /health & Cold-Start Job Drain (12)
  { step: 1, code: "A8-101", name: "Live /health + Cold-Start Drain", nameBn: "লাইভ /health ও জব ড্রেইন কার্ড", pattern: "Health Card", description: "Render web service listens on PORT /health and drains queued jobs on wake." },
  { step: 1, code: "A8-102", name: "15-Min Sleep -> Wake Match Demo", nameBn: "১৫ মিনিট ঘুম → জেগে ম্যাচ ডেমো", pattern: "Wake Flow", description: "Simulates Render free-tier sleep; posting a ride wakes & runs match." },
  { step: 1, code: "A8-103", name: "PORT Binding Status Pill", nameBn: "PORT /health বাইন্ডিং পিল", pattern: "Port Pill", description: "Shows Worker listening on process.env.PORT (e.g. 4000) /health -> 200." },
  { step: 1, code: "A8-104", name: "Dark Render Worker Console", nameBn: "ডার্ক Render ওয়ার্কার কনসোল", pattern: "Dark HUD", description: "Obsidian live /health heartbeat & queued job drain counter." },
  { step: 1, code: "A8-105", name: "2-Col Asleep vs Online Split", nameBn: "ঘুমন্ত বনাম সচল ওয়ার্কার স্প্লিট", pattern: "Split View", description: "Left: Idle 15m Sleep; Right: HTTP /health or pg-boss Wake Drain." },
  { step: 1, code: "A8-106", name: "Queue Backlog Drain Meter", nameBn: "জমা জব ড্রেইন প্রোগ্রেস মিটার", pattern: "Progress Bar", description: "Shows queued jobs draining automatically upon worker startup." },
  { step: 1, code: "A8-107", name: "Ticket-Stub Health Probe", nameBn: "টিকেট-স্টাব হেলথ প্রোব", pattern: "Ticket Stubs", description: "Emerald-bordered /health 200 OK + Queue Drain Verified." },
  { step: 1, code: "A8-108", name: "Bento Worker Startup KPIs", nameBn: "বেনটো ওয়ার্কার স্টার্টআপ KPI", pattern: "Bento Grid", description: "Service: Render Free, Endpoint: /health, Drain: Auto, Wake: <3s." },
  { step: 1, code: "A8-109", name: "Heartbeat Pulse Indicator", nameBn: "হার্টবিট পালস ইন্ডিকেটর", pattern: "Live Pulse", description: "Animated pulse dot with latency and uptime readout." },
  { step: 1, code: "A8-110", name: "Timeline: Sleep -> Ride -> Match", nameBn: "স্লিপ → রাইড → ম্যাচ টাইমলাইন", pattern: "Timeline", description: "15m Idle -> New Ride Queued -> Worker Wakes -> Rider Matched." },
  { step: 1, code: "A8-111", name: "Glassmorphic Render Status", nameBn: "গ্লাস Render স্ট্যাটাস কার্ড", pattern: "Backdrop Blur", description: "Frosted glass /health probe card for Render deployment." },
  { step: 1, code: "A8-112", name: "WCAG AAA Health Status", nameBn: "হাই-কনট্রাস্ট /health স্ট্যাটাস", pattern: "WCAG AAA", description: "High-contrast black-on-white /health and drain status." },

  // Step 2: Graceful Shutdown & Unfinished Job Retry (12)
  { step: 2, code: "A8-201", name: "SIGTERM Graceful Drain Stepper", nameBn: "SIGTERM গ্রেসফুল শাটডাউন স্টেপার", pattern: "Lifecycle Stepper", description: "Finishes in-flight job on SIGTERM; unfinished jobs retry automatically." },
  { step: 2, code: "A8-202", name: "In-Flight Finish vs Re-Queue Split", nameBn: "চলমান শেষ বনাম অসমাপ্ত রিকভারি", pattern: "Split Card", description: "Active job completes gracefully; interrupted job re-queues cleanly." },
  { step: 2, code: "A8-203", name: "pg-boss Retry Counter Badge", nameBn: "pg-boss রিট্রাই কাউন্টার ব্যাজ", pattern: "Retry Badge", description: "Displays retryCount and automatic backoff recovery." },
  { step: 2, code: "A8-204", name: "Dark Shutdown Signal HUD", nameBn: "ডার্ক শাটডাউন সিগন্যাল HUD", pattern: "Dark CLI", description: "Monospace SIGTERM/SIGINT handler completing active pg-boss job." },
  { step: 2, code: "A8-205", name: "Zero-Lost-Job Guarantee Card", nameBn: "জব না হারানোর গ্যারান্টি কার্ড", pattern: "Safety Guard", description: "Assures no match, settle, or monthly job is dropped during restart." },
  { step: 2, code: "A8-206", name: "Interactive SIGTERM Simulator", nameBn: "ইন্টারেক্টিভ SIGTERM সিমুলেটর", pattern: "Live Sim", description: "Test SIGTERM grace window vs unfinished job re-enqueue." },
  { step: 2, code: "A8-207", name: "Bento Shutdown Resilience", nameBn: "বেনটো শাটডাউন রেজিলিয়েন্স", pattern: "Bento Grid", description: "SIGTERM Caught, Active Job Finished, Unfinished Re-Queued." },
  { step: 2, code: "A8-208", name: "Warm Restart Notice Banner", nameBn: "ওয়ার্ম রিস্টার্ট রিকভারি ব্যানার", pattern: "Warm Banner", description: "Explains automatic job recovery across Render deploys." },
  { step: 2, code: "A8-209", name: "Compact Shutdown Pill", nameBn: "কম্প্যাক্ট শাটডাউন পিল", pattern: "Status Pill", description: "Single-line 'SIGTERM -> Drain Active -> Auto-Retry Unfinished'." },
  { step: 2, code: "A8-210", name: "Ticket-Stub Retry Proof", nameBn: "টিকেট-স্টাব রিট্রাই প্রমাণ", pattern: "Ticket Stubs", description: "Green stub for graceful finish; amber stub for auto-retry." },
  { step: 2, code: "A8-211", name: "Glassmorphic Lifecycle Card", nameBn: "গ্লাস শাটডাউন কার্ড", pattern: "Backdrop Blur", description: "Frosted glass graceful shutdown & retry overview." },
  { step: 2, code: "A8-212", name: "WCAG AAA Shutdown Guard", nameBn: "হাই-কনট্রাস্ট শাটডাউন গার্ড", pattern: "WCAG AAA", description: "Bold black-on-white graceful shutdown & retry guarantee." },

  // Step 3: Moderator Last 20 Jobs & Failure Reasons (12)
  { step: 3, code: "A8-301", name: "Pro Last-20 Jobs + Failure Log", nameBn: "শেষ ২০টি জব ও ব্যর্থতার কারণ তালিকা", pattern: "Job Table", description: "Moderator sees last 20 worker jobs with state, retries & errorReason." },
  { step: 3, code: "A8-302", name: "Expandable Error Reason Accordion", nameBn: "ব্যর্থতার কারণ অ্যাকর্ডিয়ন", pattern: "Accordion", description: "Click failed job row to inspect exact sanitized errorReason." },
  { step: 3, code: "A8-303", name: "State Filter Pills (All/Failed)", nameBn: "অবস্থা ফিল্টার পিল (All/Failed)", pattern: "Filter Chips", description: "Filter last 20 jobs by completed, active, or failed." },
  { step: 3, code: "A8-304", name: "Dark Moderator Job Terminal", nameBn: "ডার্ক মডারেটর জব টার্মিনাল", pattern: "Dark HUD", description: "Obsidian stream of last 20 pg-boss jobs & failure diagnostics." },
  { step: 3, code: "A8-305", name: "Job Queue Summary Bento", nameBn: "বেনটো ২০-জব সামারি", pattern: "Bento Grid", description: "Completed, Retrying, Failed counts out of last 20 jobs." },
  { step: 3, code: "A8-306", name: "2-Col Job List vs Error Inspector", nameBn: "জব তালিকা বনাম এরর ইন্সপেক্টর", pattern: "Split Inspector", description: "Left: 20 jobs list; Right: Selected job failure reason." },
  { step: 3, code: "A8-307", name: "Ticket-Stub Job Rows", nameBn: "টিকেট-স্টাব জব সারি", pattern: "Ticket Stubs", description: "Emerald-bordered completed vs rose-bordered failed job cards." },
  { step: 3, code: "A8-308", name: "Live Auto-Refresh Job Feed", nameBn: "লাইভ অটো-রিফ্রেশ জব ফিড", pattern: "Live Feed", description: "One-tap Refresh button fetching /api/worker/jobs." },
  { step: 3, code: "A8-309", name: "Compact Job Status Pills", nameBn: "কম্প্যাক্ট জব স্ট্যাটাস পিল", pattern: "Status List", description: "Single-line job name, state badge, and failure reason." },
  { step: 3, code: "A8-310", name: "Job Type Icon Badges", nameBn: "জব টাইপ আইকন ব্যাজ", pattern: "Icon Badges", description: "Distinct badges for match.run, ride.settle, and cost.monthly." },
  { step: 3, code: "A8-311", name: "Glassmorphic Job Monitor", nameBn: "গ্লাস জব মনিটর কার্ড", pattern: "Backdrop Blur", description: "Frosted glass container for the last 20 jobs." },
  { step: 3, code: "A8-312", name: "WCAG AAA Last-20 Jobs Table", nameBn: "হাই-কনট্রাস্ট ২০-জব টেবিল", pattern: "WCAG AAA", description: "Bold black-on-white 20-job audit table." },

  // Step 4: Zero-Secret Redaction Guard (12)
  { step: 4, code: "A8-401", name: "Secret Redaction Shield Banner", nameBn: "সিকিউরিটি: কোনো Secret দেখাবে না", pattern: "Redaction Shield", description: "Masks DATABASE_URL, CRON_SECRET, tokens & passwords from logs/API." },
  { step: 4, code: "A8-402", name: "Before vs Redacted Output Diff", nameBn: "র-লগ বনাম মাস্কড আউটপুট তুলনা", pattern: "Redaction Diff", description: "Shows sensitive credentials replaced with [REDACTED]." },
  { step: 4, code: "A8-403", name: "Dark Security Sanitizer HUD", nameBn: "ডার্ক স্যানিটাইজার HUD", pattern: "Dark CLI", description: "Monospace log sanitizer stripping postgres:// and Bearer tokens." },
  { step: 4, code: "A8-404", name: "Protected Keys Checklist", nameBn: "সুরক্ষিত কী চেকলিস্ট", pattern: "Checklist", description: "Verifies DATABASE_URL, CRON_SECRET, and API keys are never exposed." },
  { step: 4, code: "A8-405", name: "2-Col Safe Error vs Hidden Secret", nameBn: "নিরাপদ এরর বনাম গোপন কী স্প্লিট", pattern: "Split Card", description: "Moderator sees actionable errorReason without exposing env secrets." },
  { step: 4, code: "A8-406", name: "Compact Redaction Pill", nameBn: "কম্প্যাক্ট সিক্রেট-মুক্ত পিল", pattern: "Status Pill", description: "Single-line '0 Secrets Exposed · Log Sanitizer Active'." },
  { step: 4, code: "A8-407", name: "Bento Secret-Safety Matrix", nameBn: "বেনটো সিক্রেট-নিরাপত্তা ম্যাট্রিক্স", pattern: "Bento Grid", description: "Env Vars Hidden, Connection Strings Masked, Moderator Scoped." },
  { step: 4, code: "A8-408", name: "Moderator-Only API Auth Gate", nameBn: "শুধু মডারেটর রোল অ্যাক্সেস গার্ড", pattern: "Auth Gate", description: "/api/worker/jobs requires MODERATOR role; rejects others with 403." },
  { step: 4, code: "A8-409", name: "Warm Editorial Security Note", nameBn: "ওয়ার্ম সিকিউরিটি নোট কার্ড", pattern: "Warm Note", description: "Calm assurance that error logs contain zero user/server secrets." },
  { step: 4, code: "A8-410", name: "Ticket-Stub Sanitizer Proof", nameBn: "টিকেট-স্টাব স্যানিটাইজার প্রমাণ", pattern: "Ticket Stubs", description: "Emerald left-border proof of zero-secret exposure." },
  { step: 4, code: "A8-411", name: "Glassmorphic Privacy Guard", nameBn: "গ্লাস প্রাইভেসি গার্ড", pattern: "Backdrop Blur", description: "Frosted glass secret redaction status card." },
  { step: 4, code: "A8-412", name: "WCAG AAA Zero-Secret Notice", nameBn: "হাই-কনট্রাস্ট সিক্রেট-মুক্ত নোটিশ", pattern: "WCAG AAA", description: "High-contrast black-on-white secret redaction banner." },
];

export const A08_STEP_VARIETIES: A08StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
