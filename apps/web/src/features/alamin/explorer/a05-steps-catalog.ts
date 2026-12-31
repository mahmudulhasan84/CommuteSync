export interface A05StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A05StepVariety, "id">> = [
  // Step 1: End Ride & Attendance Marking (12)
  { step: 1, code: "A5-101", name: "Explicit উঠেছেন / আসেননি Toggles", nameBn: "উঠেছেন / আসেননি বাটন টগল", pattern: "Pill Toggles", description: "Host must mark every ACCEPTED rider before End Ride unlocks." },
  { step: 1, code: "A5-102", name: "Pre-Departure Lock Guard", nameBn: "যাত্রার আগে রাইড-শেষ লক", pattern: "Time Lock", description: "Disables End Ride until scheduled departure time has passed." },
  { step: 1, code: "A5-103", name: "Auto-Expire Pending Requests", nameBn: "বাকি REQUESTED স্বয়ংক্রিয় EXPIRED", pattern: "Auto Expire", description: "Shows remaining REQUESTED bookings converting to EXPIRED." },
  { step: 1, code: "A5-104", name: "CHECKED_IN Auto-COMPLETED", nameBn: "CHECKED_IN থেকে অটো-COMPLETED", pattern: "Check-In", description: "Riders already checked in automatically mark as COMPLETED." },
  { step: 1, code: "A5-105", name: "Attendance Progress Counter", nameBn: "উপস্থিতি যাচাই প্রোগ্রেস", pattern: "Progress Bar", description: "2 / 2 ACCEPTED riders marked -> End Ride button ready." },
  { step: 1, code: "A5-106", name: "Dark Host Attendance Console", nameBn: "ডার্ক উপস্থিতি কনসোল", pattern: "Dark HUD", description: "Obsidian attendance marking panel for host rides." },
  { step: 1, code: "A5-107", name: "Swipeable Rider Check-Off", nameBn: "রাইডার চেক-অফ সারি", pattern: "Check List", description: "Quick tap to mark Boarded vs No-Show per rider." },
  { step: 1, code: "A5-108", name: "Ticket-Stub Rider Attendance", nameBn: "টিকেট-স্টাব উপস্থিতি কার্ড", pattern: "Ticket Stubs", description: "Green-bordered Boarded vs Rose-bordered No-Show stubs." },
  { step: 1, code: "A5-109", name: "Host-Only 403 Permission Guard", nameBn: "শুধু Host রোল সুরক্ষা", pattern: "Role Guard", description: "Verifies only ride Host can trigger End Ride & settle." },
  { step: 1, code: "A5-110", name: "Bento Attendance Summary", nameBn: "বেনটো উপস্থিতি সামারি", pattern: "Bento Grid", description: "Boarded, No-Show, and Auto-Expired counts at a glance." },
  { step: 1, code: "A5-111", name: "Mobile Thumb-Dock End Ride", nameBn: "মোবাইল থাম্ব-ডক রাইড শেষ", pattern: "Mobile Dock", description: "Bottom fixed End Ride & Settle action bar." },
  { step: 1, code: "A5-112", name: "WCAG AAA Attendance List", nameBn: "হাই-কনট্রাস্ট উপস্থিতি তালিকা", pattern: "WCAG AAA", description: "Bold black-on-white Boarded / No-Show selector." },

  // Step 2: ride.settle & 50% Late/No-Show Fee Cap (12)
  { step: 2, code: "A5-201", name: "Split Attendance + Live Receipt", nameBn: "লাইভ সেটেলমেন্ট রিসিট কার্ড", pattern: "Live Receipt", description: "Updates Host Net Credit & 50% No-Show fee live as you toggle." },
  { step: 2, code: "A5-202", name: "50% Fee Cap vs Host Share", nameBn: "৫০% ফি ও হোস্ট-শেয়ার ক্যাপ", pattern: "Fee Cap", description: "Fees never exceed Host share; excess dropped in cancel-time order." },
  { step: 2, code: "A5-203", name: "Other-Riders-Unchanged Shield", nameBn: "অন্য যাত্রীর ভাগ অপরিবর্তিত গার্ড", pattern: "Rider Shield", description: "Proves No-Show fee reduces Host share only — other riders unchanged." },
  { step: 2, code: "A5-204", name: "Pro 4-Col Settlement Table", nameBn: "৪-কলাম সেটেলমেন্ট টেবিল", pattern: "Data Table", description: "User, Entry Type (SHARE/LATE_FEE), Status & Amount (৳)." },
  { step: 2, code: "A5-205", name: "Proportional Payout Bar", nameBn: "প্রোপোরশনাল পে-আউট বার", pattern: "Stacked Bar", description: "Boarded Rider Shares (৳120) + 50% Late Fee (৳50) = ৳170." },
  { step: 2, code: "A5-206", name: "Dark Settle Engine Terminal", nameBn: "ডার্ক সেটেল ইঞ্জিন টার্মিনাল", pattern: "Dark CLI", description: "Monospace pg-boss ride.settle ledger output." },
  { step: 2, code: "A5-207", name: "maxShare × 50% Formula Pill", nameBn: "maxShare × ৫০% ফি সূত্র পিল", pattern: "Formula Pill", description: "Transparently shows late/no-show fee calculation." },
  { step: 2, code: "A5-208", name: "Bento Settlement KPIs", nameBn: "বেনটো সেটেলমেন্ট KPI", pattern: "Bento Grid", description: "Boarded Shares, Fee Credits, Cap Limit & Host Net." },
  { step: 2, code: "A5-209", name: "Cancel-Order Priority Queue", nameBn: "বাতিলের ক্রম অনুযায়ী ফি ক্যাপ", pattern: "FIFO Cap", description: "When total fees > hostShare, applies earliest cancellations first." },
  { step: 2, code: "A5-210", name: "Accordion Fee Breakdown", nameBn: "অ্যাকর্ডিয়ন ফি ব্রেকডাউন", pattern: "Accordion", description: "Expand each rider entry to inspect SHARE vs LATE_FEE math." },
  { step: 2, code: "A5-211", name: "Glassmorphic Payout Studio", nameBn: "গ্লাস পে-আউট স্টুডিও", pattern: "Backdrop Blur", description: "Frosted glass live settlement breakdown." },
  { step: 2, code: "A5-212", name: "WCAG AAA Settlement Ledger", nameBn: "হাই-কনট্রাস্ট সেটেলমেন্ট লেজার", pattern: "WCAG AAA", description: "Bold black-on-white settlement summary." },

  // Step 3: 12-Hour Host Reminder & Host-Cancel Zero Entries (12)
  { step: 3, code: "A5-301", name: "12-Hour Gentle Reminder Banner", nameBn: "১২-ঘণ্টা রিমাইন্ডার ব্যানার", pattern: "Reminder", description: "Reminds Host after 12h if unclosed — never auto-charges anyone." },
  { step: 3, code: "A5-302", name: "No-Auto-Charge Guarantee", nameBn: "স্বয়ংক্রিয় চার্জ-মুক্ত গ্যারান্টি", pattern: "Safety Guard", description: "Assures Host & riders that unclosed rides never trigger auto-billing." },
  { step: 3, code: "A5-303", name: "Host-Canceled Zero-Entry Card", nameBn: "হোস্ট বাতিলে ০-এন্ট্রি কার্ড", pattern: "Cancel Rule", description: "When Host cancels a ride, 0 LedgerEntry rows are created." },
  { step: 3, code: "A5-304", name: "Countdown Since Ride Departure", nameBn: "রাইড শেষের সময়-গণনা কার্ড", pattern: "Elapsed Timer", description: "Shows elapsed hours since departure and reminder threshold (12h)." },
  { step: 3, code: "A5-305", name: "2-Col Active vs Host-Canceled", nameBn: "সম্পন্ন বনাম হোস্ট-বাতিল তুলনা", pattern: "Split Diff", description: "Completed -> Ledger entries; Host Canceled -> Zero entries." },
  { step: 3, code: "A5-306", name: "Dark Lifecycle Reminder HUD", nameBn: "ডার্ক রিমাইন্ডার HUD", pattern: "Dark HUD", description: "Obsidian status for 12h reminder & cancel zero-charge." },
  { step: 3, code: "A5-307", name: "Notification Toast Preview", nameBn: "রিমাইন্ডার নোটিফিকেশন টোস্ট", pattern: "Toast Alert", description: "Friendly Host reminder notification with 1-tap Open Ride." },
  { step: 3, code: "A5-308", name: "3-Step Post-Ride Timeline", nameBn: "৩-ধাপ ট্রিপ-পরবর্তী টাইমলাইন", pattern: "Timeline", description: "Departed -> 12h Reminder (if open) -> Host Marks & Settles." },
  { step: 3, code: "A5-309", name: "Warm Editorial Reminder Card", nameBn: "ওয়ার্ম রিমাইন্ডার কার্ড", pattern: "Warm Card", description: "Calm reminder to close yesterday's ride." },
  { step: 3, code: "A5-310", name: "Compact Reminder Status Pill", nameBn: "কম্প্যাক্ট রিমাইন্ডার পিল", pattern: "Status Pill", description: "Single-line '12h Reminder Sent · No Auto-Charge'." },
  { step: 3, code: "A5-311", name: "Bento Safeguard Rules", nameBn: "বেনটো সুরক্ষা নিয়মাবলি", pattern: "Bento Grid", description: "12h Reminder Only, Zero Auto-Charge, Cancel = 0 Entries." },
  { step: 3, code: "A5-312", name: "WCAG AAA Reminder Card", nameBn: "হাই-কনট্রাস্ট রিমাইন্ডার কার্ড", pattern: "WCAG AAA", description: "Bold black-on-white 12h reminder & cancel guard." },

  // Step 4: Immutable Ledger & Moderator ADJUSTMENT (12)
  { step: 4, code: "A5-401", name: "Immutable Lock + Mod Adjustment", nameBn: "অপরিবর্তনীয় লেজার ও অ্যাডজাস্টমেন্ট", pattern: "Immutable Lock", description: "Entries cannot be edited/deleted; Moderator adds ADJUSTMENT with reason." },
  { step: 4, code: "A5-402", name: "Idempotent Double-Settle Proof", nameBn: "ডুপ্লিকেট-মুক্ত সেটেল প্রমাণ", pattern: "Idempotent", description: "Running ride.settle twice produces identical ledger entries." },
  { step: 4, code: "A5-403", name: "Moderator Adjustment Form", nameBn: "মডারেটর ADJUSTMENT ফর্ম", pattern: "Mod Form", description: "Select user, amount (+/- poisha) & mandatory reason note." },
  { step: 4, code: "A5-404", name: "Audit Trail With Reason Notes", nameBn: "কারণসহ অডিট ট্রেইল তালিকা", pattern: "Audit Trail", description: "Displays SHARE, LATE_FEE, and ADJUSTMENT rows chronologically." },
  { step: 4, code: "A5-405", name: "Unique Key (rideId+userId+type)", nameBn: "ইউনিক লেজার-কী সুরক্ষা", pattern: "DB Unique", description: "Shows unique constraint preventing duplicate ledger writes." },
  { step: 4, code: "A5-406", name: "Dark Immutable Ledger HUD", nameBn: "ডার্ক ইমিউটেবল লেজার HUD", pattern: "Dark HUD", description: "Obsidian append-only ledger log with ADJUSTMENT tag." },
  { step: 4, code: "A5-407", name: "2-Col Original vs Adjustment", nameBn: "মূল এন্ট্রি বনাম অ্যাডজাস্টমেন্ট", pattern: "Split Diff", description: "Left: Original locked entry; Right: +ADJUSTMENT correction." },
  { step: 4, code: "A5-408", name: "Append-Only Timeline", nameBn: "অ্যাপেন্ড-অনলি লেজার টাইমলাইন", pattern: "Timeline", description: "Visualizes append-only financial audit history." },
  { step: 4, code: "A5-409", name: "Pro 5-Col Immutable Table", nameBn: "৫-কলাম ইমিউটেবল টেবিল", pattern: "Data Table", description: "ID, Type, Amount, Reason Note & Lock Status." },
  { step: 4, code: "A5-410", name: "Ticket-Stub Adjustment Row", nameBn: "টিকেট-স্টাব অ্যাডজাস্টমেন্ট", pattern: "Ticket Stub", description: "Left-bordered ADJUSTMENT entry with moderator reason." },
  { step: 4, code: "A5-411", name: "Glassmorphic Audit Shield", nameBn: "গ্লাস অডিট সুরক্ষা শিল্ড", pattern: "Backdrop Blur", description: "Frosted card highlighting append-only ledger integrity." },
  { step: 4, code: "A5-412", name: "WCAG AAA Immutable Ledger", nameBn: "হাই-কনট্রাস্ট ইমিউটেবল লেজার", pattern: "WCAG AAA", description: "Bold black-on-white append-only ledger & adjustment notice." },
];

export const A05_STEP_VARIETIES: A05StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
