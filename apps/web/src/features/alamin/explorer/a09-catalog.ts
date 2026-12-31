export interface A09VarietyConfig {
  id: number; // 1..50
  code: string; // "P-001".."P-050"
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<{ name: string; nameBn: string; pattern: string; description: string }> = [
  { name: "Grab Green-Dot Entrance Snapper", nameBn: "গ্র্যাব গ্রিন-ডট পিন স্ন্যাপার", pattern: "Entrance Snap", description: "Emerald circular pins snap to campus/office gates with micro-landmark tags." },
  { name: "Express Pool Dotted Walk Corridor", nameBn: "এক্সপ্রেস পুল ওয়াকিং পাথ", pattern: "Walking Path", description: "Animated dotted walking route + ETA (2 min · 135m) to the designated stop." },
  { name: "Live 50m Geofence Halo & Snap", nameBn: "লাইভ ৫০মি জিওফেন্স হ্যালো", pattern: "50m Geofence", description: "50m proximity ring detects nearby existing stops and offers 1-tap snap." },
  { name: "Already-a-Spot-Nearby Intercept", nameBn: "নিকটস্থ স্টপ ইন্টারসেপ্ট ড্রয়ার", pattern: "Deduplication", description: "Pauses duplicate creation within 50m and compares existing stops." },
  { name: "Split-Curb Side Disambiguator", nameBn: "বিপরীত রাস্তার কার্ব সিলেক্টর", pattern: "Curb Split", description: "Distinguishes Northbound / Southbound / Inner Loop curbs within 50m." },
  { name: "Pending-Stop Co-Sign (+1 Request)", nameBn: "পেন্ডিং স্টপ কো-সাইন (+১)", pattern: "Demand Vote", description: "Turns duplicate ≤50m pending suggestions into commuter priority votes." },
  { name: "Landmark Photo-Chip & Bay Strip", nameBn: "ল্যান্ডমার্ক ফটো ও বে চিপ", pattern: "Bay Landmark", description: "Visual curb/gate thumbnails with Bay numbers for instant recognition." },
  { name: "Rendezvous Color Beacon Card", nameBn: "রাইডার-হোস্ট কালার বিকন", pattern: "Color Beacon", description: "Synchronized color badge at crowded stops without sharing exact GPS." },
  { name: "In-Flow Unsafe Curb Flag Pill", nameBn: "অনিরাপদ স্টপ ফ্ল্যাগ ও বিকল্প", pattern: "Safety Pivot", description: "1-tap flag for poor lighting/construction and pivot to adjacent approved stop." },
  { name: "Interactive 50m Proximity Slider", nameBn: "ইন্টারেক্টিভ ৫০মি দূরত্ব মিটার", pattern: "50m Threshold", description: "Live meter showing ≤50m reuse threshold vs >50m new stop rule." },
  { name: "Airbnb Approximate Privacy Ring", nameBn: "এয়ারবিএনবি ~৩০০মি প্রাইভেসি রিং", pattern: "Privacy Halo", description: "Never pins exact homes; shows soft ~300m area & public corner stops only." },
  { name: "House-Number Stripper Input", nameBn: "বাড়ির নম্বর ফিল্টার ইনপুট", pattern: "Address Guard", description: "Strips house numbers and auto-formats to public cross-streets." },
  { name: "Residential-Zone Friction Toast", nameBn: "আবাসিক এলাকা সতর্কতা টোস্ট", pattern: "Privacy Nudge", description: "Advises moving private driveway pins to the nearest arterial corner." },
  { name: "Stop-Only Manifest Projection", nameBn: "স্টপ-অনলি রাইড ম্যানিফেস্ট", pattern: "Public View", description: "Compares what co-riders see (Stop ID only) vs private origin." },
  { name: "Private vs Public Origin Split", nameBn: "প্রাইভেট বনাম পাবলিক স্প্লিট", pattern: "Dual Layer", description: "Left: Your hidden origin; Right: Public pickup stop shared on route." },
  { name: "Zero-Home-Storage Audit Shield", nameBn: "বাসার ঠিকানা-মুক্ত অডিট শিল্ড", pattern: "Privacy Shield", description: "Explicit cryptographic/DB guarantee that home_address is never stored." },
  { name: "Blur-Protected Origin Preview", nameBn: "ব্লার-সুরক্ষিত উৎস প্রিভিউ", pattern: "Blur Guard", description: "Blurs private origin coordinates while keeping public stop sharp." },
  { name: "One-Tap Public Landmark Picker", nameBn: "ওয়ান-ট্যাপ পাবলিক গেট পিকার", pattern: "Zero-Typing", description: "Curated campus gates, metro exits & bus bays — zero address typing." },
  { name: "Split-Pane Map Triage Workbench", nameBn: "স্প্লিট-পেইন ম্যাপ ট্রায়াজ", pattern: "Admin Split", description: "Left filterable pending queue + right 50m proximity map canvas." },
  { name: "4-Point Curb Safety Checklist", nameBn: "৪-পয়েন্ট সেফটি চেকলিস্ট গেট", pattern: "Safety Gate", description: "Safe bay, lighting, non-residential & clear name required before Approve." },
  { name: "3-Col Approve vs Merge Diff", nameBn: "৩-কলাম অ্যাপ্রুভ বনাম মার্জ ডিফ", pattern: "Merge Studio", description: "Side-by-side Candidate | Existing ≤50m | Merged Stop comparison." },
  { name: "Demand-Cluster Heatmap Overlay", nameBn: "ডিমান্ড ক্লাস্টার হিটম্যাপ", pattern: "Heatmap UI", description: "Highlights high-demand pickup zones for fast batch moderation." },
  { name: "Keyboard Decision Bar & Audit", nameBn: "কিবোর্ড ডিসিশন ও অডিট লগ", pattern: "Power Triage", description: "A=Approve, M=Merge, D=Disable shortcuts with immutable audit trail." },
  { name: "3-Tab Stop Status Kanban", nameBn: "৩-টিয়ার স্টপ স্ট্যাটাস কানবান", pattern: "Kanban Board", description: "Columns for Pending (approved=false), Approved Live, and Disabled." },
  { name: "Pro 5-Col Stop Governance Table", nameBn: "প্রো ৫-কলাম স্টপ টেবিল", pattern: "Data Table", description: "Bilingual name, code, 50m match, future rides & action buttons." },
  { name: "Accordion Stop Row Inspector", nameBn: "অ্যাকর্ডিয়ন স্টপ ইন্সপেক্টর", pattern: "Accordion", description: "Expand any stop to inspect coordinates, proposers & ride count." },
  { name: "4-Tile Bento Governance Hub", nameBn: "৪-টাইল বেনটো স্টপ হাব", pattern: "Bento Grid", description: "Approved, Pending, 50m Conflicts & Protected Stops at a glance." },
  { name: "Bilingual Stop Name Live Editor", nameBn: "দ্বিভাষিক স্টপ নাম এডিটর", pattern: "Bn/En Editor", description: "Edit Bangla & English labels + stop code with live pill preview." },
  { name: "Co-Sign Demand Priority Queue", nameBn: "কো-সাইন চাহিদা প্রাধান্য কিউ", pattern: "Ranked Queue", description: "Sorts pending stops by highest commuter request count first." },
  { name: "Quick-Approve Focus Card Deck", nameBn: "কুইক-অ্যাপ্রুভ ফোকাস কার্ড", pattern: "Swipe Triage", description: "Single-candidate focus card for rapid moderator decisions." },
  { name: "Lock-Guarded Disable Switch", nameBn: "লক-সুরক্ষিত ডিসেবল সুইচ", pattern: "Delete Guard", description: "Locks Delete when future_rides > 0; offers Disable for New Rides." },
  { name: "Dual-State Sunsetting Badge", nameBn: "সানসেটিং স্টপ লাইফসাইকেল ব্যাজ", pattern: "Sunsetting", description: "Shows 'Disabled · Serving 6 Scheduled Rides' without breaking trips." },
  { name: "Auto-Archive Final-Ride Timer", nameBn: "অটো-আর্কাইভ কাউন্টডাউন কার্ড", pattern: "Lifecycle ETA", description: "Retires stop automatically after its final scheduled ride completes." },
  { name: "Ride-Dependency Impact Graph", nameBn: "রাইড-নির্ভরতা ইমপ্যাক্ট গ্রাফ", pattern: "Impact Tree", description: "Visualizes active templates & bookings tied to a stop before disabling." },
  { name: "Soft-Disable Rule Comparison", nameBn: "সফট-ডিসেবল বনাম বুকিং সুরক্ষা", pattern: "Rule Matrix", description: "Shows New Rides: Blocked vs Existing Bookings: Safe side by side." },
  { name: "Rider Sunsetting Migration Chip", nameBn: "রাইডার বিকল্প স্টপ মাইগ্রেশন", pattern: "Rider Helper", description: "Helps riders optionally switch from a sunsetting stop to one 45m away." },
  { name: "4-Stage Stop Lifecycle Stepper", nameBn: "৪-ধাপ স্টপ লাইফসাইকেল স্টেপার", pattern: "State Stepper", description: "Proposed (false) -> Approved -> Sunsetting -> Archived." },
  { name: "Protected-Stop Shield Registry", nameBn: "সুরক্ষিত স্টপ শিল্ড তালিকা", pattern: "Protected List", description: "Highlights stops locked from deletion due to upcoming rides." },
  { name: "Dashed-Amber Pending Ghost Pin", nameBn: "ড্যাশড-অ্যাম্বার পেন্ডিং ঘোস্ট পিন", pattern: "Ghost Pin", description: "Unapproved stops appear only to proposer & moderator, never on routes." },
  { name: "My Suggested Stops Tracker", nameBn: "আমার প্রস্তাবিত স্টপ ট্র্যাকার", pattern: "User Tracker", description: "Personal status chips: Pending, Approved, Merged, or Disabled." },
  { name: "Non-Blocking Booking Bridge", nameBn: "নন-ব্লকিং বুকিং ব্রিজ কার্ড", pattern: "Fallback Bridge", description: "Submits proposal and immediately offers nearest approved stop (42m)." },
  { name: "Moderator Queue ETA Badge", nameBn: "মডারেটর রিভিউ কিউ ও ETA", pattern: "Queue ETA", description: "Shows '#2 in Moderator Queue · Est. review 2h' for transparency." },
  { name: "3-Step Suggest-a-Stop Wizard", nameBn: "৩-ধাপ স্টপ প্রস্তাবনা উইজার্ড", pattern: "Mini Wizard", description: "1. Pick Public Corner -> 2. 50m Check -> 3. Submit approved=false." },
  { name: "Merge-Redirect Notice Card", nameBn: "মার্জ-রিডাইরেক্ট নোটিশ কার্ড", pattern: "Merge Notice", description: "Notifies user their proposal was merged into Notun Bazar Gate." },
  { name: "Recharts Stop Usage & Pending", nameBn: "রি-চার্টস স্টপ ব্যবহার ও পেন্ডিং", pattern: "Bar Chart", description: "Compares weekly ride pickups vs pending stop proposals." },
  { name: "Mobile Thumb-Dock Stop Admin", nameBn: "মোবাইল থাম্ব-ডক স্টপ মডারেটর", pattern: "Mobile Dock", description: "One-handed bottom Approve / Disable / 50m Check bar." },
  { name: "Searchable Stop Pill Matrix", nameBn: "সার্চেবল স্টপ পিল ম্যাট্রিক্স", pattern: "Filter Matrix", description: "Live search + All / Pending / Approved / Protected filter pills." },
  { name: "WCAG AAA High-Contrast Ledger", nameBn: "হাই-কনট্রাস্ট স্টপ রেজিস্ট্রি", pattern: "WCAG AAA", description: "Bold black-on-white administrative stop registry for zero eye strain." },
  { name: "Glassmorphic Floating Stop Card", nameBn: "গ্লাস ফ্লোটিং স্টপ স্টুডিও", pattern: "Backdrop Blur", description: "Frosted glass governance card with live approval counters." },
  { name: "Full A-09 Stop Governance Studio", nameBn: "ফুল A-09 স্টপ গভর্ন্যান্স স্টুডিও", pattern: "Full Studio", description: "Unified 50m check, privacy shield, approval queue & future-ride lock." },
];

export const A09_VARIETIES: A09VarietyConfig[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  code: `P-${String(idx + 1).padStart(3, "0")}`,
  ...item,
}));
