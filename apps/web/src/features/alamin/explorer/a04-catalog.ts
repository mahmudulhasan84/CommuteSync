export type A04Category =
  | "Segment Split Bars"
  | "Charts & Gauges"
  | "Receipt & Splitwise"
  | "Interactive Estimators"
  | "Full Cost Studios";

export type A04LayoutMode =
  | "proportional-bar"
  | "segment-matrix"
  | "donut-ring"
  | "splitwise-receipt"
  | "bar-chart"
  | "comparison-table"
  | "bento-cards"
  | "waterfall-steps"
  | "slider-gauge"
  | "mobile-pill-dock";

export interface A04VarietyConfig {
  id: number; // 1..50
  code: string; // "C-001".."C-050"
  category: A04Category;
  name: string;
  nameBn: string;
  stack: string;
  theme: "light" | "dark" | "glass" | "warm" | "contrast";
  layoutMode: A04LayoutMode;
  description: string;
}

const GROUPS: Array<{
  category: A04Category;
  items: Array<{
    name: string;
    nameBn: string;
    stack: string;
    theme?: A04VarietyConfig["theme"];
    layoutMode: A04LayoutMode;
    description: string;
  }>;
}> = [
  {
    category: "Segment Split Bars",
    items: [
      { name: "Proportional 4km/6km Split Bar", nameBn: "প্রোপোরশনাল ৪/৬ কিমি বার", stack: "Tailwind Flex Bar", layoutMode: "proportional-bar", description: "Visualizes Host ৳120, Full ৳120, 2nd Seg ৳60." },
      { name: "Segment Occupancy Matrix", nameBn: "সেগমেন্ট অকুপ্যান্সি ম্যাট্রিক্স", stack: "2-Seg Grid", layoutMode: "segment-matrix", description: "Shows per-segment headcount & floored poisha." },
      { name: "Dark Neon Split Bar", nameBn: "ডার্ক নিয়ন স্প্লিট বার", stack: "Dark Mode", theme: "dark", layoutMode: "proportional-bar", description: "High-contrast glowing segments on dark canvas." },
      { name: "Glassmorphic Segment Strip", nameBn: "গ্লাস সেগমেন্ট স্ট্রিপ", stack: "backdrop-blur", theme: "glass", layoutMode: "segment-matrix", description: "Translucent segment cards with live totals." },
      { name: "Warm Editorial Cost Bar", nameBn: "ওয়ার্ম এডিটোরিয়াল কস্ট বার", stack: "Warm SaaS", theme: "warm", layoutMode: "proportional-bar", description: "Soft paper-toned proportional split bar." },
      { name: "High-Contrast A11y Segments", nameBn: "হাই-কনট্রাস্ট সেগমেন্ট", stack: "WCAG AAA", theme: "contrast", layoutMode: "segment-matrix", description: "Bold borders for instant readability." },
      { name: "Waterfall Segment Addition", nameBn: "ওয়াটারফল সেগমেন্ট ধাপ", stack: "Step Breakdown", layoutMode: "waterfall-steps", description: "Adds Seg 0 (4km) + Seg 1 (6km) step by step." },
      { name: "Bento Segment + Max Share", nameBn: "বেনটো সেগমেন্ট ও ম্যাক্স শেয়ার", stack: "Bento Grid", layoutMode: "bento-cards", description: "Asymmetric bento cards for Host & Riders." },
      { name: "Table-Driven Segment Ledger", nameBn: "টেবিল-ভিত্তিক সেগমেন্ট হিসাব", stack: "Pro Table", layoutMode: "comparison-table", description: "Tabular proof that hostShare + Σshares = 300." },
      { name: "Mobile Pill Segment Dock", nameBn: "মোবাইল পিল সেগমেন্ট ডক", stack: "Mobile Dock", layoutMode: "mobile-pill-dock", description: "Compact bottom-docked fare summary." },
    ],
  },
  {
    category: "Charts & Gauges",
    items: [
      { name: "SVG Donut Share Ring", nameBn: "এসভিজি ডোনাট শেয়ার রিং", stack: "SVG Donut", layoutMode: "donut-ring", description: "Circular 40% / 40% / 20% share ring." },
      { name: "Clean Recharts Column Chart", nameBn: "ক্লিন রি-চার্টস কলাম চার্ট", stack: "Recharts Bar", layoutMode: "bar-chart", description: "Animated bar chart with unclipped top labels." },
      { name: "Slider + Live Max-Share Gauge", nameBn: "স্লাইডার ও ম্যাক্স-শেয়ার গেজ", stack: "Interactive Gauge", layoutMode: "slider-gauge", description: "Slide trip cost & watch max share adjust." },
      { name: "Dark Donut Telemetry Chart", nameBn: "ডার্ক ডোনাট টেলিমেট্রি", stack: "Dark SVG", theme: "dark", layoutMode: "donut-ring", description: "Luminous cyan/amber/emerald ring on dark." },
      { name: "Glassmorphic Bar Comparison", nameBn: "গ্লাস বার কম্প্যারিশন", stack: "Glass Chart", theme: "glass", layoutMode: "bar-chart", description: "Frosted container around live bar chart." },
      { name: "Warm Waterfall Cost Chart", nameBn: "ওয়ার্ম ওয়াটারফল চার্ট", stack: "Warm UI", theme: "warm", layoutMode: "waterfall-steps", description: "Visualizes floor rounding + host remainder." },
      { name: "High-Contrast Gauge Meter", nameBn: "হাই-কনট্রাস্ট গেজ মিটার", stack: "WCAG Meter", theme: "contrast", layoutMode: "slider-gauge", description: "Bold max-share gauge for pre-booking clarity." },
      { name: "Bento Chart + Savings Card", nameBn: "বেনটো চার্ট ও সেভিংস কার্ড", stack: "Bento UI", layoutMode: "bento-cards", description: "Shows solo fare vs shared max share savings." },
      { name: "Dark Waterfall Segment Bars", nameBn: "ডার্ক ওয়াটারফল বার", stack: "Dark Waterfall", theme: "dark", layoutMode: "waterfall-steps", description: "Step-by-step night mode cost waterfall." },
      { name: "Compact Mobile Ring Card", nameBn: "কম্প্যাক্ট মোবাইল রিং কার্ড", stack: "Mobile SVG", layoutMode: "mobile-pill-dock", description: "Small donut + max share pill for phones." },
    ],
  },
  {
    category: "Receipt & Splitwise",
    items: [
      { name: "Splitwise-Style Share Receipt", nameBn: "স্প্লিটওয়াইজ স্টাইল রিসিট", stack: "Receipt UI", layoutMode: "splitwise-receipt", description: "Itemized paper receipt with exact 120/120/60." },
      { name: "Dark Fintech Ledger Receipt", nameBn: "ডার্ক ফিনটেক লেজার রিসিট", stack: "Dark Fintech", theme: "dark", layoutMode: "splitwise-receipt", description: "Stripe/Wise inspired dark itemized breakdown." },
      { name: "Warm Paper Commute Receipt", nameBn: "ওয়ার্ম পেপার কমিউট রিসিট", stack: "Editorial Receipt", theme: "warm", layoutMode: "splitwise-receipt", description: "Clean thermal-receipt aesthetic." },
      { name: "Glassmorphic Invoice Split", nameBn: "গ্লাস ইনভয়েস স্প্লিট", stack: "Glass Receipt", theme: "glass", layoutMode: "splitwise-receipt", description: "Frosted breakdown showing ৳300 total invariant." },
      { name: "Pro Comparison Breakdown Table", nameBn: "প্রো তুলনা ব্রেকডাউন টেবিল", stack: "Data Table", layoutMode: "comparison-table", description: "Compares Solo vs 2-Rider vs 3-Rider shares." },
      { name: "Poisha-Exact Audit Receipt", nameBn: "পয়সা-নিখুঁত অডিট রিসিট", stack: "@commutesync/core", theme: "contrast", layoutMode: "comparison-table", description: "Shows integer poisha + BDT side by side." },
      { name: "Solo-vs-Shared Savings Bento", nameBn: "সোলো বনাম শেয়ার্ড সেভিংস", stack: "Bento Savings", layoutMode: "bento-cards", description: "Highlights ৳150 max vs ৳120 actual share." },
      { name: "Step-by-Step Formula Proof", nameBn: "ধাপে ধাপে সূত্রের প্রমাণ", stack: "Formula Card", layoutMode: "waterfall-steps", description: "Shows 120+120+60 = 300 transparently." },
      { name: "Segment-by-Segment Receipt", nameBn: "অংশভিত্তিক রিসিট ম্যাট্রিক্স", stack: "Matrix Receipt", layoutMode: "segment-matrix", description: "Breaks Seg 0 (৳120) and Seg 1 (৳180)." },
      { name: "Quick Pill Share Summary", nameBn: "কুইক পিল শেয়ার সামারি", stack: "Pill Dock", layoutMode: "mobile-pill-dock", description: "One-glance pill badges for each participant." },
    ],
  },
  {
    category: "Interactive Estimators",
    items: [
      { name: "Pre-Booking Max Share Slider", nameBn: "বুকিংয়ের আগে ম্যাক্স শেয়ার স্লাইডার", stack: "Interactive Slider", layoutMode: "slider-gauge", description: "Drag trip cost & pick segments live." },
      { name: "Dynamic Rider-Count Simulator", nameBn: "যাত্রী-সংখ্যা সিমুলেটর", stack: "Live Simulator", layoutMode: "proportional-bar", description: "See your share drop as more riders join." },
      { name: "Dark Interactive Cost Tuner", nameBn: "ডার্ক ইন্টারেক্টিভ কস্ট টিউনার", stack: "Dark Slider", theme: "dark", layoutMode: "slider-gauge", description: "Smooth dark range slider + max share badge." },
      { name: "Glass Segment Range Picker", nameBn: "গ্লাস সেগমেন্ট রেঞ্জ পিকার", stack: "Glass Controls", theme: "glass", layoutMode: "segment-matrix", description: "Click start & end segments to quote max share." },
      { name: "Live Bar Chart + Cost Input", nameBn: "লাইভ বার চার্ট ও ইনপুট", stack: "Recharts + Form", layoutMode: "bar-chart", description: "Instant chart update on every keystroke." },
      { name: "Warm Interactive Quote Card", nameBn: "ওয়ার্ম ইন্টারেক্টিভ কোট", stack: "Warm Controls", theme: "warm", layoutMode: "donut-ring", description: "Soft warm card with live donut update." },
      { name: "High-Contrast Fare Calculator", nameBn: "হাই-কনট্রাস্ট ভাড়া ক্যালকুলেটর", stack: "WCAG Calc", theme: "contrast", layoutMode: "bar-chart", description: "Bold accessible fare estimator." },
      { name: "Bento Live Cost Estimator", nameBn: "বেনটো লাইভ কস্ট এস্টিমেটর", stack: "Bento Calc", layoutMode: "bento-cards", description: "Combines controls, max share & savings." },
      { name: "Table-Based Scenario Estimator", nameBn: "টেবিল সিনারিও এস্টিমেটর", stack: "Scenario Table", layoutMode: "comparison-table", description: "Compare 1-rider vs 2-rider cost columns." },
      { name: "Thumb-Friendly Mobile Estimator", nameBn: "মোবাইল থাম্ব এস্টিমেটর", stack: "Mobile Slider", layoutMode: "mobile-pill-dock", description: "Easy mobile slider + sticky max share." },
    ],
  },
  {
    category: "Full Cost Studios",
    items: [
      { name: "Stripe-Grade Cost Studio", nameBn: "স্ট্রাইপ-গ্রেড কস্ট স্টুডিও", stack: "Fintech Pro", layoutMode: "splitwise-receipt", description: "Crisp financial precision for pre-booking." },
      { name: "Wise Transparent Fee Studio", nameBn: "ওয়াইজ ট্রান্সপারেন্ট ফি স্টুডিও", stack: "Transparent UI", layoutMode: "waterfall-steps", description: "Zero hidden math — every poisha explained." },
      { name: "Vercel Bento Cost Analytics", nameBn: "ভার্সেল বেনটো অ্যানালিটিক্স", stack: "Glass Bento", theme: "glass", layoutMode: "bento-cards", description: "Modern bento grid with live share cards." },
      { name: "Dark Telemetry Cost Console", nameBn: "ডার্ক টেলিমেট্রি কস্ট কনসোল", stack: "Dark Pro", theme: "dark", layoutMode: "bar-chart", description: "Night-mode Recharts + segment telemetry." },
      { name: "Splitwise Executive Studio", nameBn: "স্প্লিটওয়াইজ এক্সিকিউটিভ স্টুডিও", stack: "Pro Matrix", layoutMode: "segment-matrix", description: "Full 4km + 6km visual segment studio." },
      { name: "Radial Gauge Cost Studio", nameBn: "রেডিয়াল গেজ কস্ট স্টুডিও", stack: "SVG Donut", layoutMode: "donut-ring", description: "Percentage-first visual split studio." },
      { name: "Pro Data Audit Cost View", nameBn: "প্রো ডেটা অডিট কস্ট ভিউ", stack: "Audit Table", layoutMode: "comparison-table", description: "Complete table + poisha sum verification." },
      { name: "Editorial Warm Cost Studio", nameBn: "এডিটোরিয়াল ওয়ার্ম কস্ট স্টুডিও", stack: "Warm Editorial", theme: "warm", layoutMode: "proportional-bar", description: "Calm proportional bar with clear Bengali copy." },
      { name: "Power Slider Max-Share Studio", nameBn: "পাওয়ার স্লাইডার স্টুডিও", stack: "Gauge Studio", layoutMode: "slider-gauge", description: "Interactive range controls + instant quote." },
      { name: "Ultra-Compact Mobile Cost Card", nameBn: "আল্ট্রা-কম্প্যাক্ট মোবাইল কার্ড", stack: "Mobile Dock", layoutMode: "mobile-pill-dock", description: "Zero-clutter mobile-first cost card." },
    ],
  },
];

export const A04_VARIETIES: A04VarietyConfig[] = (() => {
  const list: A04VarietyConfig[] = [];
  let id = 1;
  for (const group of GROUPS) {
    for (const item of group.items) {
      list.push({
        id,
        code: `C-${String(id).padStart(3, "0")}`,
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

export const A04_CATEGORIES = GROUPS.map((g) => g.category);
