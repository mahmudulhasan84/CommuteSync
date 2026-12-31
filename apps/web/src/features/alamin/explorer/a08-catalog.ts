export interface A08VarietyConfig {
  id: number; // 1..50
  code: string; // "W-001".."W-050"
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<{ name: string; nameBn: string; pattern: string; description: string }> = [
  { name: "Vercel-Style Deployment Log", nameBn: "ভার্সেল-স্টাইল জব লগ", pattern: "Log Stream", description: "Clean monospace stream of last 20 pg-boss jobs." },
  { name: "3-Tier Queue Kanban", nameBn: "৩-টিয়ার কিউ কানবান", pattern: "Kanban Board", description: "Columns for Queued, Completed, and Failed (Sanitized)." },
  { name: "Dark Cyber Telemetry HUD", nameBn: "ডার্ক সাইবার টেলিমেট্রি HUD", pattern: "Dark HUD", description: "Obsidian console with /health ping & wake latency." },
  { name: "2-Col Health + Cron Split", nameBn: "হেলথ ও ক্রন স্প্লিট", pattern: "Split Panel", description: "Worker uptime on left, 2026-11 demo cron runner on right." },
  { name: "Recharts Job Throughput Bars", nameBn: "রি-চার্টস জব থ্রুপুট চার্ট", pattern: "Bar Chart", description: "Visualizes completed vs failed jobs per queue." },
  { name: "Accordion Error Inspector", nameBn: "অ্যাকর্ডিয়ন এরর ইন্সপেক্টর", pattern: "Accordion", description: "Expand failed job to view [REDACTED_DB_URL] error." },
  { name: "Render Wake-Up Stepper", nameBn: "রেন্ডার ওয়েক-আপ স্টেপার", pattern: "Step Pipeline", description: "Asleep -> /wake -> pg-boss Connected -> Job Done." },
  { name: "4-Tile Bento Ops Hub", nameBn: "৪-টাইল বেনটো অপস হাব", pattern: "Bento Grid", description: "Status, Active Queues, Last 20 Count, and Secret Shield." },
  { name: "Radial Uptime Gauge", nameBn: "রেডিয়াল আপটাইম গেজ", pattern: "SVG Gauge", description: "Circular 100% worker health & retry resilience ring." },
  { name: "Compact Header Status Pill", nameBn: "কম্প্যাক্ট হেডার স্ট্যাটাস পিল", pattern: "Header Pill", description: "Minimalist Online/Asleep pill with quick Refresh." },
  { name: "Pro 5-Col Job Data Table", nameBn: "প্রো ৫-কলাম জব টেবিল", pattern: "Data Table", description: "Job ID, Queue Name, State, Retries, and Dhaka Time." },
  { name: "Terminal Live Tail (`$ pg-boss`)", nameBn: "টার্মিনাল লাইভ টেইল", pattern: "Black CLI", description: "Developer terminal showing live worker stdout." },
  { name: "Secret-Redaction Shield Card", nameBn: "সিক্রেট-সুরক্ষা শিল্ড কার্ড", pattern: "Security Card", description: "Demonstrates DB URLs & secrets are stripped." },
  { name: "Warm Editorial Ops Digest", nameBn: "ওয়ার্ম এডিটোরিয়াল অপস ডাইজেস্ট", pattern: "Warm Card", description: "Calm paper-toned summary of recent worker runs." },
  { name: "Mobile Bottom-Dock Monitor", nameBn: "মোবাইল বটম-ডক মনিটর", pattern: "Mobile Dock", description: "Thumb-friendly Refresh + Run Month bar." },
  { name: "Vertical Execution Timeline", nameBn: "ভার্টিক্যাল এক্সিকিউশন টাইমলাইন", pattern: "Timeline", description: "Chronological node-and-rail of last 20 jobs." },
  { name: "Ticket-Stub Job Cards", nameBn: "টিকেট-স্টাব জব কার্ড", pattern: "Ticket Stubs", description: "Left-bordered job tickets with retry badges." },
  { name: "Glassmorphic Floating Ops", nameBn: "গ্লাস ফ্লোটিং অপস কার্ড", pattern: "Backdrop Blur", description: "Frosted container with live health pulse." },
  { name: "High-Contrast Ops Matrix", nameBn: "হাই-কনট্রাস্ট অপস ম্যাট্রিক্স", pattern: "WCAG AAA", description: "Bold black-on-white admin table for clarity." },
  { name: "6-Queue Status Grid", nameBn: "৬-কিউ স্ট্যাটাস গ্রিড", pattern: "Queue Matrix", description: "Dedicated status tile for each of the 6 pg-boss queues." },
  { name: "Graceful Shutdown Monitor", nameBn: "গ্রেসফুল শাটডাউন মনিটর", pattern: "Lifecycle Card", description: "Shows SIGTERM/SIGINT graceful drain readiness." },
  { name: "Retry-Backoff Visualizer", nameBn: "রিট্রাই-ব্যাকঅফ ভিজুয়ালাইজার", pattern: "3-Retry Bar", description: "Visualizes 3-attempt exponential backoff on failure." },
  { name: "Cron-First Demo Console", nameBn: "ক্রন-ফার্স্ট ডেমো কনসোল", pattern: "Cron Studio", description: "Month picker & Run Month front and center." },
  { name: "Minimalist Text-Only Log", nameBn: "মিনিমালিস্ট টেক্সট লগ", pattern: "Plain List", description: "Zero-clutter compact job list." },
  { name: "Dual-Theme Split (Light/Dark)", nameBn: "ডুয়াল-থিম স্প্লিট", pattern: "Hybrid Split", description: "Light controls paired with dark log viewer." },
  { name: "Heartbeat Pulse Waveform", nameBn: "হার্টবিট পালস ওয়েভফর্ম", pattern: "Pulse SVG", description: "Animated /health heartbeat monitor." },
  { name: "Key-Value Worker Spec Card", nameBn: "কি-ভ্যালু ওয়ার্কার স্পেক", pattern: "Key-Value", description: "PORT, DIRECT_URL (masked), Timezone, and Uptime." },
  { name: "Toast-Style Job Alerts", nameBn: "টোস্ট-স্টাইল জব অ্যালার্ট", pattern: "Alert Stack", description: "Stacked job completion & failure cards." },
  { name: "Collapsible Drawer Inspector", nameBn: "কলাপসিবল ড্রয়ার ইন্সপেক্টর", pattern: "Drawer View", description: "Inspect payload metadata & sanitized error." },
  { name: "Flashcard: Online vs Asleep", nameBn: "ফ্ল্যাশকার্ড: অনলাইন বনাম ঘুমন্ত", pattern: "State Toggle", description: "Preview Render free-tier sleep & DB queue wait." },
  { name: "Horizontal 4-Stage Pipeline", nameBn: "৪-ধাপ হরিজন্টাল পাইপলাইন", pattern: "4-Stage Flow", description: "Created -> Active -> Retried -> Completed." },
  { name: "Pill Matrix of Queue Health", nameBn: "কিউ হেলথ পিল ম্যাট্রিক্স", pattern: "Pill Grid", description: "Color-coded pills for all 6 background queues." },
  { name: "Sidebar Compact Ops Widget", nameBn: "সাইডবার কম্প্যাক্ট অপস", pattern: "Sidebar Card", description: "Narrow vertical monitor for moderator sidebars." },
  { name: "Donut Success vs Failed", nameBn: "ডোনাট সাফল্য বনাম ব্যর্থতা", pattern: "SVG Donut", description: "Circular ring of job success rate." },
  { name: "Sticky-Header Scrollable 20", nameBn: "স্টিকি-হেডার ২০-জব টেবিল", pattern: "Sticky Table", description: "Scrollable 20-row table with pinned header." },
  { name: "Executive Ops Summary", nameBn: "এক্সিকিউটিভ অপস সামারি", pattern: "Exec Card", description: "High-level health KPI + quick refresh." },
  { name: "Gradient Dusk Ops Card", nameBn: "গ্রেডিয়েন্ট ডাস্ক অপস কার্ড", pattern: "Gradient UI", description: "Teal-to-slate gradient header with job rows." },
  { name: "Checklist of Worker Guarantees", nameBn: "ওয়ার্কার গ্যারান্টি চেকলিস্ট", pattern: "Rule Check", description: "Verifies /health, graceful stop, and no secrets." },
  { name: "Monochrome Ink Ops Log", nameBn: "মনোক্রম ইঙ্ক অপস লগ", pattern: "Ink Editorial", description: "Crisp black-and-white editorial log." },
  { name: "Searchable Job Filter Bar", nameBn: "সার্চেবল জব ফিল্টার বার", pattern: "Filter Table", description: "Filter last 20 jobs by queue name or state." },
  { name: "Render Free-Tier Sleep Guard", nameBn: "রেন্ডার স্লিপ গার্ড কার্ড", pattern: "Sleep Guard", description: "Explains 15-min cold start wake-up behavior." },
  { name: "Badge-First Job Strip", nameBn: "ব্যাজ-ফার্স্ট জব স্ট্রিপ", pattern: "Badge Strip", description: "Status badges leading every job row." },
  { name: "Progress Ring + Cron Runner", nameBn: "প্রোগ্রেস রিং ও ক্রন রানার", pattern: "Ring + Cron", description: "Animated ring when triggering cost.monthly." },
  { name: "2-Col Queue + Error Audit", nameBn: "২-কলাম কিউ ও এরর অডিট", pattern: "Split Audit", description: "Queue list on left, sanitized errors on right." },
  { name: "Compact Footer Status Strip", nameBn: "কম্প্যাক্ট ফুটার স্ট্যাটাস", pattern: "Footer Strip", description: "Unobtrusive bottom bar showing worker health." },
  { name: "Interactive /wake Ping Tester", nameBn: "ইন্টারেক্টিভ /wake পিং টেস্টার", pattern: "Ping Tool", description: "Test secret-protected /wake directly." },
  { name: "Ribbon-Tagged Ops Console", nameBn: "রিবন-ট্যাগড অপস কনসোল", pattern: "Ribbon Card", description: "Corner status ribbon + 20-job list." },
  { name: "Multi-Metric Ops Dashboard", nameBn: "মাল্টি-মেট্রিক অপস ড্যাশবোর্ড", pattern: "Metrics + List", description: "Throughput, avg latency & job table." },
  { name: "Zero-Clutter Moderator Strip", nameBn: "জিরো-ক্লাটার মডারেটর স্ট্রিপ", pattern: "Clean Strip", description: "Ultra-clean single-row job cards." },
  { name: "Full Render + pg-boss Studio", nameBn: "ফুল রেন্ডার ও পিজি-বস স্টুডিও", pattern: "Full Studio", description: "Complete health, cron, 6 queues & 20-job log." },
];

export const A08_VARIETIES: A08VarietyConfig[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  code: `W-${String(idx + 1).padStart(3, "0")}`,
  ...item,
}));
