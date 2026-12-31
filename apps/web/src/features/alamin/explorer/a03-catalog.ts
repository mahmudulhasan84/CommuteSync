export type A03Category =
  | "Search & Filter Bars"
  | "Match Result Cards"
  | "Comparison & Spotlight"
  | "Empty State & Fallback"
  | "Full Composite Studios";

export type A03LayoutMode =
  | "flight-cards"
  | "rank-bars"
  | "radial-gauge"
  | "spotlight-compare"
  | "kanban-tiers"
  | "data-table"
  | "split-map-list"
  | "bento-grid"
  | "timeline-rail"
  | "mobile-deck";

export interface A03VarietyConfig {
  id: number; // 1..50
  code: string; // "M-001".."M-050"
  category: A03Category;
  name: string;
  nameBn: string;
  stack: string;
  theme: "light" | "dark" | "glass" | "warm" | "contrast";
  layoutMode: A03LayoutMode;
  defaultEmpty?: boolean;
  description: string;
}

const GROUPS: Array<{
  category: A03Category;
  items: Array<{
    name: string;
    nameBn: string;
    stack: string;
    theme?: A03VarietyConfig["theme"];
    layoutMode: A03LayoutMode;
    defaultEmpty?: boolean;
    description: string;
  }>;
}> = [
  {
    category: "Search & Filter Bars",
    items: [
      { name: "Command-Toolbar Single Row", nameBn: "সিঙ্গেল-রো কমান্ড টুলবার", stack: "21st.dev Toolbar", layoutMode: "flight-cards", description: "Compact single-row filter bar with inline spinner." },
      { name: "Floating Glass Pill Search", nameBn: "ফ্লোটিং গ্লাস পিল সার্চ", stack: "HeroUI + Blur", theme: "glass", layoutMode: "bento-grid", description: "Translucent floating search pill over match grid." },
      { name: "Faceted Quick-Filter Chips", nameBn: "ফ্যাসেটেড কুইক-ফিল্টার চিপস", stack: "Tailwind Chips", layoutMode: "rank-bars", description: "Instant chips: Fastest, Least Walk, Top Host." },
      { name: "Dual-Stop Swap (From ⇄ To)", nameBn: "ডুয়াল স্টপ সোয়াপ (⇄)", stack: "Motion Swap", layoutMode: "split-map-list", description: "Swap pickup & dropoff stops with 1 click." },
      { name: "Slider-Driven Flex & Walk Tuner", nameBn: "স্লাইডার ফ্লেক্স ও হাঁটা টিউনার", stack: "Range Sliders", layoutMode: "radial-gauge", description: "Live flex-minute and max-walk range sliders." },
      { name: "Dark Spotlight Search Bar", nameBn: "ডার্ক স্পটলাইট সার্চ", stack: "Dark Mode", theme: "dark", layoutMode: "flight-cards", description: "Sleek dark command bar with glowing cyan badges." },
      { name: "Warm Editorial Filter Header", nameBn: "ওয়ার্ম এডিটোরিয়াল ফিল্টার", stack: "Warm SaaS", theme: "warm", layoutMode: "timeline-rail", description: "Soft paper-toned search bar above timeline." },
      { name: "High-Contrast A11y Search", nameBn: "হাই-কনট্রাস্ট সার্চ বার", stack: "WCAG AAA", theme: "contrast", layoutMode: "data-table", description: "Bold borders and large touch targets." },
      { name: "Segmented Commute Presets", nameBn: "সেগমেন্টেড রুট প্রিসেট", stack: "Preset Pills", layoutMode: "spotlight-compare", description: "One-tap Morning Office / Campus presets." },
      { name: "Mobile Thumb-Zone Search", nameBn: "মোবাইল থাম্ব-জোন সার্চ", stack: "Mobile Deck", layoutMode: "mobile-deck", description: "Compact mobile-first search & swipeable cards." },
    ],
  },
  {
    category: "Match Result Cards",
    items: [
      { name: "Flight-Style Hybrid Route Card", nameBn: "ফ্লাইট-স্টাইল রুট কার্ড", stack: "TravelCard UI", layoutMode: "flight-cards", description: "Floating -top-3 score badge + route dot timeline." },
      { name: "Visual 0–100 Rank Bars", nameBn: "০–১০০ হরিজন্টাল র‍্যাংক বার", stack: "21st.dev Rank Bars", layoutMode: "rank-bars", description: "Left 0–100 progress bar with overlap details." },
      { name: "Radial Donut Score Gauges", nameBn: "রাউন্ড ডোনাট স্কোর গেজ", stack: "SVG Donut", layoutMode: "radial-gauge", description: "Circular SVG match percentage ring on each card." },
      { name: "Bento Telemetry Match Grid", nameBn: "বেনটো টেলিমেট্রি ম্যাচ গ্রিড", stack: "shadcn Bento", theme: "glass", layoutMode: "bento-grid", description: "2-column bento cards with score & host trust." },
      { name: "Vertical Departure Timeline", nameBn: "ভার্টিক্যাল টাইমলাইন ম্যাচ", stack: "timeline-3", layoutMode: "timeline-rail", description: "Chronological node-and-rail match results." },
      { name: "Dark Neon Match Cards", nameBn: "ডার্ক নিয়ন ম্যাচ কার্ড", stack: "Dark Mode Pro", theme: "dark", layoutMode: "rank-bars", description: "Glowing emerald/cyan score bars on dark canvas." },
      { name: "Pro High-Density Data Table", nameBn: "প্রো হাই-ডেনসিটি টেবিল", stack: "TanStack Style", layoutMode: "data-table", description: "Sortable rows with score, walk, diff, cost." },
      { name: "Warm Ticket-Stub Cards", nameBn: "ওয়ার্ম টিকেট-স্টাব কার্ড", stack: "Editorial UI", theme: "warm", layoutMode: "flight-cards", description: "Boarding-pass style match cards." },
      { name: "Glassmorphic Score-Split Cards", nameBn: "গ্লাস স্কোর-স্প্লিট কার্ড", stack: "45+35+20 Breakdown", theme: "glass", layoutMode: "radial-gauge", description: "Shows walk, time & reliability sub-scores." },
      { name: "Mobile Swipeable Match Deck", nameBn: "মোবাইল সোয়াইপ ম্যাচ ডেক", stack: "Snap Cards", layoutMode: "mobile-deck", description: "Horizontal snap cards for quick thumb pick." },
    ],
  },
  {
    category: "Comparison & Spotlight",
    items: [
      { name: "Spotlight #1 Best Match Card", nameBn: "স্পটলাইট #১ সেরা ম্যাচ", stack: "Spotlight UI", layoutMode: "spotlight-compare", description: "Elevates top match with accent border & breakdown." },
      { name: "3-Tier Kanban Match Columns", nameBn: "৩-টিয়ার কানবান কলাম (Strong/Good)", stack: "Kanban Board", layoutMode: "kanban-tiers", description: "Groups matches into 90+, 75–89, and <75 tiers." },
      { name: "Split Map + Synced Match List", nameBn: "স্প্লিট ম্যাপ ও ম্যাচ তালিকা", stack: "Airbnb Split", layoutMode: "split-map-list", description: "Route corridor preview synced with ranked cards." },
      { name: "Dark Side-by-Side Comparator", nameBn: "ডার্ক সাইড-বাই-সাইড তুলনা", stack: "Dark Compare", theme: "dark", layoutMode: "spotlight-compare", description: "Compare top 3 rides side-by-side on dark UI." },
      { name: "High-Contrast Comparison Table", nameBn: "হাই-কনট্রাস্ট তুলনা টেবিল", stack: "WCAG Table", theme: "contrast", layoutMode: "data-table", description: "Clear tabular comparison of walk & time diff." },
      { name: "Glass Bento Top-3 Podium", nameBn: "গ্লাস বেনটো টপ-৩ পোডিয়াম", stack: "Glass Bento", theme: "glass", layoutMode: "bento-grid", description: "Highlights top 3 matches in asymmetric grid." },
      { name: "Warm Kanban Tier Board", nameBn: "ওয়ার্ম কানবান টিয়ার বোর্ড", stack: "Warm Kanban", theme: "warm", layoutMode: "kanban-tiers", description: "Soft paper-toned tier columns." },
      { name: "Dumbbell Walk-vs-Time View", nameBn: "ওয়াক বনাম টাইম ডাম্বেল ভিউ", stack: "Visual Compare", layoutMode: "rank-bars", description: "Visualizes walk penalty vs time penalty." },
      { name: "Timeline + Map Split Compare", nameBn: "টাইমলাইন ও ম্যাপ স্প্লিট", stack: "Dual Split", layoutMode: "split-map-list", theme: "glass", description: "Live corridor path alongside departure times." },
      { name: "Dark Kanban Match Matrix", nameBn: "ডার্ক কানবান ম্যাচ ম্যাট্রিক্স", stack: "Dark Kanban", theme: "dark", layoutMode: "kanban-tiers", description: "Night-mode 3-column tier sorting." },
    ],
  },
  {
    category: "Empty State & Fallback",
    items: [
      { name: "Stacked Actionable Empty State", nameBn: "স্ট্যাকড অ্যাকশন এম্পটি স্টেট", stack: "21st.dev Stacked", layoutMode: "flight-cards", defaultEmpty: true, description: "Layered dashed card with Notify & Demand Pool." },
      { name: "Relax-Filter Recovery Chips", nameBn: "রিল্যাক্স-ফিল্টার রিকভারি চিপস", stack: "Smart Recovery", layoutMode: "rank-bars", defaultEmpty: true, description: "One-click '+15m flex' or '+300m walk' chips." },
      { name: "Dark Glass Empty Fallback", nameBn: "ডার্ক গ্লাস এম্পটি ফলব্যাক", stack: "Dark Glass", theme: "dark", layoutMode: "bento-grid", defaultEmpty: true, description: "Sleek dark fallback with Demand Pool CTA." },
      { name: "Dual-CTA Split Recovery Card", nameBn: "ডুয়াল-CTA রিকভারি কার্ড", stack: "Split CTA", theme: "glass", layoutMode: "spotlight-compare", defaultEmpty: true, description: "Side-by-side 'Notify Me' vs 'Join CNG Pool'." },
      { name: "Warm Editorial Empty Notice", nameBn: "ওয়ার্ম এডিটোরিয়াল এম্পটি কার্ড", stack: "Warm UI", theme: "warm", layoutMode: "timeline-rail", defaultEmpty: true, description: "Calm fallback notice with transit suggestions." },
      { name: "High-Contrast Alert Fallback", nameBn: "হাই-কনট্রাস্ট অ্যালার্ট ফলব্যাক", stack: "A11y Alert", theme: "contrast", layoutMode: "data-table", defaultEmpty: true, description: "High-visibility action buttons when 0 matches." },
      { name: "Mobile Bottom Fallback Sheet", nameBn: "মোবাইল বটম ফলব্যাক শিট", stack: "Mobile Sheet", layoutMode: "mobile-deck", defaultEmpty: true, description: "Thumb-friendly recovery actions on mobile." },
      { name: "Map-Synced Empty Corridor", nameBn: "ম্যাপ-সিঙ্কড এম্পটি করিডোর", stack: "Map + Fallback", layoutMode: "split-map-list", defaultEmpty: true, description: "Shows corridor map with Demand Pool invite." },
      { name: "Radial Zero-Match Recovery", nameBn: "রেডিয়াল জিরো-ম্যাচ কার্ড", stack: "SVG Empty", layoutMode: "radial-gauge", defaultEmpty: true, description: "Suggests widening search radius visually." },
      { name: "Kanban Empty Recovery Board", nameBn: "কানবান এম্পটি রিকভারি", stack: "Kanban Empty", layoutMode: "kanban-tiers", defaultEmpty: true, description: "Clean fallback prompt across match tiers." },
    ],
  },
  {
    category: "Full Composite Studios",
    items: [
      { name: "Uber-Style Split Map Matcher", nameBn: "উবার-স্টাইল স্প্লিট ম্যাপ ম্যাচার", stack: "Split Studio", layoutMode: "split-map-list", description: "Search + ranked cards + live corridor preview." },
      { name: "BlaBlaCar Clean Match Feed", nameBn: "ব্লা-ব্লা-কার ক্লিন ফিড", stack: "TravelCard Feed", layoutMode: "flight-cards", description: "Clean horizontal cards with floating score pills." },
      { name: "Linear-Grade Pro Matcher", nameBn: "লিনিয়ার-গ্রেড প্রো ম্যাচার", stack: "Pro Data Table", theme: "dark", layoutMode: "data-table", description: "Keyboard-fast dark table with instant sorting." },
      { name: "Vercel Bento Match Studio", nameBn: "ভার্সেল বেনটো ম্যাচ স্টুডিও", stack: "Bento Grid", theme: "glass", layoutMode: "bento-grid", description: "Glassmorphic Bento cards with live breakdown." },
      { name: "Gamified Score-First Studio", nameBn: "গেমিফায়েড স্কোর-ফার্স্ট স্টুডিও", stack: "Radial Gauges", layoutMode: "radial-gauge", description: "Circular 0–100 score gauges front and center." },
      { name: "Spotlight Executive Matcher", nameBn: "স্পটলাইট এক্সিকিউটিভ ম্যাচার", stack: "Spotlight UI", layoutMode: "spotlight-compare", description: "Highlights best #1 match with side-by-side table." },
      { name: "3-Tier Kanban Commute Board", nameBn: "৩-টিয়ার কানবান কমিউট বোর্ড", stack: "Kanban Pro", layoutMode: "kanban-tiers", description: "Visual tier buckets for quick decision." },
      { name: "Editorial Timeline Matcher", nameBn: "এডিটোরিয়াল টাইমলাইন ম্যাচার", stack: "Warm Timeline", theme: "warm", layoutMode: "timeline-rail", description: "Calm chronological commute feed." },
      { name: "Mobile-First Swipe Studio", nameBn: "মোবাইল-ফার্স্ট সোয়াইপ স্টুডিও", stack: "Mobile Deck", layoutMode: "mobile-deck", description: "Thumb-friendly mobile card deck." },
      { name: "Ultra-Accessible Power Matcher", nameBn: "আল্ট্রা-অ্যাক্সেসিবল পাওয়ার ম্যাচার", stack: "WCAG AAA Pro", theme: "contrast", layoutMode: "rank-bars", description: "Maximum clarity rank bars & bold contrast." },
    ],
  },
];

export const A03_VARIETIES: A03VarietyConfig[] = (() => {
  const list: A03VarietyConfig[] = [];
  let id = 1;
  for (const group of GROUPS) {
    for (const item of group.items) {
      list.push({
        id,
        code: `M-${String(id).padStart(3, "0")}`,
        category: group.category,
        name: item.name,
        nameBn: item.nameBn,
        stack: item.stack,
        theme: item.theme ?? "light",
        layoutMode: item.layoutMode,
        defaultEmpty: item.defaultEmpty ?? false,
        description: item.description,
      });
      id++;
    }
  }
  return list;
})();

export const A03_CATEGORIES = GROUPS.map((g) => g.category);
