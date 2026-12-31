export type ExplorerCategory =
  | "Map Engines & Basemaps"
  | "Layout & Containers"
  | "Stop Picker & Search"
  | "Markers & Pins"
  | "Route Line & Path"
  | "Popups & Hover Cards"
  | "Route Switchers"
  | "Worker Status HUDs"
  | "Scroll & Motion"
  | "Mobile & Compact";

export interface A01VarietyConfig {
  id: number; // 1..100
  code: string; // "T-001".."T-100"
  category: ExplorerCategory;
  name: string;
  nameBn: string;
  stack: string;
  basemap: "light" | "dark" | "satellite" | "metro-svg" | "blueprint" | "warm";
  layout: "split-left" | "split-right" | "floating-glass" | "bottom-sheet" | "bento" | "compact";
  markerStyle: "pulse" | "numbered" | "pill" | "warning" | "minimal";
  routeStyle: "dashed-flow" | "neon" | "progress" | "arc" | "parallel";
  hudStyle: "pill" | "telemetry" | "terminal" | "ring";
  description: string;
}

const CATEGORIES: Array<{
  category: ExplorerCategory;
  items: Array<{
    name: string;
    nameBn: string;
    stack: string;
    basemap?: A01VarietyConfig["basemap"];
    layout?: A01VarietyConfig["layout"];
    markerStyle?: A01VarietyConfig["markerStyle"];
    routeStyle?: A01VarietyConfig["routeStyle"];
    hudStyle?: A01VarietyConfig["hudStyle"];
    description: string;
  }>;
}> = [
  {
    category: "Map Engines & Basemaps",
    items: [
      { name: "CARTO Light Minimalist", nameBn: "কার্টো লাইট মিনিমালিস্ট", stack: "MapLibre GL / mapcn", basemap: "light", description: "Clean daylight vector basemap with crisp road hierarchy." },
      { name: "Obsidian Dark Commute", nameBn: "অবসিডিয়ান ডার্ক মোড", stack: "MapLibre GL Dark", basemap: "dark", routeStyle: "neon", description: "High-contrast dark map for evening Dhaka commutes." },
      { name: "Satellite Hybrid Overlay", nameBn: "স্যাটেলাইট হাইব্রিড", stack: "Leaflet + Esri Imagery", basemap: "satellite", markerStyle: "pill", description: "Aerial imagery with glowing corridor stops." },
      { name: "3D Tilted Buildings (Pitch 45)", nameBn: "৩ডি টিল্টেড বিল্ডিং", stack: "MapLibre 3D Extrusion", basemap: "blueprint", routeStyle: "arc", description: "Perspective 3D camera tilt along Pragati Sarani." },
      { name: "Dhaka Metro Schematic SVG", nameBn: "ঢাকা মেট্রো স্কিম্যাটিক SVG", stack: "Pure React SVG", basemap: "metro-svg", markerStyle: "numbered", description: "Zero-tile instant schematic transit line." },
      { name: "Warm Editorial Atlas", nameBn: "ওয়ার্ম এডিটোরিয়াল ম্যাপ", stack: "Stadia / MapLibre", basemap: "warm", description: "Soft paper-toned map matching brand warmth." },
      { name: "deck.gl WebGL Arcs", nameBn: "ডেক-জিএল ওয়েবজিএল আর্ক", stack: "deck.gl + MapLibre", basemap: "dark", routeStyle: "arc", description: "Hardware-accelerated curved origin-destination arcs." },
      { name: "Pigeon Ultra-Light Canvas", nameBn: "পিজিয়ন আল্ট্রা-লাইট", stack: "pigeon-maps", basemap: "light", markerStyle: "minimal", description: "Tiny bundle footprint with instant SSR hydration." },
      { name: "Blueprint Grid Vector", nameBn: "ব্লুপ্রিন্ট গ্রিড ভেক্টর", stack: "Custom Canvas + SVG", basemap: "blueprint", routeStyle: "dashed-flow", description: "Technical blueprint grid highlighting stop distances." },
      { name: "High-Contrast A11y Map", nameBn: "হাই-কনট্রাস্ট অ্যাক্সেসিবল", stack: "Leaflet + WCAG AAA", basemap: "dark", markerStyle: "numbered", description: "WCAG AAA high-contrast pins and large labels." },
    ],
  },
  {
    category: "Layout & Containers",
    items: [
      { name: "50/50 Split List & Map", nameBn: "৫০/৫০ স্প্লিট লিস্ট ও ম্যাপ", stack: "Tailwind Grid", layout: "split-left", description: "Classic Airbnb/Uber split workspace." },
      { name: "Right-Side Map + Left Controls", nameBn: "বামে কন্ট্রোল, ডানে ম্যাপ", stack: "Tailwind Grid", layout: "split-right", description: "Thumb-friendly left stop list with wide map." },
      { name: "Floating Glassmorphic Sidebar", nameBn: "ফ্লোটিং গ্লাস সাইডবার", stack: "backdrop-blur + MapLibre", layout: "floating-glass", description: "Full-bleed map with translucent floating drawer." },
      { name: "Uber-Style Bottom Sheet", nameBn: "বটম শিট ড্রয়ার", stack: "Framer Motion Drag", layout: "bottom-sheet", description: "Map on top with sleek bottom stop sheet." },
      { name: "Bento Telemetry Grid", nameBn: "বেনটো টেলিমেট্রি গ্রিড", stack: "shadcn Bento", layout: "bento", hudStyle: "telemetry", description: "Modular Bento cards for map, stops & worker." },
      { name: "Compact Single-Card Peek", nameBn: "কম্প্যাক্ট সিঙ্গেল কার্ড", stack: "Tailwind Compact", layout: "compact", description: "Space-saving dashboard card with quick map." },
      { name: "Picture-in-Picture Mini Map", nameBn: "মিনি পিকচার-ইন-পিকচার", stack: "Floating Widget", layout: "floating-glass", markerStyle: "minimal", description: "Compact floating map over stop directory." },
      { name: "Tabbed Map / List Toggle", nameBn: "ট্যাবড ম্যাপ বনাম লিস্ট", stack: "shadcn Tabs", layout: "split-left", description: "Switch cleanly between full map and stop table." },
      { name: "Dual-Pane From/To Split", nameBn: "ডুয়াল-পেন ওঠা/নামা স্প্লিট", stack: "21st.dev Split", layout: "split-right", description: "Side-by-side origin & destination comparison." },
      { name: "Editorial Hero Map Banner", nameBn: "এডিটোরিয়াল হিরো ম্যাপ", stack: "Motion + Leaflet", layout: "bottom-sheet", description: "Wide panoramic route header above stop cards." },
    ],
  },
  {
    category: "Stop Picker & Search",
    items: [
      { name: "Instant Fuzzy Stop Search", nameBn: "ইনস্ট্যান্ট ফাজি সার্চ", stack: "useDeferredValue", description: "Zero-lag Bilingual EN/BN stop filtering." },
      { name: "Command Palette (⌘K) Picker", nameBn: "কমান্ড প্যালেট (⌘K) পিকার", stack: "cmdk / shadcn", layout: "floating-glass", description: "Keyboard-first spotlight stop launcher." },
      { name: "Quick-Chip Pill Selector", nameBn: "কুইক-চিপ পিল বাটন", stack: "21st.dev Pills", layout: "bottom-sheet", markerStyle: "pill", description: "One-tap horizontal stop chips." },
      { name: "Dual-Stop Swap (From ⇄ To)", nameBn: "ডুয়াল স্টপ সোয়াপ (⇄)", stack: "Motion Swap", layout: "split-left", description: "Instant origin-destination reversal button." },
      { name: "Distance-Sorted Stop List", nameBn: "দূরত্ব অনুযায়ী তালিকা", stack: "Core Haversine", description: "Stops sorted by meters from Kuril origin." },
      { name: "Grouped Corridor Accordion", nameBn: "করিডোর অ্যাকর্ডিয়ন", stack: "shadcn Accordion", description: "Expandable North/Central/South Dhaka zones." },
      { name: "2-Step Wizard (From → To)", nameBn: "২-ধাপ উইজার্ড", stack: "Stepper UI", layout: "bento", description: "Guided pickup then dropoff selection." },
      { name: "Pinned Favorites Shelf", nameBn: "পিন করা প্রিয় স্টপ", stack: "LocalStorage + UI", description: "Home/Office frequent stops pinned on top." },
      { name: "Landmark Hint Search", nameBn: "ল্যান্ডমার্ক হিন্ট সার্চ", stack: "Bilingual i18n", description: "Shows nearby landmarks & needsCheck tags." },
      { name: "Keyboard Combobox Dropdown", nameBn: "কীবোর্ড কম্বোবক্স", stack: "ARIA Combobox", layout: "compact", description: "Full arrow-key & screen-reader support." },
    ],
  },
  {
    category: "Markers & Pins",
    items: [
      { name: "Pulsing Live Beacon Dots", nameBn: "পালসিং লাইভ বিকন ডট", stack: "CSS + Framer Motion", markerStyle: "pulse", description: "Animated radar pulse on selected stop." },
      { name: "Numbered Sequence Badges", nameBn: "নম্বরযুক্ত ক্রম ব্যাজ (১-১০)", stack: "mapcn MarkerContent", markerStyle: "numbered", description: "Clear 1..10 route sequence numbers." },
      { name: "Glassmorphic Label Pills", nameBn: "গ্লাস লেবেল পিল", stack: "Tailwind Pill", markerStyle: "pill", description: "Floating stop name pills right on the map." },
      { name: "needsCheck Amber Rings", nameBn: "needsCheck অ্যাম্বার রিং", stack: "Status Ring", markerStyle: "warning", description: "Highlights unverified coordinates in amber." },
      { name: "Minimalist Dot Matrix", nameBn: "মিনিমালিস্ট ডট ম্যাট্রিক্স", stack: "SVG Dots", markerStyle: "minimal", basemap: "blueprint", description: "Ultra-clean geometric dots for dense corridors." },
      { name: "Avatar Cluster Pins", nameBn: "অ্যাভাটার ক্লাস্টার পিন", stack: "mapcn Clusters", markerStyle: "pill", description: "Shows active rider/host count per stop." },
      { name: "Teardrop Classic Map Pins", nameBn: "ক্লাসিক টিয়ারড্রপ পিন", stack: "Leaflet Icon", markerStyle: "numbered", description: "Familiar teardrop pins with drop shadows." },
      { name: "3D Extruded Pillar Pins", nameBn: "৩ডি পিলার মার্কার", stack: "MapLibre 3D", markerStyle: "pulse", basemap: "dark", description: "Vertical height-encoded demand pillars." },
      { name: "Approved Green Check Pins", nameBn: "অনুমোদিত সবুজ চেক পিন", stack: "Lucide + SVG", markerStyle: "minimal", description: "Distinguishes A-09 verified pickup points." },
      { name: "Hover-Expand Micro Pins", nameBn: "হোভার-এক্সপ্যান্ড মাইক্রো পিন", stack: "Motion Scale", markerStyle: "pill", description: "Compact dots that expand into labels on hover." },
    ],
  },
  {
    category: "Route Line & Path",
    items: [
      { name: "Animated Dashed Flow", nameBn: "অ্যানিমেটেড ড্যাশড ফ্লো", stack: "SVG stroke-dashoffset", routeStyle: "dashed-flow", description: "Moving dashes showing travel direction." },
      { name: "Glowing Neon Corridor", nameBn: "গ্লোয়িং নিয়ন করিডোর", stack: "WebGL Glow", routeStyle: "neon", basemap: "dark", description: "Luminous teal-cyan corridor glow." },
      { name: "Progress-Fill Route Bar", nameBn: "প্রোগ্রেস-ফিল রুট লাইন", stack: "mapcn <RouteProgress>", routeStyle: "progress", description: "Paints covered distance up to selected stop." },
      { name: "Curved Bezier Arcs", nameBn: "কার্ভড বেজিয়ার আর্ক", stack: "deck.gl ArcLayer", routeStyle: "arc", description: "Smooth parabolic arcs between pickup & drop." },
      { name: "Dual-Direction Parallel Lanes", nameBn: "যাওয়া-আসার ডুয়াল লেন", stack: "Dual Polyline", routeStyle: "parallel", description: "Shows TO & FROM routes side by side." },
      { name: "Metro Node Connector", nameBn: "মেট্রো নোড কানেক্টর", stack: "Transit SVG", routeStyle: "progress", basemap: "metro-svg", description: "Thick metro-line bar with station circles." },
      { name: "Distance Tick Ruler Path", nameBn: "দূরত্ব স্কেল রুট", stack: "SVG Ticks", routeStyle: "dashed-flow", description: "1km interval ticks along Pragati Sarani." },
      { name: "Live Moving Shuttle Dot", nameBn: "চলমান শাটল ডট", stack: "Motion Keyframes", routeStyle: "neon", description: "Animated dot gliding along the corridor." },
      { name: "Walking Tail Connector", nameBn: "হাঁটার পথ কানেক্টর", stack: "Dotted SVG", routeStyle: "dashed-flow", description: "Dotted walk path from user origin to stop." },
      { name: "Gradient Speed Corridor", nameBn: "গ্রেডিয়েন্ট স্পিড করিডোর", stack: "LinearGradient SVG", routeStyle: "progress", description: "Color-coded traffic segment gradient." },
    ],
  },
  {
    category: "Popups & Hover Cards",
    items: [
      { name: "Floating Glass Tooltip", nameBn: "ফ্লোটিং গ্লাস টুলটিপ", stack: "mapcn MarkerTooltip", layout: "floating-glass", description: "Frosted hover card with stop name & km." },
      { name: "Rich shadcn Card Popup", nameBn: "রিচ শ্যাডসিএন পপআপ", stack: "shadcn Card", description: "Landmark, distance & Quick-Select button." },
      { name: "Bottom Preview Bar", nameBn: "বটম প্রিভিউ বার", stack: "Motion SlideUp", layout: "bottom-sheet", description: "Pinned footer card when a stop is clicked." },
      { name: "Side-Panel Slide-Over", nameBn: "সাইড-প্যানেল স্লাইড", stack: "Sheet Drawer", layout: "split-right", description: "Detailed stop inspector drawer." },
      { name: "Inline Accordion Expand", nameBn: "ইনলাইন অ্যাকর্ডিয়ন", stack: "AnimatePresence", description: "Expands stop coordinates inline in list." },
      { name: "Micro-Chart Demand Popover", nameBn: "মাইক্রো-চার্ট পপওভার", stack: "Recharts Sparkline", layout: "bento", description: "Shows peak commute hours for that stop." },
      { name: "Zero-Click Hover Spotlight", nameBn: "জিরো-ক্লিক হোভার স্পটলাইট", stack: "Pointer Events", description: "Instant highlight synced between map & list." },
      { name: "Quick-Action Pill Popup", nameBn: "কুইক-অ্যাকশন পিল", stack: "21st.dev Pill", markerStyle: "pill", description: "One-click 'Set Pickup' / 'Set Dropoff'." },
      { name: "needsCheck Verification Card", nameBn: "যাচাই সতর্কতা কার্ড", stack: "Alert Card", markerStyle: "warning", description: "Prompts moderator coordinate confirmation." },
      { name: "Multi-Stop Comparison Box", nameBn: "মাল্টি-স্টপ তুলনা বক্স", stack: "Comparison Grid", description: "Compares distance & ETA of 2 selected stops." },
    ],
  },
  {
    category: "Route Switchers",
    items: [
      { name: "Segmented Pill Toggle", nameBn: "সেগমেন্টেড পিল টগল", stack: "Tailwind Segmented", description: "Clean TO / FROM pill switcher." },
      { name: "Animated Sliding Tab", nameBn: "অ্যানিমেটেড স্লাইডিং ট্যাব", stack: "Framer layoutId", description: "Smooth spring-animated active tab pill." },
      { name: "Directional Swap Arrow", nameBn: "ডিরেকশন সোয়াপ বাটন", stack: "Lucide ArrowLeftRight", description: "Flips Kuril→Malibag to Malibag→Kuril." },
      { name: "Morning / Evening Auto-Switch", nameBn: "সকাল/বিকাল অটো-সুইচ", stack: "Asia/Dhaka Clock", description: "Highlights TO in morning, FROM in evening." },
      { name: "Corridor Dropdown Select", nameBn: "করিডোর ড্রপডাউন", stack: "shadcn Select", layout: "compact", description: "Compact selector for 10+ future corridors." },
      { name: "Metro-Line Color Chips", nameBn: "মেট্রো-লাইন কালার চিপ", stack: "Color Badges", basemap: "metro-svg", description: "Color-coded route badges (C-01, TO, FROM)." },
      { name: "Mini-Map Thumbnail Cards", nameBn: "মিনি-ম্যাপ থাম্বনেইল", stack: "SVG Preview Cards", layout: "bento", description: "Visual route cards showing path shape." },
      { name: "Breadcrumb Route Bar", nameBn: "ব্রেডক্রাম্ব রুট বার", stack: "Nav Breadcrumb", description: "Shows Origin → Via → Destination summary." },
      { name: "Timeline Direction Flipper", nameBn: "টাইমলাইন ফ্লিপার", stack: "Motion Flip", routeStyle: "parallel", description: "Animates stop order reversal visually." },
      { name: "Split Dual-Route Preview", nameBn: "ডুয়াল-রুট প্রিভিউ", stack: "2-Col Grid", routeStyle: "parallel", description: "Displays outbound & return side by side." },
    ],
  },
  {
    category: "Worker Status HUDs",
    items: [
      { name: "Live Pulse Dot + Pill", nameBn: "লাইভ পালস ডট ও পিল", stack: "Tailwind Ping", hudStyle: "pill", description: "Minimalist Online/Asleep badge." },
      { name: "Floating Telemetry HUD", nameBn: "ফ্লোটিং টেলিমেট্রি HUD", stack: "backdrop-blur", hudStyle: "telemetry", layout: "floating-glass", description: "Translucent overlay showing queue & latency." },
      { name: "Terminal Live Log Strip", nameBn: "টার্মিনাল লাইভ লগ", stack: "Monospace Strip", hudStyle: "terminal", basemap: "dark", description: "Developer-grade pg-boss job status strip." },
      { name: "Animated Progress Ring", nameBn: "অ্যানিমেটেড প্রোগ্রেস রিং", stack: "SVG Ring", hudStyle: "ring", description: "Circular ring animating when test job runs." },
      { name: "Expandable Queue Drawer", nameBn: "এক্সপ্যান্ডেবল কিউ ড্রয়ার", stack: "AnimatePresence", hudStyle: "telemetry", description: "Click to view last 5 pg-boss jobs inline." },
      { name: "Toast Notification Bridge", nameBn: "টোস্ট নোটিফিকেশন ব্রিজ", stack: "Sonner / Toast", hudStyle: "pill", description: "Non-intrusive floating job confirmation." },
      { name: "Retry-Backoff Stepper", nameBn: "রিট্রাই-ব্যাকঅফ স্টেপার", stack: "3-Step Indicator", hudStyle: "ring", description: "Visualizes 3-retry pg-boss resilience." },
      { name: "Header Status Indicator", nameBn: "হেডার স্ট্যাটাস ডট", stack: "Compact Dot", hudStyle: "pill", layout: "compact", description: "Tiny unobtrusive dot in card header." },
      { name: "DB-Queue Fallback Badge", nameBn: "DB-কিউ ফলব্যাক ব্যাজ", stack: "Resilience Badge", hudStyle: "telemetry", description: "Explains jobs queue safely when asleep." },
      { name: "One-Click Ping Diagnostic", nameBn: "ওয়ান-ক্লিক পিং ডায়াগনস্টিক", stack: "Action Button", hudStyle: "terminal", description: "Measures round-trip /wake response." },
    ],
  },
  {
    category: "Scroll & Motion",
    items: [
      { name: "Staggered Stop Cascade", nameBn: "স্ট্যাগার্ড স্টপ অ্যানিমেশন", stack: "Framer staggerChildren", description: "Stops cascade smoothly into view." },
      { name: "Spring-Physics Drawer", nameBn: "স্প্রিং-ফিজিক্স ড্রয়ার", stack: "Framer useSpring", layout: "bottom-sheet", description: "Natural tactile spring bounce on select." },
      { name: "Shared-Element layoutId Focus", nameBn: "layoutId ফোকাস ট্রানজিশন", stack: "Framer layoutId", description: "Active highlight glides between stops." },
      { name: "Magnetic Pin Hover", nameBn: "ম্যাগনেটিক পিন হোভার", stack: "Motion whileHover", markerStyle: "pulse", description: "Pins gently scale and glow under cursor." },
      { name: "Scroll-Linked Route Draw", nameBn: "স্ক্রল-লিংকড রুট ড্র", stack: "pathLength Animation", routeStyle: "neon", description: "Polyline draws itself smoothly on load." },
      { name: "Shimmer Map Skeleton", nameBn: "শিমার ম্যাপ স্কেলেটন", stack: "Tailwind Pulse", description: "Smooth skeleton placeholder before tiles load." },
      { name: "Kinetic Route Marquee", nameBn: "কাইনেটিক রুট শিরোনাম", stack: "Motion Text", description: "Crisp animated corridor title entrance." },
      { name: "Parallax Sticky Map", nameBn: "প্যারালাক্স স্টিকি ম্যাপ", stack: "CSS Sticky", layout: "split-left", description: "Map stays sticky while stop list scrolls." },
      { name: "Success Pulse Feedback", nameBn: "সাকসেস পালস ফিডব্যাক", stack: "Motion Keyframes", hudStyle: "ring", description: "Subtle emerald ripple on job queued." },
      { name: "Reduced-Motion Instant", nameBn: "রিডিউসড-মোশন ইনস্ট্যান্ট", stack: "prefers-reduced-motion", description: "Zero-motion accessible instant transitions." },
    ],
  },
  {
    category: "Mobile & Compact",
    items: [
      { name: "Thumb-Zone Bottom Bar", nameBn: "থাম্ব-জোন বটম বার", stack: "Mobile First", layout: "bottom-sheet", description: "All controls in bottom 35% of screen." },
      { name: "Swipeable Stop Cards", nameBn: "সোয়াইপেবল স্টপ কার্ড", stack: "Snap Scroll", layout: "bottom-sheet", markerStyle: "pill", description: "Horizontal snap-scrolling stop cards." },
      { name: "Vertical Metro Strip (No Map)", nameBn: "ভার্টিক্যাল মেট্রো স্ট্রিপ", stack: "Ultra Fast", basemap: "metro-svg", layout: "compact", description: "Zero map tiles — fastest 3G load." },
      { name: "Expand-on-Tap Thumbnail", nameBn: "ট্যাপ-টু-এক্সপ্যান্ড ম্যাপ", stack: "Collapsible Map", layout: "compact", description: "Tiny map preview that expands on click." },
      { name: "Dark-Glass Night Commute", nameBn: "ডার্ক-গ্লাস নাইট মোড", stack: "Glassmorphism", basemap: "dark", layout: "floating-glass", description: "Low-glare dark glass for night rides." },
      { name: "High-Density Data Table", nameBn: "হাই-ডেনসিটি ডেটা টেবিল", stack: "Compact Table", layout: "split-left", description: "Shows seq, meters, lat/lng & status." },
      { name: "Bangla-First Typography", nameBn: "বাংলা-প্রধান টাইপোগ্রাফি", stack: "Noto Sans Bengali", description: "Large readable Bengali stop names first." },
      { name: "One-Tap Preset Commute", nameBn: "ওয়ান-ট্যাপ প্রিসেট রুট", stack: "Quick Preset", layout: "compact", description: "Instant Kuril→Notun Bazar→Malibag chips." },
      { name: "Split Rider + Stop Card", nameBn: "স্প্লিট রাইডার ও স্টপ কার্ড", stack: "Dual Bento", layout: "bento", description: "Combines stop distance with worker health." },
      { name: "Minimalist Text-Only Mode", nameBn: "মিনিমালিস্ট টেক্সট-অনলি", stack: "Zero Graphics", layout: "compact", description: "Ultra-low-data fallback for slow networks." },
    ],
  },
];

export const A01_VARIETIES: A01VarietyConfig[] = (() => {
  const list: A01VarietyConfig[] = [];
  let id = 1;
  for (const group of CATEGORIES) {
    for (const item of group.items) {
      list.push({
        id,
        code: `T-${String(id).padStart(3, "0")}`,
        category: group.category,
        name: item.name,
        nameBn: item.nameBn,
        stack: item.stack,
        basemap: item.basemap ?? "light",
        layout: item.layout ?? "split-left",
        markerStyle: item.markerStyle ?? "pulse",
        routeStyle: item.routeStyle ?? "dashed-flow",
        hudStyle: item.hudStyle ?? "pill",
        description: item.description,
      });
      id++;
    }
  }
  return list;
})();

export const EXPLORER_CATEGORIES = CATEGORIES.map((c) => c.category);
