export interface A11VarietyConfig {
  id: number; // 1..50
  code: string; // "D-001".."D-050"
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<{ name: string; nameBn: string; pattern: string; description: string }> = [
  { name: "Zero-Results Smart Pool Pivot", nameBn: "স্মার্ট ডিমান্ড পুল পিভট কার্ড", pattern: "Empty Pivot", description: "Replaces 'No rides found' with 1-tap Join/Start CNG Pool (±15 min)." },
  { name: "±15-Min Time-Window Scrub Pill", nameBn: "±১৫ মিনিট সময়-উইন্ডো স্লাইডার", pattern: "Time Window", description: "Visualizes compatible ±15m commuters around your target departure." },
  { name: "Women-Only & Block-Safe Strip", nameBn: "মহিলা-সুরক্ষা ও ব্লক-সেফ স্ট্রিপ", pattern: "Safety Filter", description: "Women-Only pool toggle + silent block separation without leaking presence." },
  { name: "2-vs-3 Seat Per-Rider Estimator", nameBn: "২ বনাম ৩ আসন খরচ অনুমান", pattern: "Seat Estimator", description: "Shows ~৳100/ea (2 riders) vs ~৳67/ea (3 riders) before pooling." },
  { name: "Corridor & Date Auto-Matcher", nameBn: "স্টপ ও তারিখ অটো-ম্যাচার", pattern: "Pool Criteria", description: "Same pickup/drop stops, same date, ≤15m difference auto-grouped." },
  { name: "Single-Active-Pool Guard", nameBn: "একই সময়ে ১টি সক্রিয় পুল গার্ড", pattern: "Conflict Lock", description: "Prevents joining two overlapping active pools or rides at once." },
  { name: "2-Member Auto-PROPOSED Trigger", nameBn: "২ জনেই PROPOSED ট্রিগার কার্ড", pattern: "2-Member Gate", description: "Shows progress from OPEN (1) -> PROPOSED (2) -> MAX (3)." },
  { name: "CNG Interest Pulse Badge", nameBn: "সিএনজি আগ্রহী পালস ব্যাজ", pattern: "Pulse Badge", description: "Subtle live demand indicator: '1 other commuter looking nearby'." },
  { name: "Shared Route Intersection Venn", nameBn: "কমন রুট ও সময় ভেন পিল", pattern: "Common Window", description: "Highlights shared Kuril -> Malibag segment & 08:40-08:50 overlap." },
  { name: "Minimalist 1-Tap Pool Opt-In", nameBn: "মিনিমালিস্ট ১-ট্যাপ পুল অপ্ট-ইন", pattern: "Minimal Bar", description: "Compact single-row 'Interested in CNG Group' strip." },
  { name: "Progressive Seat-Dot Rail", nameBn: "সিট-ডট অ্যানোনিমাস রেইল", pattern: "Seat Dots", description: "● ● ○ (2 of 3 seats) with anonymized Verified Commuter pills." },
  { name: "Blurred-Glass Privacy-Locked Cards", nameBn: "ব্লার্ড প্রাইভেসি-লকড মেম্বার কার্ড", pattern: "Blur Lock", description: "Blurs co-rider names & phones until 100% of members confirm." },
  { name: "Auto-PROPOSED Countdown Ring", nameBn: "PROPOSED কনফার্মেশন টাইমার", pattern: "Confirm Timer", description: "Shows time remaining before unconfirmed PROPOSED pool cancels." },
  { name: "Masked Phone Placeholder Rows", nameBn: "মাস্কড ফোন নম্বর প্লেসহোল্ডার", pattern: "Phone Mask", description: "Displays 017**-****** with lock icon until CONFIRMED." },
  { name: "Under-2-Members OPEN Revert", nameBn: "সদস্য কমলে OPEN রিভার্ট কার্ড", pattern: "Revert Guard", description: "Explains: if someone leaves (<2 members), pool reverts to OPEN." },
  { name: "Time-Expired CANCELLED Notice", nameBn: "সময়-পার CANCELLED নোটিশ", pattern: "Expiry Notice", description: "Automatically marks unconfirmed pool CANCELLED past departure." },
  { name: "Bento 4-Tile Pool Status Hub", nameBn: "৪-টাইল বেনটো পুল হাব", pattern: "Bento Grid", description: "State (PROPOSED), Members (2/3), Window (±15m) & Privacy (Locked)." },
  { name: "Dark Telemetry Pool HUD", nameBn: "ডার্ক টেলিমেট্রি পুল HUD", pattern: "Dark HUD", description: "High-contrast obsidian pool state & quorum monitor." },
  { name: "Vertical Pool Lifecycle Rail", nameBn: "ভার্টিক্যাল পুল লাইফসাইকেল", pattern: "Timeline", description: "OPEN (1) -> PROPOSED (2) -> CONFIRMED (All Accept) -> Split." },
  { name: "Pre-Confirm Trust Metadata Card", nameBn: "পরিচয়-গোপন ট্রাস্ট ব্যাজ কার্ড", pattern: "Trust Signals", description: "Shows Verified Org & Reliability Score without revealing name/phone." },
  { name: "Mutual Consent Quorum Checklist", nameBn: "পারস্পরিক সম্মতি কোরাম চেকলিস্ট", pattern: "Quorum Check", description: "Lists You, Rider #2, Rider #3 with Accepted / Pending pills." },
  { name: "Two-Step Reveal Consent Notice", nameBn: "পরিচয় প্রকাশের সম্মতি নোটিশ", pattern: "Consent Notice", description: "Clarifies accepting shares name & phone once everyone accepts." },
  { name: "Quiet-Decline & Re-Pool Toast", nameBn: "নীরব প্রস্থান ও রিকভারি টোস্ট", pattern: "Quiet Exit", description: "Leave pool quietly without broadcasting reason; stay in ±15m search." },
  { name: "Curtain-Lift Identity Reveal", nameBn: "CONFIRMED পরিচয় ও ফোন আনলক", pattern: "Curtain Reveal", description: "Smoothly reveals full names & 1-tap Call/Copy once CONFIRMED." },
  { name: "Confirmed Group Handoff Dock", nameBn: "কনফার্মড গ্রুপ হ্যান্ডঅফ ডক", pattern: "Group Dock", description: "Pins pickup stop, departure & 'Split CNG Fare' CTA." },
  { name: "One-Tap Call & Copy Phone Strip", nameBn: "১-ট্যাপ কল ও নম্বর কপি স্ট্রিপ", pattern: "Contact Strip", description: "Unlocked co-rider phone numbers with instant Call/Copy buttons." },
  { name: "Who's Hailing the CNG Badge", nameBn: "সিএনজি কোঅর্ডিনেটর ব্যাজ", pattern: "Group Role", description: "Highlights confirmed group members ready at pickup stop." },
  { name: "Dual-Theme Lock vs Reveal Split", nameBn: "ডুয়াল-থিম লক বনাম আনলক স্প্লিট", pattern: "Hybrid Split", description: "Left: PROPOSED (Hidden) vs Right: CONFIRMED (Revealed)." },
  { name: "Accordion Member Quorum List", nameBn: "অ্যাকর্ডিয়ন পুল মেম্বার তালিকা", pattern: "Accordion", description: "Expand each pool to inspect acceptance status & fare share." },
  { name: "Mobile Thumb-Dock Accept Bar", nameBn: "মোবাইল থাম্ব-ডক কনফার্ম বার", pattern: "Mobile Dock", description: "One-handed Accept Pool / Leave Pool bottom bar." },
  { name: "Metered CNG Fare Numpad Sheet", nameBn: "সিএনজি ভাড়া এন্ট্রি নামপ্যাড", pattern: "Fare Input", description: "One rider enters actual CNG fare (৳200) -> instant group split." },
  { name: "Equal Split + Remainder-to-Payer", nameBn: "সমান ভাগ + বাকি পয়সা পেয়ারের কার্ড", pattern: "Remainder Rule", description: "৳200 ÷ 3: Co-riders ৳66 each, Payer ৳68 (৳66 + ৳2 remainder)." },
  { name: "Proportional 3-Segment Fare Bar", nameBn: "৩-সেগমেন্ট প্রোপোরশনাল ভাড়া বার", pattern: "Fare Bar", description: "Visualizes equal shares + remainder sliver on payer segment." },
  { name: "Peer Cash/bKash Settled Toggles", nameBn: "নগদ/বিকাশ সেটেল্ড টগল কার্ড", pattern: "Peer Settle", description: "Informational Paid/Owe pills between co-riders after CNG trip." },
  { name: "Entered-By Audit & Edit Guard", nameBn: "ভাড়া এন্ট্রি অডিট ও এডিট গার্ড", pattern: "Audit Line", description: "Shows 'Fare ৳200 entered by Rashedul' with typo-correction guard." },
  { name: "Interactive CNG Fare Calculator", nameBn: "ইন্টারেক্টিভ সিএনজি ভাড়া ক্যালকুলেটর", pattern: "Live Calc", description: "Adjust total fare & rider count (2 or 3) to preview exact split." },
  { name: "Poisha-Exact Remainder Receipt", nameBn: "পয়সা-নির্ভুল সিএনজি স্প্লিট রিসিট", pattern: "Receipt Style", description: "Monospace receipt showing exact integer poisha math." },
  { name: "2-Col Payer vs Co-Rider Split", nameBn: "২-কলাম পেয়ার বনাম কো-রাইডার", pattern: "Split Columns", description: "Left: What co-riders pay; Right: Payer share + remainder." },
  { name: "Payer Selector + Fare Submit", nameBn: "পেয়ার সিলেক্টর ও ভাড়া সাবমিট", pattern: "Payer Picker", description: "Choose who paid the CNG driver and submit actual fare." },
  { name: "Duplicate-Fare-Entry Lock", nameBn: "ডুপ্লিকেট ভাড়া এন্ট্রি লক কার্ড", pattern: "Single Entry", description: "Prevents two members from submitting conflicting CNG fares." },
  { name: "Off-Ledger Explicit Guardrail", nameBn: "মাসিক লেজার-বহির্ভূত সতর্কবার্তা", pattern: "Off-Ledger", description: "States: Direct CNG split ONLY — NOT added to Monthly Ledger." },
  { name: "Monthly Ledger vs CNG Comparison", nameBn: "মাসিক লেজার বনাম সিএনজি তুলনা", pattern: "Ledger Diff", description: "Side-by-side: Ride Shares (Ledger) vs CNG Pool (Direct Cash)." },
  { name: "Recharts Pool & Split Breakdown", nameBn: "রি-চার্টস পুল ও ভাড়া চার্ট", pattern: "Bar Chart", description: "Visualizes per-rider CNG share vs solo CNG fare savings." },
  { name: "Searchable Pool & Filter Matrix", nameBn: "সার্চেবল পুল ও স্ট্যাটাস ফিল্টার", pattern: "Filter Matrix", description: "Filter pools by OPEN / PROPOSED / CONFIRMED / Women-Only." },
  { name: "Kanban Pool State Board", nameBn: "৩-কলাম পুল স্ট্যাটাস কানবান", pattern: "Kanban Board", description: "Columns for OPEN, PROPOSED (Locked), and CONFIRMED (Revealed)." },
  { name: "Pro 5-Col Demand Pool Table", nameBn: "প্রো ৫-কলাম ডিমান্ড পুল টেবিল", pattern: "Data Table", description: "Date, Time, Members, Privacy State & Action columns." },
  { name: "WCAG AAA High-Contrast Pool Card", nameBn: "হাই-কনট্রাস্ট পুল ও স্প্লিট কার্ড", pattern: "WCAG AAA", description: "Bold black-on-white pool status and off-ledger fare split." },
  { name: "Glassmorphic Floating Pool Studio", nameBn: "গ্লাস ফ্লোটিং পুল কার্ড", pattern: "Backdrop Blur", description: "Frosted glass pool card with live privacy lock indicator." },
  { name: "4-Stage Pool State Stepper", nameBn: "৪-ধাপ পুল স্টেট স্টেপার", pattern: "State Stepper", description: "OPEN -> PROPOSED -> CONFIRMED -> FARE SPLIT." },
  { name: "Full A-11 Demand Pool Studio", nameBn: "ফুল A-11 ডিমান্ড পুল স্টুডিও", pattern: "Full Studio", description: "Unified ±15m pool, privacy lock/reveal & off-ledger CNG split." },
];

export const A11_VARIETIES: A11VarietyConfig[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  code: `D-${String(idx + 1).padStart(3, "0")}`,
  ...item,
}));
