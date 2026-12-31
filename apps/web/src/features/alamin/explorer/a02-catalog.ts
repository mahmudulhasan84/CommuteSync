export type A02Category =
  | "Vehicle Onboarding"
  | "Recurring Schedule"
  | "Fare & Seat Controls"
  | "My Rides & Segments"
  | "Full Host Layouts";

export interface A02VarietyConfig {
  id: number; // 1..50
  code: string; // "R-001".."R-050"
  category: A02Category;
  name: string;
  nameBn: string;
  stack: string;
  theme: "light" | "dark" | "glass" | "warm";
  vehicleStyle: "cards" | "stepper" | "seat-matrix" | "inline";
  scheduleStyle: "circular" | "calendar" | "timeline" | "pills";
  ridesStyle: "timeline" | "grid" | "segments" | "table";
  description: string;
}

const GROUPS: Array<{
  category: A02Category;
  items: Array<{
    name: string;
    nameBn: string;
    stack: string;
    theme?: A02VarietyConfig["theme"];
    vehicleStyle?: A02VarietyConfig["vehicleStyle"];
    scheduleStyle?: A02VarietyConfig["scheduleStyle"];
    ridesStyle?: A02VarietyConfig["ridesStyle"];
    description: string;
  }>;
}> = [
  {
    category: "Vehicle Onboarding",
    items: [
      { name: "Split-Screen Live Vehicle Card", nameBn: "স্প্লিট-স্ক্রিন লাইভ গাড়ি প্রিভিউ", stack: "21st.dev Split", vehicleStyle: "seat-matrix", description: "Form on left, live 2D seat-layout preview on right." },
      { name: "3-Card Category Selector", nameBn: "৩-কার্ড গাড়ি ক্যাটাগরি (CAR/MICRO/CNG)", stack: "shadcn Radio Cards", vehicleStyle: "cards", description: "Visual vehicle type cards with max km-rate hints." },
      { name: "Origin UI Multi-Step Wizard", nameBn: "অরিজিন-ইউআই স্টেপার উইজার্ড", stack: "originui/stepper", vehicleStyle: "stepper", description: "Guided 3-step onboarding with progress rail." },
      { name: "Interactive Seat Matrix Builder", nameBn: "ইন্টারেক্টিভ সিট ম্যাট্রিক্স (১+৩)", stack: "Custom Grid", vehicleStyle: "seat-matrix", description: "Shows Driver seat excluded and passenger seats." },
      { name: "BRTA Plate Badge Input", nameBn: "প্লেট ব্যাজ ইনপুট", stack: "End-Icon Field", vehicleStyle: "inline", description: "Styled Dhaka-Metro license plate preview." },
      { name: "Detail Fields Summary Card", nameBn: "ডিটেইল ফিল্ডস সামারি কার্ড", stack: "21st.dev Card", vehicleStyle: "cards", description: "Crisp key-value garage card after saving." },
      { name: "Glassmorphic Garage Deck", nameBn: "গ্লাসমরফিক গ্যারেজ ডেক", stack: "backdrop-blur", theme: "glass", vehicleStyle: "cards", description: "Translucent floating vehicle cards." },
      { name: "Color Swatch + Model Picker", nameBn: "কালার সোয়াচ ও মডেল পিকার", stack: "Tailwind Swatches", vehicleStyle: "cards", description: "One-tap car color dots (Silver, White, Black)." },
      { name: "Compact Inline Garage Strip", nameBn: "কম্প্যাক্ট ইনলাইন গ্যারেজ", stack: "Minimal Form", vehicleStyle: "inline", description: "Single-row fast vehicle registration." },
      { name: "Dark Fleet Onboarding Card", nameBn: "ডার্ক ফ্লিট অনবোর্ডিং", stack: "Dark Mode Pro", theme: "dark", vehicleStyle: "seat-matrix", description: "High-contrast dark vehicle setup." },
    ],
  },
  {
    category: "Recurring Schedule",
    items: [
      { name: "Circular Weekday Pills (Sun–Thu)", nameBn: "সার্কুলার সপ্তাহের দিন (রবি–বৃহঃ)", stack: "Calendly Style", scheduleStyle: "circular", description: "Round animated day toggles with Sun–Thu default." },
      { name: "Inline Calendar + Time Picker", nameBn: "ইনলাইন ক্যালেন্ডার ও টাইম পিকার", stack: "shadcn Calendar", scheduleStyle: "calendar", description: "7-day preview calendar with holiday cross-out." },
      { name: "7-Day Strip + Holiday Guard", nameBn: "৭ দিনের স্ট্রিপ ও ছুটির দিন বাদ", stack: "Asia/Dhaka Sync", scheduleStyle: "calendar", description: "Visually crosses out public holidays." },
      { name: "60-Min Conflict Warning Bar", nameBn: "৬০-মিনিট কনফ্লিক্ট সতর্কবার্তা", stack: "Validation HUD", scheduleStyle: "pills", description: "Real-time overlap alert if <60 min apart." },
      { name: "ReUI Event Schedule Grid", nameBn: "রি-ইউআই ইভেন্ট শিডিউল গ্রিড", stack: "reui-event-calendar", scheduleStyle: "calendar", description: "Weekly time-block visualization." },
      { name: "Dual-Shift (Morning + Return)", nameBn: "ডুয়াল-শিফট (যাওয়া + ফেরা)", stack: "Split Schedule", scheduleStyle: "timeline", description: "Configure TO & FROM templates cleanly." },
      { name: "Morning / Evening Quick Presets", nameBn: "সকাল/বিকাল কুইক প্রিসেট", stack: "Preset Chips", scheduleStyle: "pills", description: "One-tap 07:45 AM / 05:30 PM presets." },
      { name: "Spring-Animated Day Row", nameBn: "স্প্রিং-অ্যানিমেটেড দিন টগল", stack: "Framer Motion", scheduleStyle: "circular", description: "Bouncy tactile day selection pills." },
      { name: "Warm Editorial Planner", nameBn: "ওয়ার্ম এডিটোরিয়াল প্ল্যানার", stack: "Warm SaaS", theme: "warm", scheduleStyle: "calendar", description: "Soft paper-toned weekly planner." },
      { name: "Compact Segmented Week Bar", nameBn: "কম্প্যাক্ট সেগমেন্টেড সপ্তাহ বার", stack: "Segmented Group", scheduleStyle: "pills", description: "Ultra-compact connected day buttons." },
    ],
  },
  {
    category: "Fare & Seat Controls",
    items: [
      { name: "Interactive Fare Cap Slider", nameBn: "ইন্টারেক্টিভ ভাড়া লিমিট স্লাইডার", stack: "Range + Gauge", description: "Slide trip cost up to AppConfig max limit." },
      { name: "Driver-Excluded Seat Stepper", nameBn: "চালক বাদে আসন স্টেপার (- / +)", stack: "Numeric Stepper", vehicleStyle: "seat-matrix", description: "Enforces 1..seatCount bounds visually." },
      { name: "Live Cost-Per-KM Meter", nameBn: "লাইভ প্রতি কিমি খরচ মিটার", stack: "Progress Bar", description: "Shows ৳/km vs vehicle max ceiling." },
      { name: "Women-Only Shield Toggle", nameBn: "শুধু নারী রাইড টগল কার্ড", stack: "H-13 Switch", description: "Dedicated safety toggle with badge." },
      { name: "Poisha & BDT Dual Preview", nameBn: "পয়সা ও টাকা ডুয়াল প্রিভিউ", stack: "@commutesync/core", description: "Shows exact per-seat estimate in ৳." },
      { name: "Max-Limit Warning Pill", nameBn: "সর্বোচ্চ সীমা অ্যালার্ট পিল", stack: "Live Validation", description: "Turns amber/red if cost exceeds route cap." },
      { name: "Glassmorphic Pricing Card", nameBn: "গ্লাস প্রাইসিং কার্ড", stack: "backdrop-blur", theme: "glass", description: "Frosted cost & seat configuration box." },
      { name: "Step-by-Step Fare Presets", nameBn: "ভাড়া প্রিসেট চিপস (৳২০০/৳২৫০)", stack: "Quick Chips", description: "Instant corridor-standard fare chips." },
      { name: "Dark Telemetry Cost HUD", nameBn: "ডার্ক টেলিমেট্রি কস্ট HUD", stack: "Dark Mode", theme: "dark", description: "Neon progress bar showing fuel recovery." },
      { name: "Minimalist Numeric Strip", nameBn: "মিনিমালিস্ট ইনপুট স্ট্রিপ", stack: "Clean Inputs", description: "Tightly aligned time, seats & cost row." },
    ],
  },
  {
    category: "My Rides & Segments",
    items: [
      { name: "Vertical Activity Timeline", nameBn: "ভার্টিক্যাল অ্যাক্টিভিটি টাইমলাইন", stack: "21st.dev timeline-3", ridesStyle: "timeline", description: "Node-and-rail 7-day chronological ride list." },
      { name: "Upcoming Ride Cards Grid", nameBn: "আপকামিং রাইড কার্ড গ্রিড", stack: "shadcndashboard", ridesStyle: "grid", description: "2-column crisp ride cards with segment counts." },
      { name: "Segment Seat Dots Matrix", nameBn: "সেগমেন্ট সিট ডট ম্যাট্রিক্স (৯/৯)", stack: "Visual Segments", ridesStyle: "segments", description: "Shows seatsLeft per route segment visually." },
      { name: "Compact Data Table + Pills", nameBn: "কম্প্যাক্ট ডেটা টেবিল", stack: "Table + Badges", ridesStyle: "table", description: "Sortable table of date, time, seats, cost." },
      { name: "Live Trip Stage Rail", nameBn: "ট্রিপ স্টেজ রেল (Scheduled→End)", stack: "order-tracking", ridesStyle: "timeline", description: "Visual status rail with End Ride CTA." },
      { name: "Dark Night-Driver Rides", nameBn: "ডার্ক নাইট-ড্রাইভার তালিকা", stack: "Dark Mode", theme: "dark", ridesStyle: "segments", description: "Low-glare dark mode ride cards." },
      { name: "Glassmorphic Ride Tickets", nameBn: "গ্লাস রাইড টিকেট কার্ড", stack: "Glass Cards", theme: "glass", ridesStyle: "grid", description: "Ticket-style cards with departure badges." },
      { name: "Warm Editorial Agenda", nameBn: "ওয়ার্ম এডিটোরিয়াল এজেন্ডা", stack: "Warm UI", theme: "warm", ridesStyle: "timeline", description: "Clean editorial 7-day commute agenda." },
      { name: "Segment Heatmap Strip", nameBn: "সেগমেন্ট অকুপ্যান্সি স্ট্রিপ", stack: "Mini Bars", ridesStyle: "segments", description: "Color-coded seat fill per segment." },
      { name: "Action-Focused Ride Rows", nameBn: "অ্যাকশন-ফোকাসড রাইড রো", stack: "Motion List", ridesStyle: "table", description: "Quick End Ride & attendance expand." },
    ],
  },
  {
    category: "Full Host Layouts",
    items: [
      { name: "Balanced 2-Col Host Studio", nameBn: "ব্যালেন্সড ২-কলাম হোস্ট স্টুডিও", stack: "Current Upgraded", vehicleStyle: "cards", scheduleStyle: "circular", ridesStyle: "segments", description: "Refined 2-column vehicle + template + segments." },
      { name: "Tabbed 3-Step Host Console", nameBn: "ট্যাবড ৩-ধাপ হোস্ট কনসোল", stack: "shadcn Tabs", vehicleStyle: "stepper", scheduleStyle: "calendar", ridesStyle: "timeline", description: "Tabs: Garage | New Template | 7-Day Rides." },
      { name: "Bento Host Command Center", nameBn: "বেনটো হোস্ট কমান্ড সেন্টার", stack: "Bento Grid", theme: "glass", vehicleStyle: "seat-matrix", scheduleStyle: "circular", ridesStyle: "grid", description: "Modular Bento cards with live seat preview." },
      { name: "Pro Fleet Dark Console", nameBn: "প্রো ফ্লিট ডার্ক কনসোল", stack: "Dark Mode Pro", theme: "dark", vehicleStyle: "seat-matrix", scheduleStyle: "pills", ridesStyle: "segments", description: "High-contrast dark host workspace." },
      { name: "Editorial Clean Host View", nameBn: "এডিটোরিয়াল ক্লিন হোস্ট ভিউ", stack: "Warm Minimal", theme: "warm", vehicleStyle: "cards", scheduleStyle: "calendar", ridesStyle: "timeline", description: "Calm, high-whitespace editorial layout." },
      { name: "Stepper + Live Timeline Combo", nameBn: "স্টেপার ও লাইভ টাইমলাইন কম্বো", stack: "Motion + Stepper", vehicleStyle: "stepper", scheduleStyle: "circular", ridesStyle: "timeline", description: "Wizard setup paired with live 7-day rail." },
      { name: "Ultra-Compact Mobile Host", nameBn: "আল্ট্রা-কম্প্যাক্ট মোবাইল ভিউ", stack: "Mobile First", vehicleStyle: "inline", scheduleStyle: "pills", ridesStyle: "grid", description: "Single-column thumb-friendly host card." },
      { name: "Seat-First Visual Host", nameBn: "সিট-ফার্স্ট ভিজুয়াল হোস্ট", stack: "Matrix + Dots", vehicleStyle: "seat-matrix", scheduleStyle: "circular", ridesStyle: "segments", description: "Highlights car seat map & segment dots." },
      { name: "Agenda + Quick Template", nameBn: "এজেন্ডা ও কুইক টেমপ্লেট", stack: "Calendar + List", vehicleStyle: "inline", scheduleStyle: "calendar", ridesStyle: "table", description: "7-day calendar paired with ride table." },
      { name: "High-Density Power Driver", nameBn: "হাই-ডেনসিটি পাওয়ার ড্রাইভার", stack: "Pro Table UI", vehicleStyle: "inline", scheduleStyle: "pills", ridesStyle: "table", description: "Maximum data density for daily hosts." },
    ],
  },
];

export const A02_VARIETIES: A02VarietyConfig[] = (() => {
  const list: A02VarietyConfig[] = [];
  let id = 1;
  for (const group of GROUPS) {
    for (const item of group.items) {
      list.push({
        id,
        code: `R-${String(id).padStart(3, "0")}`,
        category: group.category,
        name: item.name,
        nameBn: item.nameBn,
        stack: item.stack,
        theme: item.theme ?? "light",
        vehicleStyle: item.vehicleStyle ?? "cards",
        scheduleStyle: item.scheduleStyle ?? "circular",
        ridesStyle: item.ridesStyle ?? "segments",
        description: item.description,
      });
      id++;
    }
  }
  return list;
})();

export const A02_CATEGORIES = GROUPS.map((g) => g.category);
