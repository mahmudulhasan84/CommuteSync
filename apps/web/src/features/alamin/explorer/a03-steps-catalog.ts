export interface A03StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A03StepVariety, "id">> = [
  // Step 1: Commute Preference Form -> Searching -> Results (12)
  { step: 1, code: "A3-101", name: "Floating Pill Search Bar", nameBn: "ফ্লোটিং পিল রুট সার্চ বার", pattern: "Pill Search", description: "Pickup, Drop, Time (±flex), Max Walk & Find Matches CTA." },
  { step: 1, code: "A3-102", name: "2-Col Form + Live Loading", nameBn: "২-কলাম ফর্ম ও খোঁজা স্টেট", pattern: "Split Search", description: "Left: Commute inputs; Right: Searching... -> Match List." },
  { step: 1, code: "A3-103", name: "Quick Time & Walk Sliders", nameBn: "সময় ও হাঁটা স্লাইডার ফর্ম", pattern: "Sliders", description: "Interactive ±flexMinutes and maxWalkM sliders." },
  { step: 1, code: "A3-104", name: "3-Step Searching Stepper", nameBn: "৩-ধাপ খোঁজার স্টেপার", pattern: "Stepper", description: "1. Enter Need -> 2. Searching... -> 3. Ranked Matches." },
  { step: 1, code: "A3-105", name: "Compact 1-Row Route Bar", nameBn: "কম্প্যাক্ট ১-লাইন সার্চ বার", pattern: "Inline Bar", description: "From -> To -> Time -> Search in one crisp row." },
  { step: 1, code: "A3-106", name: "Dark Commute Search HUD", nameBn: "ডার্ক কমিউট সার্চ HUD", pattern: "Dark HUD", description: "Obsidian search bar with teal Search Matches button." },
  { step: 1, code: "A3-107", name: "Preset Morning/Evening Chips", nameBn: "সকাল/বিকাল কুইক প্রিসেট", pattern: "Quick Chips", description: "1-tap 08:00 AM (±15m) or 05:30 PM (±20m) search." },
  { step: 1, code: "A3-108", name: "Bento 4-Input Preference Grid", nameBn: "৪-টাইল বেনটো চাহিদা ফর্ম", pattern: "Bento Grid", description: "Pickup, Drop, Flex Time & Max Walk in 4 tiles." },
  { step: 1, code: "A3-109", name: "Animated Searching Pulse", nameBn: "অ্যানিমেটেড 'খোঁজা হচ্ছে' কার্ড", pattern: "Loading Pulse", description: "Smooth skeleton & searching state while matching runs." },
  { step: 1, code: "A3-110", name: "Mobile Stacked Search Card", nameBn: "মোবাইল স্ট্যাকড সার্চ কার্ড", pattern: "Mobile Form", description: "Thumb-friendly full-width inputs and Find button." },
  { step: 1, code: "A3-111", name: "Glassmorphic Search Studio", nameBn: "গ্লাস ফ্লোটিং সার্চ স্টুডিও", pattern: "Backdrop Blur", description: "Frosted glass search bar for daily commute matching." },
  { step: 1, code: "A3-112", name: "WCAG AAA High-Contrast Form", nameBn: "হাই-কনট্রাস্ট সার্চ ফর্ম", pattern: "WCAG AAA", description: "Bold black-on-white accessible search controls." },

  // Step 2: 7 Eligibility Filters (12)
  { step: 2, code: "A3-201", name: "7-Rule Eligibility Checklist", nameBn: "৭-শর্ত বাছাই চেকলিস্ট", pattern: "Checklist", description: "Shows Org, SCHEDULED, Not Blocked, Women-Only, Day, Seq & Seats." },
  { step: 2, code: "A3-202", name: "Direction Lock (fromSeq < toSeq)", nameBn: "সঠিক দিক লক (উল্টো দিক বাদ)", pattern: "Direction Guard", description: "Visually proves reverse-direction rides are automatically excluded." },
  { step: 2, code: "A3-203", name: "Women-Only & Block Guard", nameBn: "মহিলা-সুরক্ষা ও ব্লক ফিল্টার", pattern: "Safety Filter", description: "Filters women-only eligibility & blocked hosts silently." },
  { step: 2, code: "A3-204", name: "Segment SeatsLeft Verifier", nameBn: "প্রতিটি অংশে সিট যাচাই", pattern: "Segment Check", description: "Ensures seatsLeft >= 1 on every segment fromSeq..toSeq." },
  { step: 2, code: "A3-205", name: "Pickup Time Window Gauge", nameBn: "পিকআপ সময় ±flex যাচাই", pattern: "Time Window", description: "Checks |departAt + minutesFromStart - time| <= flexMinutes." },
  { step: 2, code: "A3-206", name: "Same-Institution Verified Pill", nameBn: "একই প্রতিষ্ঠান ভেরিফায়েড পিল", pattern: "Org Guard", description: "Guarantees only verified co-org rides appear." },
  { step: 2, code: "A3-207", name: "Walk Distance <= maxWalkM", nameBn: "হাঁটার দূরত্ব <= maxWalkM", pattern: "Walk Cap", description: "Self-picked stop = 0m walk; otherwise <= maxWalkM." },
  { step: 2, code: "A3-208", name: "3-Col Filtered vs Excluded", nameBn: "বাছাই বনাম বাদ দেওয়ার তুলনা", pattern: "Filter Diff", description: "Shows matched rides vs why invalid rides were skipped." },
  { step: 2, code: "A3-209", name: "Dark Filter Pipeline HUD", nameBn: "ডার্ক ফিল্টার পাইপলাইন HUD", pattern: "Dark HUD", description: "Monospace readout of all 7 eligibility gates passing." },
  { step: 2, code: "A3-210", name: "Day-of-Week Match Matrix", nameBn: "সাপ্তাহিক দিন মিল ম্যাট্রিক্স", pattern: "Day Match", description: "Matches rider's selected commute days with host template." },
  { step: 2, code: "A3-211", name: "Zero-Division Safety Badge", nameBn: "জিরো-ডিভিশন সুরক্ষা ব্যাজ", pattern: "Math Guard", description: "When maxWalk=0 or flex=0, awards full points safely." },
  { step: 2, code: "A3-212", name: "Compact Eligibility Strip", nameBn: "কম্প্যাক্ট এলিজিবিলিটি স্ট্রিপ", pattern: "Status Strip", description: "Single-line summary: 7/7 rules verified." },

  // Step 3: 45/35/20 Scoring, Reasons & Max 20 Results (12)
  { step: 3, code: "A3-301", name: "Spotlight #1 Best Match Card", nameBn: "স্পটলাইট #১ সেরা ম্যাচ কার্ড", pattern: "Spotlight UI", description: "Highlights top match with score breakdown & reason badges." },
  { step: 3, code: "A3-302", name: "45/35/20 Formula Breakdown", nameBn: "৪৫/৩৫/২০ স্কোর সূত্র বার", pattern: "Formula Bar", description: "Walk (45%) + Time Diff (35%) + Host Reliability (20%)." },
  { step: 3, code: "A3-303", name: "Reason Tag Chips", nameBn: "কারণ ব্যাজ চিপস", pattern: "Reason Pills", description: "Displays clear chips like '120m হাঁটা, ২ মিনিট পার্থক্য'।" },
  { step: 3, code: "A3-304", name: "Pro 5-Col Match Score Table", nameBn: "প্রো ৫-কলাম ম্যাচ টেবিল", pattern: "Data Table", description: "Host, Walk, Time Diff, Reliability, and Total Score (0-100)." },
  { step: 3, code: "A3-305", name: "Tie-Breaker Priority Explainer", nameBn: "টাই-ব্রেকার প্রাধান্য কার্ড", pattern: "Tie-Breaker", description: "Equal score -> lower time diff first, then shorter walk." },
  { step: 3, code: "A3-306", name: "Accordion Score Inspector", nameBn: "অ্যাকর্ডিয়ন স্কোর ইন্সপেক্টর", pattern: "Accordion", description: "Expand any match to inspect 45/35/20 point math." },
  { step: 3, code: "A3-307", name: "Max-20 Results Counter Pill", nameBn: "সর্বোচ্চ ২০টি ফলাফল ব্যাজ", pattern: "Result Cap", description: "Shows top 20 sorted matches out of available rides." },
  { step: 3, code: "A3-308", name: "Horizontal Swipe Match Cards", nameBn: "হরিজন্টাল ম্যাচ কার্ডস", pattern: "Card Carousel", description: "Swipeable host match cards with instant Request button." },
  { step: 3, code: "A3-309", name: "Dark Ranked Match Leaderboard", nameBn: "ডার্ক ম্যাচ লিডারবোর্ড", pattern: "Dark Board", description: "Ranked #1, #2, #3 matches in high-contrast dark mode." },
  { step: 3, code: "A3-310", name: "Ticket-Stub Match Rows", nameBn: "টিকেট-স্টাব ম্যাচ সারি", pattern: "Ticket Stubs", description: "Left-bordered match tickets with score pill on right." },
  { step: 3, code: "A3-311", name: "Progress-Ring Score Badges", nameBn: "প্রোগ্রেস-রিং স্কোর ব্যাজ", pattern: "Score Ring", description: "Circular 94% match ring beside each host name." },
  { step: 3, code: "A3-312", name: "WCAG AAA Ranked Match List", nameBn: "হাই-কনট্রাস্ট ম্যাচ তালিকা", pattern: "WCAG AAA", description: "Bold black-on-white match list with reason text." },

  // Step 4: Empty State -> Notify Me & Demand Pool Actions (12)
  { step: 4, code: "A3-401", name: "Dual-CTA Empty Recovery Card", nameBn: "ম্যাচ না পেলে 'পেলে জানাব' ও পুল", pattern: "Empty Recovery", description: "Clear empty state with 'পেলে জানাব' & 'Demand Pool' buttons." },
  { step: 4, code: "A3-402", name: "1-Click Notify-When-Available", nameBn: "১-ক্লিক 'পেলে জানাব' বাটন", pattern: "Alert Opt-In", description: "Saves preference so match.compute alerts you automatically." },
  { step: 4, code: "A3-403", name: "Direct Demand Pool Bridge", nameBn: "সরাসরি Demand Pool ব্রিজ", pattern: "Pool Bridge", description: "Launches ±15m CNG Demand Pool directly from empty search." },
  { step: 4, code: "A3-404", name: "Relaxed-Filter Suggestion Chips", nameBn: "ফিল্টার শিথিল করার পরামর্শ চিপ", pattern: "Relax Chips", description: "Suggests increasing ±flexMinutes or maxWalkM by +15m." },
  { step: 4, code: "A3-405", name: "2-Col Alert vs Pool Split", nameBn: "২-কলাম নোটিশ বনাম পুল স্প্লিট", pattern: "Split Choice", description: "Left: Wait for Carpool Alert; Right: Join CNG Group now." },
  { step: 4, code: "A3-406", name: "3-Step Auto-Match Pipeline", nameBn: "৩-ধাপ অটো-ম্যাচ পাইপলাইন", pattern: "Auto Pipeline", description: "Saved Need -> New Ride Posted -> Instant Match Alert." },
  { step: 4, code: "A3-407", name: "Toast-Confirmed Alert Toggle", nameBn: "টোস্ট-নিশ্চিত অ্যালার্ট টগল", pattern: "Toast Confirm", description: "Toggles 'পেলে জানাব' on with instant green confirmation." },
  { step: 4, code: "A3-408", name: "Dark Empty-State Recovery HUD", nameBn: "ডার্ক এম্পটি-স্টেট রিকভারি", pattern: "Dark HUD", description: "Obsidian zero-match recovery panel with two clear CTAs." },
  { step: 4, code: "A3-409", name: "Warm Editorial Empty Card", nameBn: "ওয়ার্ম এম্পটি-স্টেট কার্ড", pattern: "Warm Card", description: "Friendly calm card when no rides match yet." },
  { step: 4, code: "A3-410", name: "Bento Recovery Actions", nameBn: "বেনটো রিকভারি অ্যাকশন কার্ড", pattern: "Bento Grid", description: "Notify Me, Join CNG Pool, and Adjust Time tiles." },
  { step: 4, code: "A3-411", name: "Mobile Bottom-Dock Recovery", nameBn: "মোবাইল বটম-ডক রিকভারি", pattern: "Mobile Dock", description: "Thumb-friendly 'পেলে জানাব' & 'Demand Pool' bottom bar." },
  { step: 4, code: "A3-412", name: "WCAG AAA Empty-State Card", nameBn: "হাই-কনট্রাস্ট এম্পটি কার্ড", pattern: "WCAG AAA", description: "Bold black-on-white empty recovery card with 2 CTAs." },
];

export const A03_STEP_VARIETIES: A03StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
