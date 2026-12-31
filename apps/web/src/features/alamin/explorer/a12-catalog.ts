export interface A12VarietyConfig {
  id: number; // 1..50
  code: string; // "E-001".."E-050"
  step: 1 | 2 | 3 | 4;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<{ step: 1 | 2 | 3 | 4; name: string; nameBn: string; pattern: string; description: string }> = [
  // Step 1: Score & New Member Badge (1..12)
  { step: 1, name: "Circular Radial Score + New Member", nameBn: "রেডিয়াল স্কোর রিং ও নতুন সদস্য ব্যাজ", pattern: "Radial Ring", description: "Displays 80% (0.80) ring with 'নতুন সদস্য' badge when <5 events." },
  { step: 1, name: "BlaBlaCar-Style Trust Tier Badge", nameBn: "ট্রাস্ট টিয়ার ব্যাজ কার্ড", pattern: "Trust Tier", description: "Shows New Member -> Reliable -> Verified Ambassador tiers." },
  { step: 1, name: "Live Formula Equation Pill", nameBn: "লাইভ স্কোর সূত্র পিল", pattern: "Formula Pill", description: "Transparently shows COMPLETED / Total = Score (0.80 default if <5)." },
  { step: 1, name: "5-Event Unlock Progress Bar", nameBn: "৫-ইভেন্ট আনলক প্রোগ্রেস বার", pattern: "Unlock Bar", description: "Shows 3/5 countable events completed; 0.80 default active." },
  { step: 1, name: "Horizontal Color Score Gauge", nameBn: "হরিজন্টাল স্কোর গেজ মিটার", pattern: "Linear Gauge", description: "0% to 100% color-coded reliability meter with pointer." },
  { step: 1, name: "Dual-Role Host vs Rider Split", nameBn: "হোস্ট বনাম রাইডার স্কোর স্প্লিট", pattern: "Role Split", description: "Compares Host reliability (95%) and Rider score (80% New)." },
  { step: 1, name: "Minimalist Header Score Pill", nameBn: "মিনিমালিস্ট হেডার স্কোর পিল", pattern: "Header Pill", description: "Compact '★ 80% · নতুন সদস্য' pill for profile headers." },
  { step: 1, name: "Dark Telemetry Score HUD", nameBn: "ডার্ক টেলিমেট্রি স্কোর HUD", pattern: "Dark HUD", description: "Obsidian developer-grade display of SCORE=0.80 & WINDOW=20." },
  { step: 1, name: "Warm Editorial Trust Digest", nameBn: "ওয়ার্ম এডিটোরিয়াল ট্রাস্ট কার্ড", pattern: "Warm Card", description: "Calm paper-toned summary of your last 20 rides." },
  { step: 1, name: "Recharts Reliability Trend", nameBn: "রি-চার্টস রিলায়েবিলিটি ট্রেন্ড", pattern: "Bar Chart", description: "Visualizes score consistency across recent ride weeks." },
  { step: 1, name: "Glassmorphic Floating Score", nameBn: "গ্লাস ফ্লোটিং স্কোর কার্ড", pattern: "Backdrop Blur", description: "Frosted glass card with 80% score and New Member tag." },
  { step: 1, name: "WCAG AAA High-Contrast Score", nameBn: "হাই-কনট্রাস্ট স্কোর ব্যাজ", pattern: "WCAG AAA", description: "Bold black-on-white 0.80 reliability card." },

  // Step 2: Event Breakdown & 2-Hour Grace (13..25)
  { step: 2, name: "4-Tile Bento Event Matrix", nameBn: "৪-টাইল বেনটো ইভেন্ট ম্যাট্রিক্স", pattern: "Bento Grid", description: "On-Time, Late Cancel, No-Show, and Excluded counts." },
  { step: 2, name: "2-Hour Early-Cancel Grace Banner", nameBn: "২-ঘণ্টা আগাম বাতিল ছাড় ব্যানার", pattern: "2h Grace", description: "Explains cancellations >2h before departure are NOT penalized." },
  { step: 2, name: "Last-20-Events Sliding Dots", nameBn: "শেষ ২০ ইভেন্ট স্লাইডিং ডট", pattern: "20-Dot Rail", description: "20 color-coded dots representing the active reliability window." },
  { step: 2, name: "Proportional Event Stacked Bar", nameBn: "প্রোপোরশনাল ইভেন্ট বার", pattern: "Stacked Bar", description: "Single horizontal bar showing On-Time vs Penalty ratio." },
  { step: 2, name: "Duplicate-Event Idempotency Shield", nameBn: "ডুপ্লিকেট ইভেন্ট সুরক্ষা শিল্ড", pattern: "Idempotency", description: "Guarantees the same ride+event type is never recorded twice." },
  { step: 2, name: "Host vs Rider Penalty Breakdown", nameBn: "হোস্ট বনাম রাইডার পেনাল্টি", pattern: "Penalty Split", description: "Separates HOST_LATE_CANCEL from passenger LATE_CANCEL." },
  { step: 2, name: "Counted vs Ignored Events Split", nameBn: "গণ্য বনাম বাদ দেওয়া ইভেন্ট", pattern: "Two-Col Split", description: "Left: Counted in last 20; Right: >2h Grace & Excluded." },
  { step: 2, name: "Interactive 2-Hour Grace Slider", nameBn: "ইন্টারেক্টিভ ২-ঘণ্টা ছাড় স্লাইডার", pattern: "Grace Calc", description: "Slide cancellation time (3h vs 30m) to see penalty rule." },
  { step: 2, name: "3-Column Event Kanban", nameBn: "৩-কলাম ইভেন্ট কানবান বোর্ড", pattern: "Kanban Board", description: "Columns for On-Time, Penalties, and Grace/Excluded." },
  { step: 2, name: "Ticket-Stub Metric Counters", nameBn: "টিকেট-স্টাব মেট্রিক কার্ড", pattern: "Ticket Stubs", description: "Left-bordered counters for each reliability event type." },
  { step: 2, name: "Traffic-Light Reliability Matrix", nameBn: "ট্রাফিক-লাইট ইভেন্ট ম্যাট্রিক্স", pattern: "Status Matrix", description: "Green On-Time, Amber Late Cancel, Red No-Show indicators." },
  { step: 2, name: "SVG Donut of Last 20 Rides", nameBn: "শেষ ২০ রাইডের ডোনাট চার্ট", pattern: "SVG Donut", description: "Circular ring breaking down countable ride outcomes." },
  { step: 2, name: "Zero-Penalty Clean Streak Card", nameBn: "জিরো-পেনাল্টি ক্লিন স্ট্রিক", pattern: "Streak Card", description: "Celebrates consecutive on-time rides with zero late cancels." },

  // Step 3: Event Source Inspector (26..37)
  { step: 3, name: "Accordion Event Source Inspector", nameBn: "অ্যাকর্ডিয়ন ইভেন্ট উৎস ইন্সপেক্টর", pattern: "Accordion", description: "Click any number to inspect exact route, ride date & note." },
  { step: 3, name: "Pro 5-Col Event Source Table", nameBn: "প্রো ৫-কলাম উৎস টেবিল", pattern: "Data Table", description: "Route, Date (Dhaka), Type, Note, and Counted Status." },
  { step: 3, name: "Vertical Event Audit Timeline", nameBn: "ভার্টিক্যাল ইভেন্ট অডিট টাইমলাইন", pattern: "Timeline", description: "Chronological node-and-rail proof of every score number." },
  { step: 3, name: "Searchable Event Source Filter", nameBn: "সার্চেবল ইভেন্ট উৎস ফিল্টার", pattern: "Filter Matrix", description: "Search by route name and filter ON_TIME / PENALTY / EXCLUDED." },
  { step: 3, name: "Why Is My Score 80% Explainer", nameBn: "স্কোরের কারণ ব্যাখ্যা ড্রয়ার", pattern: "Score Proof", description: "Links every numerator/denominator number to its source ride." },
  { step: 3, name: "Click-to-Inspect Source Chips", nameBn: "ক্লিক-টু-ইন্সপেক্ট উৎস চিপ", pattern: "Source Chips", description: "Compact chips linking each count directly to ride logs." },
  { step: 3, name: "Dual-Theme Audit Split", nameBn: "ডুয়াল-থিম অডিট স্প্লিট", pattern: "Hybrid Split", description: "Light score summary paired with dark monospace event log." },
  { step: 3, name: "Ride-Card Linked Proof Strip", nameBn: "রাইড-কার্ড যুক্ত প্রমাণ স্ট্রিপ", pattern: "Linked Proof", description: "Shows 'Kuril → Malibag · 30 Dec' tag on every event row." },
  { step: 3, name: "Sticky-Header 20-Event Log", nameBn: "স্টিকি-হেডার ২০-ইভেন্ট লগ", pattern: "Sticky Table", description: "Scrollable 20-event audit table with pinned column headers." },
  { step: 3, name: "Badge-First Source Rows", nameBn: "ব্যাজ-ফার্স্ট উৎস তালিকা", pattern: "Badge Strip", description: "High-clarity ON_TIME / LATE_CANCEL / EXCLUDED badges." },
  { step: 3, name: "Mobile Thumb-Friendly Source Card", nameBn: "মোবাইল ইভেন্ট উৎস কার্ড", pattern: "Mobile Card", description: "Clean vertical stack of source rides for small screens." },
  { step: 3, name: "Structured Audit Proof Card", nameBn: "স্ট্রাকচার্ড অডিট প্রুফ কার্ড", pattern: "Audit Proof", description: "Printable summary showing exact source of every metric." },

  // Step 4: Appeal & Blockade/Waterlogging Exclusion (38..50)
  { step: 4, name: "Inline Penalty Appeal Form", nameBn: "ইনলাইন পেনাল্টি আপিল ফর্ম", pattern: "Appeal Form", description: "Select a penalty event, enter appeal reason, and submit." },
  { step: 4, name: "Blockade & Waterlogging Quick Chips", nameBn: "অবরোধ ও জলাবদ্ধতা কুইক চিপ", pattern: "Excuse Chips", description: "1-tap tags for অবরোধ (Blockade) or জলাবদ্ধতা (Waterlogging)." },
  { step: 4, name: "Before-vs-After Score Preview", nameBn: "বাদ দেওয়ার আগে ও পরের স্কোর", pattern: "Recalc Diff", description: "Shows 75% -> 100% live recalculation once excluded=true." },
  { step: 4, name: "Moderator Exclusion Workbench", nameBn: "মডারেটর ইভেন্ট বাদ দেওয়ার প্যানেল", pattern: "Mod Exclude", description: "Allows moderator to toggle excluded=true for disruptions." },
  { step: 4, name: "Appeal Status Tracker Stepper", nameBn: "আপিল স্ট্যাটাস ট্র্যাকার স্টেপার", pattern: "Appeal Steps", description: "Submitted -> Moderator Review -> Excluded & Recalculated." },
  { step: 4, name: "Strikethrough Excluded Event Row", nameBn: "বাদ দেওয়া ইভেন্ট স্ট্রাইকথ্রু", pattern: "Excluded Row", description: "Crosses out waived penalty with 'EXCLUDED (Waterlogging)'." },
  { step: 4, name: "Citywide Disruption Amnesty", nameBn: "শহরব্যাপী অবরোধ/জলাবদ্ধতা ছাড়", pattern: "Amnesty Card", description: "Highlights moderator amnesty during Dhaka waterlogging/blockade." },
  { step: 4, name: "2-Col Appeal vs Mod Decision", nameBn: "২-কলাম আপিল ও মডারেটর সিদ্ধান্ত", pattern: "Decision Split", description: "Left: Rider appeal text; Right: Moderator exclusion action." },
  { step: 4, name: "One-Tap Exclude for Blockade", nameBn: "১-ট্যাপ অবরোধ ছাড় বাটন", pattern: "Quick Waive", description: "Instant moderator button to waive blockade late-cancel." },
  { step: 4, name: "Appeal Approved & Recalc Toast", nameBn: "আপিল মঞ্জুর ও স্কোর আপডেট", pattern: "Success Toast", description: "Instant confirmation when excluded=true raises score." },
  { step: 4, name: "Already-Excluded Lock Guard", nameBn: "ইতিমধ্যে বাদ দেওয়া লক গার্ড", pattern: "Locked Waive", description: "Prevents duplicate appeals on already excluded events." },
  { step: 4, name: "Monochrome Ink Appeal Ledger", nameBn: "মনোক্রম আপিল অডিট লেজার", pattern: "Ink Editorial", description: "Crisp black-and-white record of appeals & exclusions." },
  { step: 4, name: "Full A-12 Reliability Studio", nameBn: "ফুল A-12 রিলায়েবিলিটি স্টুডিও", pattern: "Full Studio", description: "Complete score, 4-metric breakdown, source log & appeals." },
];

export const A12_VARIETIES: A12VarietyConfig[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  code: `E-${String(idx + 1).padStart(3, "0")}`,
  ...item,
}));
