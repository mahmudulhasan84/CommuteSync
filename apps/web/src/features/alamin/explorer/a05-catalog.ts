export type A05Category =
  | "Attendance Checklists"
  | "Step-Gated Trip End"
  | "Immutable Ledgers"
  | "50% Fee & Adjustments"
  | "Pro Settlement Consoles";

export type A05LayoutMode =
  | "action-checklist"
  | "step-gated-rail"
  | "reconciliation-table"
  | "key-value-receipt"
  | "immutable-timeline"
  | "fee-cap-visualizer"
  | "moderator-adjustment"
  | "bento-settlement"
  | "split-attendance-ledger"
  | "mobile-driver-sheet";

export interface A05VarietyConfig {
  id: number; // 1..50
  code: string; // "L-001".."L-050"
  category: A05Category;
  name: string;
  nameBn: string;
  stack: string;
  theme: "light" | "dark" | "glass" | "warm" | "contrast";
  layoutMode: A05LayoutMode;
  description: string;
}

const GROUPS: Array<{
  category: A05Category;
  items: Array<{
    name: string;
    nameBn: string;
    stack: string;
    theme?: A05VarietyConfig["theme"];
    layoutMode: A05LayoutMode;
    description: string;
  }>;
}> = [
  {
    category: "Attendance Checklists",
    items: [
      { name: "Actionable Boarded/No-Show Rows", nameBn: "উপস্থিতি সেগমেন্টেড রো", stack: "21st.dev Item List", layoutMode: "action-checklist", description: "Explicit Boarded vs No-Show pill toggles per rider." },
      { name: "Split Attendance + Live Payout", nameBn: "উপস্থিতি ও লাইভ পেআউট স্প্লিট", stack: "Split Studio", layoutMode: "split-attendance-ledger", description: "Mark attendance on left, see host net credit update live." },
      { name: "Dark Night-Driver Checklist", nameBn: "ডার্ক নাইট-ড্রাইভার চেকলিস্ট", stack: "Dark Mode", theme: "dark", layoutMode: "action-checklist", description: "Low-glare dark checklist for evening ride completion." },
      { name: "Glassmorphic Rider Roll-Call", nameBn: "গ্লাস রাইডার রোল-কল", stack: "backdrop-blur", theme: "glass", layoutMode: "action-checklist", description: "Translucent attendance cards with pickup badges." },
      { name: "Warm Editorial Roll-Call", nameBn: "ওয়ার্ম এডিটোরিয়াল রোল-কল", stack: "Warm UI", theme: "warm", layoutMode: "split-attendance-ledger", description: "Soft paper-toned attendance & split summary." },
      { name: "High-Contrast A11y Checklist", nameBn: "হাই-কনট্রাস্ট চেকলিস্ট", stack: "WCAG AAA", theme: "contrast", layoutMode: "action-checklist", description: "Large bold touch targets to prevent mis-taps." },
      { name: "Tabular Attendance Matrix", nameBn: "টেবিল উপস্থিতি ম্যাট্রিক্স", stack: "TanStack Grid", layoutMode: "reconciliation-table", description: "Inline status pill selector in a crisp table." },
      { name: "Bento Attendance + Cap Cards", nameBn: "বেনটো উপস্থিতি ও ক্যাপ কার্ড", stack: "Bento UI", layoutMode: "bento-settlement", description: "Combines rider marks with 50% no-show fee guard." },
      { name: "Mobile Driver Closeout Sheet", nameBn: "মোবাইল ড্রাইভার ক্লোজআউট", stack: "Mobile Sheet", layoutMode: "mobile-driver-sheet", description: "Thumb-zone End Ride bar + rider status pills." },
      { name: "Step-Gated Attendance Check", nameBn: "ধাপ-ভিত্তিক উপস্থিতি যাচাই", stack: "Stepper Guard", layoutMode: "step-gated-rail", description: "Blocks End Ride until all ACCEPTED riders are marked." },
    ],
  },
  {
    category: "Step-Gated Trip End",
    items: [
      { name: "3-Stage Completion Rail", nameBn: "৩-ধাপ ট্রিপ শেষ রেল", stack: "21st.dev Stepper", layoutMode: "step-gated-rail", description: "Attendance Verified → Fare Settled → Trip Locked." },
      { name: "Dark Telemetry Completion Rail", nameBn: "ডার্ক টেলিমেট্রি রেল", stack: "Dark Stepper", theme: "dark", layoutMode: "step-gated-rail", description: "Night-mode stage tracker with UTC timestamps." },
      { name: "Glass Step-Gated Settlement", nameBn: "গ্লাস স্টেপ-গেটেড সেটেলমেন্ট", stack: "Glass Stepper", theme: "glass", layoutMode: "step-gated-rail", description: "Frosted progressive trip completion flow." },
      { name: "12-Hour Reminder + End Guard", nameBn: "১২-ঘণ্টা রিমাইন্ডার গার্ড", stack: "Alert + Split", layoutMode: "split-attendance-ledger", description: "Highlights 12h host reminder without auto-charging." },
      { name: "Warm Editorial Trip Closeout", nameBn: "ওয়ার্ম এডিটোরিয়াল ক্লোজআউট", stack: "Warm Stepper", theme: "warm", layoutMode: "step-gated-rail", description: "Calm guided trip completion workflow." },
      { name: "High-Contrast Pre-Departure Lock", nameBn: "হাই-কনট্রাস্ট লক গার্ড", stack: "WCAG Guard", theme: "contrast", layoutMode: "step-gated-rail", description: "Explicitly blocks completion before departureAt." },
      { name: "Bento Trip-End Command", nameBn: "বেনটো ট্রিপ-এন্ড কমান্ড", stack: "Bento Grid", layoutMode: "bento-settlement", description: "Status, riders, and End Ride CTA in one bento." },
      { name: "Receipt-First Completion", nameBn: "রিসিট-ফার্স্ট ট্রিপ শেষ", stack: "Receipt Flow", layoutMode: "key-value-receipt", description: "Previews exact ledger receipt before confirming." },
      { name: "Timeline-Locked Closeout", nameBn: "টাইমলাইন-লকড ক্লোজআউট", stack: "Audit Timeline", layoutMode: "immutable-timeline", description: "Locks trip and writes idempotent LedgerEntry." },
      { name: "Mobile Bottom-Dock End Ride", nameBn: "মোবাইল বটম-ডক রাইড শেষ", stack: "Mobile Dock", layoutMode: "mobile-driver-sheet", description: "Sticky bottom End Ride CTA for drivers." },
    ],
  },
  {
    category: "Immutable Ledgers",
    items: [
      { name: "TanStack Reconciliation Table", nameBn: "ট্যানস্ট্যাক রিকনসিলিয়েশন টেবিল", stack: "tabular-nums Grid", layoutMode: "reconciliation-table", description: "Sticky header/footer with right-aligned poisha." },
      { name: "Key-Value Receipt Summary", nameBn: "কি-ভ্যালু রিসিট সামারি", stack: "21st.dev Key-Value", layoutMode: "key-value-receipt", description: "Clean hairline-divided gross, fee & net payout." },
      { name: "Immutable Lock Audit Timeline", nameBn: "অপরিবর্তনীয় অডিট টাইমলাইন", stack: "Incident Timeline", layoutMode: "immutable-timeline", description: "Read-only Locked badge with event hashes." },
      { name: "Stripe-Grade Dark Ledger", nameBn: "স্ট্রাইপ-গ্রেড ডার্ক লেজার", stack: "Dark Fintech", theme: "dark", layoutMode: "reconciliation-table", description: "Slate-950 double-entry table with emerald credits." },
      { name: "Wise-Style Transparent Receipt", nameBn: "ওয়াইজ ট্রান্সপারেন্ট রিসিট", stack: "Fintech Receipt", theme: "glass", layoutMode: "key-value-receipt", description: "Crystal-clear breakdown of every poisha." },
      { name: "Warm Double-Entry Ledger", nameBn: "ওয়ার্ম ডাবল-এন্ট্রি লেজার", stack: "Warm Fintech", theme: "warm", layoutMode: "reconciliation-table", description: "High-legibility paper-toned ledger table." },
      { name: "High-Contrast Audit Sheet", nameBn: "হাই-কনট্রাস্ট অডিট শিট", stack: "WCAG Ledger", theme: "contrast", layoutMode: "key-value-receipt", description: "Bold black-on-white financial audit receipt." },
      { name: "Dark Immutable Event Log", nameBn: "ডার্ক অপরিবর্তনীয় ইভেন্ট লগ", stack: "Dark Timeline", theme: "dark", layoutMode: "immutable-timeline", description: "Developer-grade immutable ride.settle log." },
      { name: "Glassmorphic Ledger Bento", nameBn: "গ্লাস লেজার বেনটো", stack: "Glass Bento", theme: "glass", layoutMode: "bento-settlement", description: "Floating bento tiles for shares, fees & net." },
      { name: "Mobile Pocket Ledger Card", nameBn: "মোবাইল পকেট লেজার কার্ড", stack: "Mobile Receipt", layoutMode: "mobile-driver-sheet", description: "Compact mobile summary of finalized ledger." },
    ],
  },
  {
    category: "50% Fee & Adjustments",
    items: [
      { name: "Host-Share Fee Cap Visualizer", nameBn: "হোস্ট-শেয়ার ফি ক্যাপ ভিজুয়ালাইজার", stack: "Cap Meter", layoutMode: "fee-cap-visualizer", description: "Visualizes 50% late/no-show fee capped at hostShare." },
      { name: "Moderator ADJUSTMENT Drawer", nameBn: "মডারেটর অ্যাডজাস্টমেন্ট কার্ড", stack: "Audit Adjustment", layoutMode: "moderator-adjustment", description: "Appends reason-logged ADJUSTMENT without editing old rows." },
      { name: "Dark Fee-Cap Telemetry", nameBn: "ডার্ক ফি-ক্যাপ টেলিমেট্রি", stack: "Dark Meter", theme: "dark", layoutMode: "fee-cap-visualizer", description: "Shows chronological fee cap & unaffected riders." },
      { name: "Glass Moderator Dispute Panel", nameBn: "গ্লাস মডারেটর ডিসপিউট প্যানেল", stack: "Glass Audit", theme: "glass", layoutMode: "moderator-adjustment", description: "Clean adjustment form with immutable warning." },
      { name: "Warm Penalty Priority Queue", nameBn: "ওয়ার্ম পেনাল্টি প্রায়োরিটি কিউ", stack: "Warm Queue", theme: "warm", layoutMode: "fee-cap-visualizer", description: "Orders late cancellations chronologically." },
      { name: "High-Contrast Adjustment Log", nameBn: "হাই-কনট্রাস্ট অ্যাডজাস্টমেন্ট", stack: "WCAG Audit", theme: "contrast", layoutMode: "moderator-adjustment", description: "Explicit immutable ledger notice for moderators." },
      { name: "Split Fee-Cap + Table", nameBn: "স্প্লিট ফি-ক্যাপ ও টেবিল", stack: "Hybrid Audit", layoutMode: "reconciliation-table", description: "Proves other riders' shares never change." },
      { name: "Timeline Adjustment Trail", nameBn: "টাইমলাইন অ্যাডজাস্টমেন্ট ট্রেইল", stack: "Audit Trail", layoutMode: "immutable-timeline", description: "Links ADJUSTMENT entries directly to rideId." },
      { name: "Bento Fee & Adjustment Hub", nameBn: "বেনটো ফি ও অ্যাডজাস্টমেন্ট", stack: "Bento Hub", layoutMode: "bento-settlement", description: "At-a-glance fee cap and moderator controls." },
      { name: "Receipt with Adjustment Line", nameBn: "অ্যাডজাস্টমেন্ট লাইনসহ রিসিট", stack: "Receipt Line", layoutMode: "key-value-receipt", description: "Shows original share + moderator adjustment." },
    ],
  },
  {
    category: "Pro Settlement Consoles",
    items: [
      { name: "Uber Driver Trip Summary Pro", nameBn: "উবার ড্রাইভার ট্রিপ সামারি প্রো", stack: "Mobility Pro", layoutMode: "split-attendance-ledger", description: "Attendance + instant net driver payout split." },
      { name: "Stripe Connect Payout Console", nameBn: "স্ট্রাইপ কানেক্ট পেআউট কনসোল", stack: "Fintech Pro", layoutMode: "reconciliation-table", description: "Enterprise reconciliation table with sticky totals." },
      { name: "Linear Dark Audit Studio", nameBn: "লিনিয়ার ডার্ক অডিট স্টুডিও", stack: "Dark Studio", theme: "dark", layoutMode: "immutable-timeline", description: "Crisp dark audit timeline + immutable lock." },
      { name: "Vercel Bento Settlement Hub", nameBn: "ভার্সেল বেনটো সেটেলমেন্ট হাব", stack: "Glass Bento", theme: "glass", layoutMode: "bento-settlement", description: "Modern bento summary for Host & Riders." },
      { name: "Wise Key-Value Payout Sheet", nameBn: "ওয়াইজ কি-ভ্যালু পেআউট শিট", stack: "Key-Value UI", layoutMode: "key-value-receipt", description: "Clean 2-column financial breakdown." },
      { name: "Step-Gated Executive Closeout", nameBn: "স্টেপ-গেটেড এক্সিকিউটিভ ক্লোজআউট", stack: "Stepper Pro", layoutMode: "step-gated-rail", description: "Zero-mistake 3-stage ride completion." },
      { name: "Action-First Checklist Console", nameBn: "অ্যাকশন-ফার্স্ট চেকলিস্ট কনসোল", stack: "Item List Pro", layoutMode: "action-checklist", description: "Fast one-tap Boarded / No-Show marking." },
      { name: "Fee-Cap Protected Pro View", nameBn: "ফি-ক্যাপ প্রোটেক্টেড প্রো ভিউ", stack: "Cap Guard Pro", layoutMode: "fee-cap-visualizer", description: "Transparently displays hostShare fee ceiling." },
      { name: "Moderator Audit Command", nameBn: "মডারেটর অডিট কমান্ড", stack: "Admin Pro", layoutMode: "moderator-adjustment", description: "Dedicated immutable adjustment console." },
      { name: "Mobile Driver Pocket Console", nameBn: "মোবাইল ড্রাইভার পকেট কনসোল", stack: "Mobile Pro", layoutMode: "mobile-driver-sheet", description: "Fast thumb-friendly post-ride closeout." },
    ],
  },
];

export const A05_VARIETIES: A05VarietyConfig[] = (() => {
  const list: A05VarietyConfig[] = [];
  let id = 1;
  for (const group of GROUPS) {
    for (const item of group.items) {
      list.push({
        id,
        code: `L-${String(id).padStart(3, "0")}`,
        category: group.category,
        name: item.name,
        nameBn: item.nameBn,
        stack: item.stack,
        theme: item.theme ?? "light",
        layoutMode: item.layoutMode,
        description: item.description,
      });
      id++;
    }
  }
  return list;
})();

export const A05_CATEGORIES = GROUPS.map((g) => g.category);
