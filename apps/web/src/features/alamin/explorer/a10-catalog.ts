export interface A10VarietyConfig {
  id: number; // 1..50
  code: string; // "Q-001".."Q-050"
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<{ name: string; nameBn: string; pattern: string; description: string }> = [
  { name: "Inline Full-Ride Recovery Split", nameBn: "ফুল-রাইড রিকভারি স্প্লিট কার্ড", pattern: "Recovery Split", description: "Replaces dead-end Book button with Join Waitlist + nearby departures." },
  { name: "Perforated Waitlist Ticket Stub", nameBn: "ছিদ্রযুক্ত ওয়েটলিস্ট টিকিট স্টাব", pattern: "Ticket Stub", description: "Boarding-pass style #WL-04 stub with explicit Seats Not Held stamp." },
  { name: "15-Min Rule Policy Opt-In Card", nameBn: "১৫-মিনিট নীতিমালা অপ্ট-ইন কার্ড", pattern: "Rule Banner", description: "States clearly: seats are NOT held; 15 min to book once notified." },
  { name: "Single-Ride Notify Sheet", nameBn: "সিঙ্গেল-রাইড নোটিফিকেশন শিট", pattern: "Channel Opt-In", description: "Push / SMS / In-App alert toggle for this specific full ride only." },
  { name: "Full-Segment Eligibility Meter", nameBn: "পুরো পথের সিট যোগ্যতা মিটার", pattern: "Segment Check", description: "Visualizes fromSeq -> toSeq segment availability before notifying." },
  { name: "Zero-Seats-Left Lock Indicator", nameBn: "সিট শেষ লক ও ওয়েটলিস্ট আনলক", pattern: "0-Seat Gate", description: "Only enables waitlist join when seatsLeft === 0 across the segment." },
  { name: "Multi-Ride Standby Watchlist", nameBn: "মাল্টি-রাইড স্ট্যান্ডবাই ওয়াচলিস্ট", pattern: "Watchlist Dock", description: "Watch 08:00, 08:15 & 08:30 rides with auto-cancel on first booking." },
  { name: "Historical Fill-Chance Pill", nameBn: "সিট পাওয়ার সম্ভাবনা ব্যাজ", pattern: "Chance Pill", description: "Shows High/Medium chance based on route cancellation history." },
  { name: "Departure-Expiry Guard Strip", nameBn: "যাত্রার সময়ে স্বয়ংক্রিয় বন্ধ স্ট্রিপ", pattern: "Auto-Close", description: "Displays exact time waitlist auto-closes when ride departs." },
  { name: "Minimalist 1-Tap Join Bar", nameBn: "মিনিমালিস্ট ১-ট্যাপ জয়েন বার", pattern: "Minimal Bar", description: "Zero-clutter single-row waitlist join strip." },
  { name: "Airline Pinned Standby Board", nameBn: "এয়ারলাইন স্ট্যান্ডবাই বোর্ড", pattern: "Standby Board", description: "Pins Your Position (#2 of 6) above anonymized queue rows." },
  { name: "Progressive Color-Shift Card", nameBn: "রঙ-পরিবর্তনশীল স্ট্যাটাস কার্ড", pattern: "State Polarity", description: "Slate while waiting -> Amber when #1 Next -> Emerald when Seat Open." },
  { name: "Wait-Progress Ring + Stepper", nameBn: "ওয়েট-প্রোগ্রেস রিং ও স্টেপার", pattern: "Ring + Steps", description: "Circular rank arc paired with Joined -> Next -> 15m Alert -> Booked." },
  { name: "Live Freshness Status Pill", nameBn: "লাইভ আপডেট স্ট্যাটাস পিল", pattern: "Freshness Pill", description: "Persistent 'Waitlist #2 · Updated 12s ago' status pill." },
  { name: "Pre-Turn Almost-Up Nudge", nameBn: "টার্ন আসার আগাম সতর্কবার্তা", pattern: "Heads-Up Nudge", description: "Alerts #1 rider to stay ready before the 15-min countdown starts." },
  { name: "Two-Tap Undo-Protected Leave", nameBn: "আনডু-সুরক্ষিত ওয়েটলিস্ট ত্যাগ", pattern: "Undo Leave", description: "Prevents accidental rank loss with 6-second Undo toast." },
  { name: "Self-Service Pass-Turn Control", nameBn: "সেলফ-সার্ভিস পাস-টার্ন বাটন", pattern: "Pass Turn", description: "Pass current opening to #2 while keeping your queue spot." },
  { name: "4-Tile Bento Waitlist Hub", nameBn: "৪-টাইল বেনটো ওয়েটলিস্ট হাব", pattern: "Bento Grid", description: "Rank, Ahead Count, 15m Window & Segment status in 4 tiles." },
  { name: "Vertical Queue Timeline Rail", nameBn: "ভার্টিক্যাল কিউ টাইমলাইন", pattern: "Timeline", description: "Chronological node-and-rail view of your waitlist progress." },
  { name: "Dark Telemetry Standby HUD", nameBn: "ডার্ক টেলিমেট্রি স্ট্যান্ডবাই HUD", pattern: "Dark HUD", description: "High-contrast obsidian queue tracker for power commuters." },
  { name: "Persistent 15m Claim Banner", nameBn: "১৫-মিনিট ক্লেইম অ্যাকশন ব্যানার", pattern: "Alert Banner", description: "Non-dismissing banner with live 14:42 countdown & Book Now CTA." },
  { name: "Split-Action Turn Decision Card", nameBn: "স্প্লিট-অ্যাকশন সিদ্ধান্ত কার্ড", pattern: "Decision Modal", description: "Countdown ring + 1-Click Confirm Booking vs Decline & Pass." },
  { name: "Hold-Timer Progress Bar Chip", nameBn: "হোল্ড-টাইমার প্রোগ্রেস বার", pattern: "Progress Timer", description: "Shrinking 15-minute progress bar directly inside the ride card." },
  { name: "15-Min Cascade Relay Diagram", nameBn: "১৫-মিনিট ক্যাসকেড রিলে ডায়াগ্রাম", pattern: "Cascade Flow", description: "Visualizes You (15m) -> If Missed -> Next Eligible Rider (#2)." },
  { name: "Expired-Offer Recovery Card", nameBn: "সময়-শেষ রিকভারি কার্ড", pattern: "Offer Recovery", description: "Shows 'Passed to #2' with 1-tap Rejoin Back or Next Open Ride." },
  { name: "Mobile Thumb-Dock Claim Bar", nameBn: "মোবাইল থাম্ব-ডক ক্লেইম বার", pattern: "Mobile Dock", description: "Bottom thumb-friendly 14:20 countdown + Book Seat button." },
  { name: "Urgent Escalation Bell Card", nameBn: "হাই-আর্জেন্সি অ্যালার্ট কার্ড", pattern: "Urgent Alert", description: "Animated alert card when a seat opens on your full segment." },
  { name: "Segment-Match Proof Badge", nameBn: "ফুল-সেগমেন্ট ম্যাচ প্রুফ ব্যাজ", pattern: "Path Verified", description: "Proves all stops Kuril -> Malibag have seats before notifying." },
  { name: "Dual-Theme Timer Split", nameBn: "ডুয়াল-থিম টাইমার স্প্লিট", pattern: "Hybrid Split", description: "Light ride summary on left, dark 15-minute countdown on right." },
  { name: "Toast-Stack Waitlist Alerts", nameBn: "টোস্ট-স্ট্যাক অ্যালার্ট কার্ড", pattern: "Toast Stack", description: "Stacked rank-up & seat-open alert cards." },
  { name: "Host-Cancel Recovery Banner", nameBn: "হোস্ট বাতিল রিকভারি ব্যানার", pattern: "Turo Recovery", description: "Clear 'Host Canceled · ৳0 Charged' notice + Find Alternative CTA." },
  { name: "Auto-Rematch Timeline Pill", nameBn: "অটো-রিম্যাচ টাইমলাইন পিল", pattern: "Rematch Flow", description: "Host Canceled -> Searching Alternatives -> Match Found strip." },
  { name: "Near-Match Relaxed Chips", nameBn: "নিয়ার-ম্যাচ ফ্লেক্সিবল ফিল্টার চিপ", pattern: "Relaxed Chips", description: "±30 min (+4) · Within 1.5km (+2) chips to find backup rides fast." },
  { name: "Trust-Sorted Alternative Hosts", nameBn: "ট্রাস্ট-সর্টেড বিকল্প হোস্ট কার্ড", pattern: "Host Carousel", description: "Verified hosts with rating, trips & 1-tap Request Seat." },
  { name: "Multimodal Price Matrix", nameBn: "মাল্টিমোডাল মূল্য তুলনা ম্যাট্রিক্স", pattern: "Mode Matrix", description: "Compare Carpool (৳120) vs CNG Share (৳50) vs Bus/Metro (~৳30)." },
  { name: "One-Tap Ride Alert Capture", nameBn: "ওয়ান-ট্যাপ রাইড অ্যালার্ট কার্ড", pattern: "Empty Capture", description: "Notify me when a driver posts on this corridor." },
  { name: "Broken-Segment Pivot Sheet", nameBn: "সেগমেন্ট পিভট তুলনা কার্ড", pattern: "Side-by-Side", description: "Original 08:15 Canceled vs Backup 08:27 (+12 min) comparison." },
  { name: "Priority Rebook Window Timer", nameBn: "অগ্রাধিকার রিবুকিং টাইমার", pattern: "Priority Timer", description: "Priority matching active for 15 minutes after host cancellation." },
  { name: "Accordion Alternative Rides", nameBn: "অ্যাকর্ডিয়ন বিকল্প রাইড তালিকা", pattern: "Accordion", description: "Expand alternative rides to inspect walk distance & fare." },
  { name: "Departure-Closed Lock Card", nameBn: "যাত্রা শুরু লক কার্ড", pattern: "Closed State", description: "Clearly closes waitlist once departure time has passed." },
  { name: "No-Guarantee Transit Advisory", nameBn: "নিশ্চয়তা-বিহীন বাস/মেট্রো পরামর্শ", pattern: "Advisory Strip", description: "Explicitly states Bus/Metro options carry NO guarantee." },
  { name: "Citymapper Transit Micro-Timeline", nameBn: "সিটিম্যাপার বাস/মেট্রো টাইমলাইন", pattern: "Micro-Timeline", description: "[Walk 5m] -> [Bus BRTC] -> [Metro Rail] leg pills (~৳35)." },
  { name: "Context-Constraint Transit Pills", nameBn: "প্রয়োজন-ভিত্তিক ট্রানজিট ফিল্টার", pattern: "Quick Pills", description: "Walk Less · Main Roads · Fewest Transfers instant re-ranking." },
  { name: "Live vs Timetable Badge Split", nameBn: "সম্ভাব্য বনাম সময়সূচী ব্যাজ", pattern: "Schedule Split", description: "Separates estimated transit times from static bus schedules." },
  { name: "Last-Service Stranding Guard", nameBn: "শেষ বাস/মেট্রো সতর্কতা গার্ড", pattern: "Late-Night Guard", description: "Warns near end-of-service hours (Last Metro 22:30)." },
  { name: "Recharts Waitlist vs Fallback", nameBn: "রি-চার্টস ওয়েটলিস্ট ও বিকল্প", pattern: "Bar Chart", description: "Visualizes converted waitlist seats vs transit fallback usage." },
  { name: "Searchable Alternative Matrix", nameBn: "সার্চেবল বিকল্প ও ট্রানজিট ফিল্টার", pattern: "Filter Matrix", description: "Filter alternatives by Carpool / Bus / Metro." },
  { name: "WCAG AAA Waitlist Ledger", nameBn: "হাই-কনট্রাস্ট ওয়েটলিস্ট রেজিস্ট্রি", pattern: "WCAG AAA", description: "Bold black-on-white accessible waitlist & fallback table." },
  { name: "Glassmorphic Floating Waitlist", nameBn: "গ্লাস ফ্লোটিং ওয়েটলিস্ট কার্ড", pattern: "Backdrop Blur", description: "Frosted glass card with 15m rule + transit fallback." },
  { name: "Full A-10 Waitlist & Transit Studio", nameBn: "ফুল A-10 ওয়েটলিস্ট ও বিকল্প স্টুডিও", pattern: "Full Studio", description: "Unified queue, 15m timer, host-cancel alternatives & bus/metro." },
];

export const A10_VARIETIES: A10VarietyConfig[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  code: `Q-${String(idx + 1).padStart(3, "0")}`,
  ...item,
}));
