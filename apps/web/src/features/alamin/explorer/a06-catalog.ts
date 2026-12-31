export type A06Category =
  | "Monthly Billing Cards"
  | "P2P Settlement Tables"
  | "Payment & Dispute Flows"
  | "Trends & Visualizations"
  | "Executive Statement Studios";

export interface A06VarietyConfig {
  id: number; // 1..50
  code: string; // "S-001".."S-050"
  category: A06Category;
  name: string;
  nameBn: string;
  stack: string;
  theme: "light" | "dark" | "glass" | "warm" | "contrast";
  description: string;
}

const GROUPS: Array<{
  category: A06Category;
  items: Array<{ name: string; nameBn: string; stack: string; theme?: A06VarietyConfig["theme"]; description: string }>;
}> = [
  {
    category: "Monthly Billing Cards",
    items: [
      { name: "Estimated vs Final Split Card", nameBn: "প্রাক্কলিত বনাম চূড়ান্ত কার্ড", stack: "Stripe Billing", description: "Separates live current-month estimate from finalized dues." },
      { name: "Dual-Column Statement + Actions", nameBn: "দ্বি-কলাম স্টেটমেন্ট ও অ্যাকশন", stack: "Wise Layout", description: "Summary card on left, payer-host action rows on right." },
      { name: "Dark Fintech Statement Hub", nameBn: "ডার্ক ফিনটেক স্টেটমেন্ট", stack: "Dark Fintech", theme: "dark", description: "Slate-950 billing card with emerald/amber pills." },
      { name: "Glassmorphic Billing Bento", nameBn: "গ্লাস বিলিং বেনটো", stack: "Glass Bento", theme: "glass", description: "Frosted KPI tiles for Payable, Receivable & Due Date." },
      { name: "Warm Editorial Monthly Sheet", nameBn: "ওয়ার্ম এডিটোরিয়াল মাসিক শিট", stack: "Warm SaaS", theme: "warm", description: "Clean paper-toned monthly statement summary." },
      { name: "High-Contrast A11y Statement", nameBn: "হাই-কনট্রাস্ট স্টেটমেন্ট", stack: "WCAG AAA", theme: "contrast", description: "Bold borders and high-contrast Paid/Unpaid badges." },
      { name: "Invoice-Stub Monthly Card", nameBn: "ইনভয়েস-স্টাব মাসিক কার্ড", stack: "Invoice UI", description: "Formatted monthly invoice with 7-day due countdown." },
      { name: "Tabbed Month Switcher", nameBn: "ট্যাবড মাস সুইচার", stack: "shadcn Tabs", description: "Switch cleanly between Current (Est.) and Past Months." },
      { name: "Mobile Pocket Billing Bar", nameBn: "মোবাইল পকেট বিলিং", stack: "Mobile Dock", description: "Compact mobile summary with 1-tap 'দিয়েছি' CTA." },
      { name: "Accordion Month Breakdown", nameBn: "অ্যাকর্ডিয়ন মাস ব্রেকডাউন", stack: "AnimatePresence", description: "Expandable month rows revealing per-host settlements." },
    ],
  },
  {
    category: "P2P Settlement Tables",
    items: [
      { name: "Clean 4-Col Settlement Table", nameBn: "ক্লিন ৪-কলাম সেটেলমেন্ট টেবিল", stack: "TanStack Grid", description: "Month, Host/Rider pair, Due Date, and Action buttons." },
      { name: "Poisha-Exact Reconciliation Grid", nameBn: "পয়সা-নিখুঁত রিকনসিলিয়েশন গ্রিড", stack: "tabular-nums", theme: "dark", description: "Proves Settlement sum strictly equals Ledger sum." },
      { name: "Split Table + Due Countdown", nameBn: "টেবিল ও ৭-দিন কাউন্টডাউন", stack: "Split Grid", description: "Highlights 7-day dueAt window alongside settlement rows." },
      { name: "Key-Value P2P Pair List", nameBn: "কি-ভ্যালু পেয়ার লিস্ট", stack: "21st.dev List", theme: "glass", description: "Clean hairline rows for each Payer → Host pair." },
      { name: "Warm Ledger Comparison Table", nameBn: "ওয়ার্ম লেজার তুলনা টেবিল", stack: "Warm Table", theme: "warm", description: "Tabular view with txnRef and confirmation timestamps." },
      { name: "High-Contrast Audit Table", nameBn: "হাই-কনট্রাস্ট অডিট টেবিল", stack: "WCAG Table", theme: "contrast", description: "Maximum legibility for financial reconciliation." },
      { name: "Kanban Status Columns", nameBn: "কানবান স্ট্যাটাস কলাম", stack: "3-Col Kanban", description: "Groups settlements into Unpaid, Pending Confirm, Settled." },
      { name: "Timeline Settlement History", nameBn: "টাইমলাইন সেটেলমেন্ট হিস্ট্রি", stack: "Audit Timeline", description: "Chronological issued → paidAt → confirmedAt trail." },
      { name: "Sticky-Total Settlement Sheet", nameBn: "স্টিকি-টোটাল সেটেলমেন্ট শিট", stack: "Fintech Sheet", description: "Pinned total payable/receivable footer row." },
      { name: "Compact Mobile Pair Cards", nameBn: "কম্প্যাক্ট মোবাইল পেয়ার কার্ড", stack: "Mobile Cards", description: "Swipeable P2P settlement cards for phones." },
    ],
  },
  {
    category: "Payment & Dispute Flows",
    items: [
      { name: "1-Tap 'দিয়েছি' + 'পেয়েছি/পাইনি'", nameBn: "১-ট্যাপ দিয়েছি / পেয়েছি / পাইনি", stack: "Action Pills", description: "Explicit Rider Mark Paid and Host Confirm/Dispute." },
      { name: "Dispute Warning & Report Card", nameBn: "বিরোধ সতর্কতা ও রিপোর্ট কার্ড", stack: "Dispute Flow", description: "Shows paidAt cleared + auto-created Report on 'পাইনি'." },
      { name: "Dark Verification Stepper", nameBn: "ডার্ক ভেরিফিকেশন স্টেপার", stack: "Dark Stepper", theme: "dark", description: "3-step flow: Issued → Rider Paid → Host Confirmed." },
      { name: "Glass TxnRef Receipt Modal", nameBn: "গ্লাস ট্রানজেকশন রিসিট", stack: "Glass Receipt", theme: "glass", description: "Includes bKash/Nagad txnRef note before marking paid." },
      { name: "Warm Dual-Role Toggle View", nameBn: "ওয়ার্ম ডুয়াল-রোল টগল", stack: "Role Switcher", theme: "warm", description: "Preview both Passenger and Host sides cleanly." },
      { name: "High-Contrast Dispute Guard", nameBn: "হাই-কনট্রাস্ট ডিসপিউট গার্ড", stack: "WCAG Guard", theme: "contrast", description: "Prevents marking someone else's row as paid." },
      { name: "Progress-Bar Verification Rail", nameBn: "প্রোগ্রেস-বার ভেরিফিকেশন", stack: "Linear Rail", description: "Visualizes 7-day grace window before overdue lock." },
      { name: "Bento Payment + Dispute Hub", nameBn: "বেনটো পেমেন্ট ও বিরোধ হাব", stack: "Bento Hub", description: "Combines action buttons with Report status." },
      { name: "Ticket-Style Settlement Slip", nameBn: "টিকেট-স্টাইল সেটেলমেন্ট স্লিপ", stack: "Ticket Slip", description: "Compact slip showing txnRef and dueAt." },
      { name: "Mobile Bottom Action Sheet", nameBn: "মোবাইল বটম অ্যাকশন শিট", stack: "Mobile Sheet", description: "Thumb-friendly Paid / Dispute confirmation bar." },
    ],
  },
  {
    category: "Trends & Visualizations",
    items: [
      { name: "Recharts Monthly Trend Bars", nameBn: "রি-চার্টস মাসিক ট্রেন্ড বার", stack: "Recharts Bar", description: "Visualizes Oct, Nov, Dec monthly commute spending." },
      { name: "Donut Payable vs Receivable", nameBn: "ডোনাট দেয় বনাম প্রাপ্য রিং", stack: "SVG Donut", description: "Proportional ring comparing Payable vs Receivable." },
      { name: "Dark Area Spend Sparkline", nameBn: "ডার্ক এরিয়া স্পেন্ড চার্ট", stack: "Dark Chart", theme: "dark", description: "Smooth dark trend chart + finalized total." },
      { name: "Glass Proportional Balance Bar", nameBn: "গ্লাস প্রোপোরশনাল ব্যালেন্স", stack: "Glass Bar", theme: "glass", description: "Horizontal bar showing Paid vs Unpaid ratio." },
      { name: "Warm Waterfall Carry-Forward", nameBn: "ওয়ার্ম ওয়াটারফল ক্যারি-ফরওয়ার্ড", stack: "Waterfall UI", theme: "warm", description: "Shows post-issue adjustments carried to next month." },
      { name: "High-Contrast KPI + Bar", nameBn: "হাই-কনট্রাস্ট KPI ও বার", stack: "WCAG Chart", theme: "contrast", description: "Accessible high-contrast monthly comparison." },
      { name: "3-Tile Metric + Chart Bento", nameBn: "৩-টাইল মেট্রিক ও চার্ট বেনটো", stack: "Bento Chart", description: "Pairs Recharts bar chart with 7-day due KPI." },
      { name: "Table + Inline Sparkbars", nameBn: "টেবিল ও ইনলাইন স্পার্কবার", stack: "Hybrid Table", description: "Mini horizontal fill bars inside each month row." },
      { name: "Timeline + Monthly Savings", nameBn: "টাইমলাইন ও মাসিক সাশ্রয়", stack: "Timeline Chart", description: "Tracks monthly savings vs solo ride-hailing." },
      { name: "Compact Mobile Trend Pill", nameBn: "কম্প্যাক্ট মোবাইল ট্রেন্ড পিল", stack: "Mobile Chart", description: "Lightweight monthly summary pill + sparkbar." },
    ],
  },
  {
    category: "Executive Statement Studios",
    items: [
      { name: "Stripe Billing Executive Suite", nameBn: "স্ট্রাইপ বিলিং এক্সিকিউটিভ স্যুইট", stack: "Stripe Pro", description: "KPI strip + itemized table + 1-tap settlement." },
      { name: "Wise Multi-Party Ledger Hub", nameBn: "ওয়াইজ মাল্টি-পার্টি লেজার", stack: "Wise Pro", description: "Transparent P2P pairs with receipt & donut." },
      { name: "Linear Dark Financial Console", nameBn: "লিনিয়ার ডার্ক ফিন্যান্স কনসোল", stack: "Dark Studio", theme: "dark", description: "Keyboard-fast dark statement & audit trail." },
      { name: "Vercel Glassmorphic Billing", nameBn: "ভার্সেল গ্লাস বিলিং হাব", stack: "Glass Studio", theme: "glass", description: "Frosted Bento cards + Recharts monthly trend." },
      { name: "Editorial Warm Finance Sheet", nameBn: "এডিটোরিয়াল ওয়ার্ম ফিন্যান্স", stack: "Warm Studio", theme: "warm", description: "Calm serif-inspired financial statement." },
      { name: "Moderator Cron + Demo Studio", nameBn: "মডারেটর ক্রন ও ডেমো স্টুডিও", stack: "Admin Cron", description: "Includes CRON_SECRET-guarded month runner." },
      { name: "Step-by-Step Settlement Flow", nameBn: "ধাপে ধাপে সেটেলমেন্ট ফ্লো", stack: "Stepper Pro", description: "Guided Monthly Close -> Pay -> Host Confirm." },
      { name: "Kanban + Chart Finance Board", nameBn: "কানবান ও চার্ট ফিন্যান্স বোর্ড", stack: "Kanban Studio", description: "Status columns paired with monthly trend bar." },
      { name: "Ticket-Stub + Audit Trail", nameBn: "টিকেট-স্টাব ও অডিট ট্রেইল", stack: "Audit Studio", description: "Immutable statement slip + event history." },
      { name: "Power Mobile Statement Dock", nameBn: "পাওয়ার মোবাইল স্টেটমেন্ট", stack: "Mobile Studio", description: "Fast mobile-first monthly billing & pay bar." },
    ],
  },
];

export const A06_VARIETIES: A06VarietyConfig[] = (() => {
  const list: A06VarietyConfig[] = [];
  let id = 1;
  for (const group of GROUPS) {
    for (const item of group.items) {
      list.push({
        id,
        code: `S-${String(id).padStart(3, "0")}`,
        category: group.category,
        name: item.name,
        nameBn: item.nameBn,
        stack: item.stack,
        theme: item.theme ?? "light",
        description: item.description,
      });
      id++;
    }
  }
  return list;
})();

export const A06_CATEGORIES = GROUPS.map((g) => g.category);
