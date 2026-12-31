export interface A01StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A01StepVariety, "id">> = [
  // Step 1: Map & Stop Pin Visual (12 options)
  { step: 1, code: "A1-101", name: "Pulsing Live Beacon Map", nameBn: "পালসিং লাইভ বিকন ম্যাপ", pattern: "Radar Pulse", description: "Interactive SVG/Leaflet corridor pins with pulsing radar beacon on selected stop." },
  { step: 1, code: "A1-102", name: "Grab Green-Dot Snap Pins", nameBn: "গ্র্যাব গ্রিন-ডট পিন ম্যাপ", pattern: "Green Pins", description: "High-contrast emerald circular pins with hover tooltip & instant snap." },
  { step: 1, code: "A1-103", name: "Metro-Line Connected Stops", nameBn: "মেট্রো-লাইন সংযুক্ত স্টপ", pattern: "Corridor Line", description: "Thick teal transit line connecting all 10 Dhaka stops with clickable nodes." },
  { step: 1, code: "A1-104", name: "Numbered Sequence Map Pins", nameBn: "ক্রমিক নম্বরযুক্ত ম্যাপ পিন", pattern: "Numbered Pins", description: "Pins labeled 0..9 along the corridor so direction & order are unmistakable." },
  { step: 1, code: "A1-105", name: "Split Map + Floating Stop Card", nameBn: "স্প্লিট ম্যাপ ও ফ্লোটিং কার্ড", pattern: "Floating Card", description: "Map canvas with floating selected-stop summary card & landmark." },
  { step: 1, code: "A1-106", name: "Dark Night-Commute Map", nameBn: "ডার্ক নাইট-কমিউট ম্যাপ", pattern: "Dark Map", description: "Obsidian map canvas with glowing cyan/emerald stop beacons." },
  { step: 1, code: "A1-107", name: "Origin-to-Drop Highlight Arc", nameBn: "উৎস থেকে গন্তব্য আর্ক ম্যাপ", pattern: "Segment Arc", description: "Highlights the exact segment between your chosen pickup and drop stop." },
  { step: 1, code: "A1-108", name: "Compact Mini-Map + Pin Legend", nameBn: "মিনি-ম্যাপ ও পিন লিজেন্ড", pattern: "Mini Map", description: "Space-saving map preview with Verified vs needsCheck pin legend." },
  { step: 1, code: "A1-109", name: "Bilingual Pin Labels Map", nameBn: "দ্বিভাষিক পিন লেবেল ম্যাপ", pattern: "Bn/En Labels", description: "Shows both Bangla & English stop names directly beside map pins." },
  { step: 1, code: "A1-110", name: "Distance-Ring Proximity Map", nameBn: "দূরত্ব-রিং প্রক্সিমিটি ম্যাপ", pattern: "Radius Ring", description: "Draws walking radius circle around the selected pickup stop." },
  { step: 1, code: "A1-111", name: "Minimalist Clean Vector Map", nameBn: "মিনিমালিস্ট ভেক্টর ম্যাপ", pattern: "Clean Vector", description: "Distraction-free white canvas with crisp teal route & stop pins." },
  { step: 1, code: "A1-112", name: "Interactive Pin-Drop Studio", nameBn: "ইন্টারেক্টিভ পিন-ড্রপ ম্যাপ", pattern: "Full Map", description: "Zoomable pin preview with live selected stop coordinates & status." },

  // Step 2: Worker /wake, 3-Retry, Online/Asleep & Send Test Job (12 options)
  { step: 2, code: "A1-201", name: "Split Health + Test Job Bar", nameBn: "হেলথ ও টেস্ট জব স্প্লিট বার", pattern: "Split Bar", description: "Online/Asleep pill on left, Send Test Job button on right." },
  { step: 2, code: "A1-202", name: "Asleep-Safe DB Queue Card", nameBn: "ঘুমন্ত-নিরাপদ DB কিউ কার্ড", pattern: "Sleep Guard", description: "Shows Worker Asleep -> job waits safely in Postgres without error." },
  { step: 2, code: "A1-203", name: "3-Retry Backoff Visualizer", nameBn: "৩-রিট্রাই ব্যাকঅফ পিল", pattern: "Retry Flow", description: "Displays 3 automatic retries with increasing delay on failure." },
  { step: 2, code: "A1-204", name: "/wake Secret Terminal Strip", nameBn: "/wake সিক্রেট টার্মিনাল স্ট্রিপ", pattern: "Dark CLI", description: "Shows POST /wake protected by x-worker-secret (401 if invalid)." },
  { step: 2, code: "A1-205", name: "pg-boss DIRECT_URL Counter", nameBn: "pg-boss ও জব কাউন্টার", pattern: "Job Counter", description: "Live count of completed & queued test.ping jobs on DIRECT_URL." },
  { step: 2, code: "A1-206", name: "Dark Telemetry Worker Pill", nameBn: "ডার্ক টেলিমেট্রি ওয়ার্কার পিল", pattern: "Dark HUD", description: "Obsidian status strip with instant /wake ping button." },
  { step: 2, code: "A1-207", name: "Online vs Asleep Simulator", nameBn: "অনলাইন বনাম ঘুমন্ত টগল", pattern: "State Toggle", description: "Preview how web behaves seamlessly when worker is online vs asleep." },
  { step: 2, code: "A1-208", name: "Minimalist Header Status Ribbon", nameBn: "মিনিমালিস্ট স্ট্যাটাস রিবন", pattern: "Header Ribbon", description: "Ultra-clean single-line worker indicator with Test button." },
  { step: 2, code: "A1-209", name: "4-Stage Wake Pipeline", nameBn: "৪-ধাপ ওয়েক পাইপলাইন", pattern: "Pipeline", description: "Trigger -> POST /wake -> pg-boss Run -> Job Done." },
  { step: 2, code: "A1-210", name: "3-Tile Worker Bento Hub", nameBn: "৩-টাইল ওয়ার্কার বেনটো হাব", pattern: "Bento Grid", description: "Status, Retry Limit (3x), and Latest Job in 3 compact tiles." },
  { step: 2, code: "A1-211", name: "Toast-Feedback Job Launcher", nameBn: "টোস্ট-ফিডব্যাক জব বাটন", pattern: "Action Toast", description: "Click Send Test Job to see instant queued confirmation toast." },
  { step: 2, code: "A1-212", name: "WCAG AAA Worker Strip", nameBn: "হাই-কনট্রাস্ট ওয়ার্কার স্ট্রিপ", pattern: "WCAG AAA", description: "Bold black-on-white worker status & job trigger bar." },

  // Step 3: Pilot Route Switcher (TO/FROM) & Stop Search (12 options)
  { step: 3, code: "A1-301", name: "Segmented TO/FROM + Search", nameBn: "সেগমেন্টেড TO/FROM ও সার্চ", pattern: "Segmented", description: "Switch Kuril->Malibag vs Malibag->Kuril with instant search." },
  { step: 3, code: "A1-302", name: "Metro Vertical Corridor Rail", nameBn: "মেট্রো স্টাইল ভার্টিক্যাল রেল", pattern: "Metro Rail", description: "10 clickable stops from Kuril to Malibag with km & min." },
  { step: 3, code: "A1-303", name: "Fuzzy Search Highlight Chips", nameBn: "সার্চ হাইলাইট চিপস", pattern: "Fuzzy Match", description: "Typing 'বাড্ডা' highlights all matching Badda corridor stops." },
  { step: 3, code: "A1-304", name: "Horizontal 10-Stop Pill Strip", nameBn: "হরিজন্টাল ১০-স্টপ পিল", pattern: "Pill Strip", description: "Scrollable stop chips along the selected pilot corridor." },
  { step: 3, code: "A1-305", name: "2-Col Route Toggle + Table", nameBn: "২-কলাম রুট ও স্টপ টেবিল", pattern: "Split Table", description: "Direction selector on left, full stop table on right." },
  { step: 3, code: "A1-306", name: "Quick-Jump Checkpoints", nameBn: "কুইক-জাম্প চেকপয়েন্ট", pattern: "Checkpoints", description: "Instant jump between Start (Kuril), Mid (Notun Bazar), End (Malibag)." },
  { step: 3, code: "A1-307", name: "Distance & Minutes Cards", nameBn: "দূরত্ব ও সময় কার্ড", pattern: "Metric Cards", description: "Shows +minutesFromStart and metersToNext for each stop." },
  { step: 3, code: "A1-308", name: "Bilingual Search Dropdown", nameBn: "দ্বিভাষিক সার্চ ড্রপডাউন", pattern: "Dropdown", description: "Shows both Bangla & English stop names side by side." },
  { step: 3, code: "A1-309", name: "Accordion Corridor Stops", nameBn: "অ্যাকর্ডিয়ন করিডোর স্টপ", pattern: "Accordion", description: "Expand any stop to inspect sequence, distance & travel time." },
  { step: 3, code: "A1-310", name: "Dark Commute Stop Picker", nameBn: "ডার্ক করিডোর স্টপ পিকার", pattern: "Dark Picker", description: "High-contrast dark stop selector for evening commutes." },
  { step: 3, code: "A1-311", name: "Dual-Direction Mirror View", nameBn: "দুই দিকের রুট মিরর ভিউ", pattern: "Mirror View", description: "Compares TO-KURIL-MALIBAG and FROM-MALIBAG-KURIL side by side." },
  { step: 3, code: "A1-312", name: "Minimalist 1-Line Route Bar", nameBn: "মিনিমালিস্ট ১-লাইন রুট বার", pattern: "Clean Bar", description: "Zero-clutter route selector with compact stop list." },

  // Step 4: needsCheck Coordinate Verification (12 options)
  { step: 4, code: "A1-401", name: "Amber needsCheck Alert Strip", nameBn: "অ্যাম্বার needsCheck সতর্কবার্তা", pattern: "Alert Strip", description: "Highlights unverified stops with Verify-on-Map button." },
  { step: 4, code: "A1-402", name: "Verified vs Unverified Diff", nameBn: "যাচাইকৃত বনাম অযাচাইকৃত তুলনা", pattern: "Split Diff", description: "Compares verified lat/lng coordinates vs null needsCheck stops." },
  { step: 4, code: "A1-403", name: "Interactive Pin-Check Form", nameBn: "ইন্টারেক্টিভ স্থানাঙ্ক যাচাই ফর্ম", pattern: "Pin Form", description: "Enter/confirm lat & lng on map and mark stop as verified." },
  { step: 4, code: "A1-404", name: "Pilot Verification Progress", nameBn: "পাইলট স্টপ যাচাই প্রোগ্রেস বার", pattern: "Progress Bar", description: "7 / 10 Pilot Stops Verified · 3 needsCheck remaining." },
  { step: 4, code: "A1-405", name: "Filterable needsCheck Toggle", nameBn: "needsCheck ফিল্টার টগল", pattern: "Filter Toggle", description: "Toggle between All Stops and Only needsCheck stops." },
  { step: 4, code: "A1-406", name: "3-Step Coordinate Audit", nameBn: "৩-ধাপ স্থানাঙ্ক অডিট স্টেপার", pattern: "Stepper", description: "Flagged needsCheck -> Map Pin Match -> Verified." },
  { step: 4, code: "A1-407", name: "2-Tile Geometry Bento", nameBn: "২-টাইল স্থানাঙ্ক বেনটো", pattern: "Bento Grid", description: "Exact GPS Verified count vs Pending Map Check count." },
  { step: 4, code: "A1-408", name: "Dark Map-Audit Console", nameBn: "ডার্ক ম্যাপ-অডিট কনসোল", pattern: "Dark Console", description: "Monospace lat/lng coordinate verification list." },
  { step: 4, code: "A1-409", name: "Accordion needsCheck Inspector", nameBn: "অ্যাকর্ডিয়ন needsCheck ইন্সপেক্টর", pattern: "Accordion", description: "Expand flagged stop to see landmark & missing coordinate note." },
  { step: 4, code: "A1-410", name: "Verification Checklist", nameBn: "ম্যাপ যাচাই চেকলিস্ট", pattern: "Checklist", description: "Interactive checkboxes to confirm each needsCheck stop." },
  { step: 4, code: "A1-411", name: "No-Guess Coordinate Guard", nameBn: "অনুমান-নিষেধ সতর্কতা গার্ড", pattern: "Rule Guard", description: "Explicitly states coordinates are never guessed without map check." },
  { step: 4, code: "A1-412", name: "Compact needsCheck Pill", nameBn: "কম্প্যাক্ট needsCheck পিল", pattern: "Status Pill", description: "Lightweight '3 Flagged · Tap to Verify' badge." },
];

export const A01_STEP_VARIETIES: A01StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
