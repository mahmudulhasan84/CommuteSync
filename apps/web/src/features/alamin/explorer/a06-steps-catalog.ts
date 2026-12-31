export interface A06StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A06StepVariety, "id">> = [
  // Step 1: Monthly Statement & Estimated Current Month (12)
  { step: 1, code: "A6-101", name: "Closed vs প্রাক্কলিত Split Card", nameBn: "সমাপ্ত বনাম প্রাক্কলিত মাস কার্ড", pattern: "Split Card", description: "Closed months show official statement; current month marked 'প্রাক্কলিত' (Estimated)." },
  { step: 1, code: "A6-102", name: "Asia/Dhaka Month Boundary Badge", nameBn: "Asia/Dhaka মাস-সীমা ব্যাজ", pattern: "Timezone Pill", description: "Assigns rides to month using Asia/Dhaka date, not UTC." },
  { step: 1, code: "A6-103", name: "Payable vs Receivable Dual KPI", nameBn: "দেয় বনাম প্রাপ্য ডুয়াল KPI", pattern: "KPI Pair", description: "Highlights totalPayable and totalReceivable side-by-side." },
  { step: 1, code: "A6-104", name: "Idempotent Statement Guard", nameBn: "ডুপ্লিকেট-মুক্ত স্টেটমেন্ট গার্ড", pattern: "Unique Key", description: "Unique (userId + month) prevents duplicate statement issuance." },
  { step: 1, code: "A6-105", name: "Editorial Bank-Style Statement", nameBn: "এডিটোরিয়াল ব্যাংক স্টেটমেন্ট", pattern: "Bank Sheet", description: "Clean header with issuedAt timestamp and net balance." },
  { step: 1, code: "A6-106", name: "Dark Ledger Statement HUD", nameBn: "ডার্ক স্টেটমেন্ট HUD", pattern: "Dark HUD", description: "Obsidian monthly statement summary with neon status." },
  { step: 1, code: "A6-107", name: "Estimated Live Meter", nameBn: "চলতি মাসের প্রাক্কলিত মিটার", pattern: "Live Meter", description: "Tracks ongoing month rides before month-end close." },
  { step: 1, code: "A6-108", name: "Monthly Archive Pill Strip", nameBn: "মাসিক আর্কাইভ পিল স্ট্রিপ", pattern: "Month Tabs", description: "Switch between Closed past months and current Estimated month." },
  { step: 1, code: "A6-109", name: "Ticket-Stub Statement Summary", nameBn: "টিকেট-স্টাব স্টেটমেন্ট সামারি", pattern: "Ticket Stubs", description: "Left-bordered cards for Payable, Receivable, and Net." },
  { step: 1, code: "A6-110", name: "Bento Monthly Overview", nameBn: "বেনটো মাসিক ওভারভিউ", pattern: "Bento Grid", description: "4-tile summary: Month, Payable, Receivable, Issued Date." },
  { step: 1, code: "A6-111", name: "Glassmorphic Statement Card", nameBn: "গ্লাস স্টেটমেন্ট কার্ড", pattern: "Backdrop Blur", description: "Frosted glass card with clear 'প্রাক্কলিত' badge." },
  { step: 1, code: "A6-112", name: "WCAG AAA Statement Sheet", nameBn: "হাই-কনট্রাস্ট স্টেটমেন্ট শিট", pattern: "WCAG AAA", description: "Bold black-on-white statement totals for high readability." },

  // Step 2: Rider-Host Pair Settlement & 7-Day Due Date (12)
  { step: 2, code: "A6-201", name: "Pair Settlement + 7-Day Due Pill", nameBn: "পেয়ার সেটেলমেন্ট ও ৭ দিন মেয়াদ", pattern: "Pair Card", description: "One Settlement per Rider–Host pair; dueAt = issuedAt + 7 days." },
  { step: 2, code: "A6-202", name: "Zero-Amount Auto-Skip Guard", nameBn: "০ টাকা হলে সেটেলমেন্ট বাদ", pattern: "Zero Guard", description: "Skips creating Settlement rows when pair net amount is ৳0." },
  { step: 2, code: "A6-203", name: "Post-Issue Adjustment Rollover", nameBn: "ইস্যু-পরবর্তী সংশোধন পরের মাসে", pattern: "Rollover", description: "Late adjustments to a closed month carry into next statement." },
  { step: 2, code: "A6-204", name: "Ledger = Settlement Reconciliation", nameBn: "লেজার = সেটেলমেন্ট যোগফল মিল", pattern: "Reconcile", description: "Proves ΣSettlements equals net LedgerEntries with 0 poisha drift." },
  { step: 2, code: "A6-205", name: "Pro 4-Col Pair Settlement Table", nameBn: "৪-কলাম পেয়ার সেটেলমেন্ট টেবিল", pattern: "Data Table", description: "Payer, Host, Amount (৳), and Due Date columns." },
  { step: 2, code: "A6-206", name: "Dark Settlement Matrix", nameBn: "ডার্ক সেটেলমেন্ট ম্যাট্রিক্স", pattern: "Dark CLI", description: "Monospace unique (month+payerId+hostId) pair rows." },
  { step: 2, code: "A6-207", name: "7-Day Countdown Timeline", nameBn: "৭-দিনের মেয়াদ টাইমলাইন", pattern: "Countdown", description: "Visualizes Issued -> Grace Window (7d) -> Due Date." },
  { step: 2, code: "A6-208", name: "Accordion Pair Breakdown", nameBn: "অ্যাকর্ডিয়ন পেয়ার ব্রেকডাউন", pattern: "Accordion", description: "Expand each Rider–Host pair to inspect underlying rides." },
  { step: 2, code: "A6-209", name: "Payer -> Host Flow Diagram", nameBn: "যাত্রী → হোস্ট পেমেন্ট ফ্লো", pattern: "Flow Strip", description: "Shows exact net direction between each Rider and Host." },
  { step: 2, code: "A6-210", name: "Bento Pair Rules Grid", nameBn: "বেনটো পেয়ার নিয়মাবলি", pattern: "Bento Grid", description: "Unique Pair, Skip ৳0, +7d Due, Next-Month Rollover." },
  { step: 2, code: "A6-211", name: "Receipt-Style Pair Voucher", nameBn: "রিসিট স্টাইল পেয়ার ভাউচার", pattern: "Dashed Receipt", description: "Dashed voucher showing Pair ID, Amount, and Due Date." },
  { step: 2, code: "A6-212", name: "WCAG AAA Pair Ledger", nameBn: "হাই-কনট্রাস্ট পেয়ার তালিকা", pattern: "WCAG AAA", description: "High-contrast tabular pair settlement list." },

  // Step 3: 'দিয়েছি' / 'পেয়েছি' / 'পাইনি' Confirmation & Dispute (12)
  { step: 3, code: "A6-301", name: "Interactive দিয়েছি / পেয়েছি / পাইনি", nameBn: "দিয়েছি / পেয়েছি / পাইনি অ্যাকশন", pattern: "Action Pills", description: "Rider marks 'দিয়েছি' (paidAt + txnRef); Host marks 'পেয়েছি' or 'পাইনি'." },
  { step: 3, code: "A6-302", name: "TxnRef Input + দিয়েছি Modal Strip", nameBn: "TxnRef ইনপুটসহ 'দিয়েছি' ফর্ম", pattern: "Txn Form", description: "Optional bKash/Nagad TxnRef stored with paidAt timestamp." },
  { step: 3, code: "A6-303", name: "পাইনি Dispute Trigger Card", nameBn: "'পাইনি' চাপলে বিরোধ ও paidAt খালি", pattern: "Dispute Guard", description: "Host 'পাইনি' clears paidAt and opens a Dispute Report." },
  { step: 3, code: "A6-304", name: "Own-Row Ownership Lock", nameBn: "শুধু নিজের সারিতে বাটন অ্যাক্সেস", pattern: "Row Guard", description: "Rider sees 'দিয়েছি' on own payer row; Host sees 'পেয়েছি/পাইনি' on own row." },
  { step: 3, code: "A6-305", name: "3-Stage Settlement Stepper", nameBn: "৩-ধাপ পেমেন্ট স্টেপার", pattern: "Stepper", description: "Unpaid -> Marked Paid (paidAt) -> Host Confirmed (confirmedAt)." },
  { step: 3, code: "A6-306", name: "Dark Confirmation Console", nameBn: "ডার্ক কনফার্মেশন কনসোল", pattern: "Dark HUD", description: "Obsidian live state transitions for paidAt & confirmedAt." },
  { step: 3, code: "A6-307", name: "2-Col Rider vs Host Action Split", nameBn: "যাত্রী বনাম হোস্ট অ্যাকশন স্প্লিট", pattern: "Split View", description: "Left: Rider controls; Right: Host verification controls." },
  { step: 3, code: "A6-308", name: "Warm Editorial Dispute Alert", nameBn: "ওয়ার্ম বিরোধ সতর্কতা কার্ড", pattern: "Warm Alert", description: "Shows when Host flags 'পাইনি' and notifies Moderator." },
  { step: 3, code: "A6-309", name: "Compact Status & Action Row", nameBn: "কম্প্যাক্ট স্ট্যাটাস ও অ্যাকশন সারি", pattern: "Compact Row", description: "Single-line pair row with inline action buttons." },
  { step: 3, code: "A6-310", name: "Bento Confirmation Matrix", nameBn: "বেনটো কনফার্মেশন ম্যাট্রিক্স", pattern: "Bento Grid", description: "Cards for Pending, Paid-Unconfirmed, Confirmed, and Disputed." },
  { step: 3, code: "A6-311", name: "Mobile Bottom Confirmation Bar", nameBn: "মোবাইল পেমেন্ট কনফার্ম বার", pattern: "Mobile Dock", description: "Thumb-friendly 'দিয়েছি' and TxnRef bar." },
  { step: 3, code: "A6-312", name: "WCAG AAA Confirmation Table", nameBn: "হাই-কনট্রাস্ট কনফার্মেশন টেবিল", pattern: "WCAG AAA", description: "Bold accessible controls for Rider and Host actions." },

  // Step 4: CRON_SECRET 401 & Moderator Month Picker Demo (12)
  { step: 4, code: "A6-401", name: "Moderator Month Picker + Run", nameBn: "মডারেটর মাস পিকার ও রান বাটন", pattern: "Mod Runner", description: "Moderator selects YYYY-MM and runs cost.monthly in demo mode." },
  { step: 4, code: "A6-402", name: "CRON_SECRET 401 Security Gate", nameBn: "CRON_SECRET ছাড়া 401 সুরক্ষা", pattern: "Auth Gate", description: "Rejects unauthenticated /api/cron/monthly calls with HTTP 401." },
  { step: 4, code: "A6-403", name: "2-Col Cron vs Moderator Auth", nameBn: "Cron বনাম মডারেটর অথ তুলনা", pattern: "Auth Split", description: "External Cron requires CRON_SECRET; Demo uses Moderator role." },
  { step: 4, code: "A6-404", name: "Dark Cron Execution Terminal", nameBn: "ডার্ক ক্রন এক্সিকিউশন টার্মিনাল", pattern: "Dark CLI", description: "Shows POST /api/cron/monthly response codes (401 vs 200)." },
  { step: 4, code: "A6-405", name: "Batch Run Result Receipt", nameBn: "ব্যাচ রান রেজাল্ট রিসিট", pattern: "Run Receipt", description: "Displays statementsCreated, settlementsCreated & duration." },
  { step: 4, code: "A6-406", name: "Month Chip Selector + Trigger", nameBn: "মাস চিপ সিলেক্টর ও ট্রিগার", pattern: "Chip Picker", description: "Quick-pick recent months to trigger cost.monthly job." },
  { step: 4, code: "A6-407", name: "Dry-Run vs Live Run Toggle", nameBn: "ডেমো রান বনাম লাইভ ক্রন টগল", pattern: "Mode Toggle", description: "Compare scheduled cron vs manual moderator demo trigger." },
  { step: 4, code: "A6-408", name: "pg-boss Job Queue Status Pill", nameBn: "pg-boss জব কিউ স্ট্যাটাস পিল", pattern: "Queue Pill", description: "Shows cost.monthly job enqueued and completed." },
  { step: 4, code: "A6-409", name: "Bento Cron & Security KPIs", nameBn: "বেনটো ক্রন ও সিকিউরিটি KPI", pattern: "Bento Grid", description: "CRON_SECRET Check, Target Month, Idempotency, Ledger Sum." },
  { step: 4, code: "A6-410", name: "Timeline: Month End -> Cron -> Issue", nameBn: "মাস শেষ → ক্রন → ইস্যু টাইমলাইন", pattern: "Timeline", description: "End of Dhaka month -> CRON_SECRET verified -> Statements issued." },
  { step: 4, code: "A6-411", name: "Glassmorphic Cron Control Card", nameBn: "গ্লাস ক্রন কন্ট্রোল কার্ড", pattern: "Backdrop Blur", description: "Frosted glass panel for moderator monthly billing demo." },
  { step: 4, code: "A6-412", name: "WCAG AAA Moderator Cron Panel", nameBn: "হাই-কনট্রাস্ট মডারেটর ক্রন প্যানেল", pattern: "WCAG AAA", description: "Bold black-on-white month selector and security status." },
];

export const A06_STEP_VARIETIES: A06StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
