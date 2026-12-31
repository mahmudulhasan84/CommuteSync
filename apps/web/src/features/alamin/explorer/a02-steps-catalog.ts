export interface A02StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A02StepVariety, "id">> = [
  // Step 1: Vehicle Registration (12 options)
  { step: 1, code: "A2-101", name: "Segmented Vehicle + Stepper", nameBn: "সেগমেন্টেড গাড়ি ও আসন স্টেপার", pattern: "Segmented", description: "CAR / MICROBUS / CNG pills with - / + passenger seat stepper." },
  { step: 1, code: "A2-102", name: "Visual Icon Fleet Cards", nameBn: "আইকন ফ্লিট সিলেক্টর কার্ড", pattern: "Icon Cards", description: "Visual vehicle cards with max passenger capacity badges." },
  { step: 1, code: "A2-103", name: "2-Col Compact Garage Form", nameBn: "২-কলাম কমপ্যাক্ট গ্যারেজ ফর্ম", pattern: "Compact Grid", description: "Model, Color, Plate & Passenger Seats in a crisp 2-col grid." },
  { step: 1, code: "A2-104", name: "Driver-Excluded Seat Counter", nameBn: "চালক-বাদে আসন কাউন্টার", pattern: "Seat Guard", description: "Explicitly shows driver seat excluded (1..passengerSeats)." },
  { step: 1, code: "A2-105", name: "License Plate Preview Card", nameBn: "নম্বর প্লেট প্রিভিউ কার্ড", pattern: "Plate Card", description: "Live Dhaka Metro-Ga plate badge preview while typing." },
  { step: 1, code: "A2-106", name: "Dark Cockpit Garage Card", nameBn: "ডার্ক ককপিট গ্যারেজ কার্ড", pattern: "Dark HUD", description: "Obsidian vehicle registration panel with teal accents." },
  { step: 1, code: "A2-107", name: "Bento 3-Tile Vehicle Spec", nameBn: "৩-টাইল বেনটো গাড়ি স্পেক", pattern: "Bento Grid", description: "Type, Plate & Passenger Seats in 3 high-contrast tiles." },
  { step: 1, code: "A2-108", name: "Inline Single-Row Fleet Bar", nameBn: "ইনলাইন ফ্লিট রেজিস্ট্রেশন বার", pattern: "Single Row", description: "Ultra-fast single-row vehicle add bar for power hosts." },
  { step: 1, code: "A2-109", name: "Host-Role Verification Pill", nameBn: "HOST রোল যাচাই ব্যাজ", pattern: "Role Guard", description: "Shows HOST-only 403 guard before enabling vehicle creation." },
  { step: 1, code: "A2-110", name: "Accordion Registered Fleet", nameBn: "অ্যাকর্ডিয়ন গাড়ির তালিকা", pattern: "Accordion", description: "Expand registered vehicles to view seat limits & rate caps." },
  { step: 1, code: "A2-111", name: "Glassmorphic Fleet Studio", nameBn: "গ্লাস ফ্লিট স্টুডিও কার্ড", pattern: "Backdrop Blur", description: "Frosted glass vehicle selector with instant add form." },
  { step: 1, code: "A2-112", name: "WCAG AAA Vehicle Ledger", nameBn: "হাই-কনট্রাস্ট গাড়ি ফর্ম", pattern: "WCAG AAA", description: "Bold black-on-white accessible vehicle registration form." },

  // Step 2: Ride Template & Max Cost Guard (12 options)
  { step: 2, code: "A2-201", name: "Day Chips + Max Cost Meter", nameBn: "দিন চিপ ও সর্বোচ্চ ভাড়া মিটার", pattern: "Cost Meter", description: "Sun-Thu default pills with live AppConfig max trip cost bar." },
  { step: 2, code: "A2-202", name: "Interactive Fare Slider + Cap", nameBn: "ইন্টারেক্টিভ ভাড়া স্লাইডার ও সীমা", pattern: "Fare Slider", description: "Drag trip cost slider; turns amber/red if exceeding per-km limit." },
  { step: 2, code: "A2-203", name: "2-Col Template + Route Spec", nameBn: "২-কলাম টেমপ্লেট ও রুট স্পেক", pattern: "Split Form", description: "Template inputs on left, live km × rate calculation on right." },
  { step: 2, code: "A2-204", name: "Women-Only & Day Toggle Strip", nameBn: "মহিলা-সুরক্ষা ও দিন সিলেক্টর", pattern: "Toggle Strip", description: "Prominent Women-Only switch + 7-day active weekday pills." },
  { step: 2, code: "A2-205", name: "AppConfig Rate Formula Pill", nameBn: "প্রতি কিমি সর্বোচ্চ হার সূত্র", pattern: "Formula Pill", description: "Shows Total km × Vehicle Max Rate = Allowed Cap." },
  { step: 2, code: "A2-206", name: "Empty-Days Validation Guard", nameBn: "দিন-নির্বাচন বাধ্যতামূলক গার্ড", pattern: "Validation", description: "Prevents submit if 0 days selected; defaults Sun-Thu." },
  { step: 2, code: "A2-207", name: "Dark Host Template Console", nameBn: "ডার্ক হোস্ট টেমপ্লেট কনসোল", pattern: "Dark Console", description: "High-contrast obsidian template builder with live cap." },
  { step: 2, code: "A2-208", name: "Seat-Cap Clamp Indicator", nameBn: "আসন সীমা ক্ল্যাম্প ইন্ডিকেটর", pattern: "Seat Clamp", description: "Warns if requested seats exceed vehicle passengerSeats." },
  { step: 2, code: "A2-209", name: "Quick-Preset Commute Slots", nameBn: "কুইক প্রিসেট কমিউট স্লট", pattern: "Time Presets", description: "1-tap Morning (08:00 AM) or Evening (05:30 PM) presets." },
  { step: 2, code: "A2-210", name: "Bento Template Summary", nameBn: "বেনটো টেমপ্লেট সামারি", pattern: "Bento Grid", description: "Route, Time, Seats, and Max Fare in 4 clean tiles." },
  { step: 2, code: "A2-211", name: "Warm Editorial Schedule Card", nameBn: "ওয়ার্ম শিডিউল কার্ড", pattern: "Warm Card", description: "Calm paper-toned weekly ride template card." },
  { step: 2, code: "A2-212", name: "Compact 1-Row Template Bar", nameBn: "কম্প্যাক্ট ১-লাইন টেমপ্লেট বার", pattern: "Compact Bar", description: "Minimalist inline template creator." },

  // Step 3: 7-Day Ride Generation & Holiday Skip (12 options)
  { step: 3, code: "A2-301", name: "7-Day Calendar Strip + Holidays", nameBn: "৭-দিনের ক্যালেন্ডার ও ছুটি স্কিপ", pattern: "7-Day Strip", description: "Shows next 7 days, marking Friday/Holidays and past times skipped." },
  { step: 3, code: "A2-302", name: "Idempotent Generation Badge", nameBn: "ডুপ্লিকেট-মুক্ত জেনারেটর ব্যাজ", pattern: "Idempotent", description: "Proves running ride.generate twice creates zero duplicate rides." },
  { step: 3, code: "A2-303", name: "Segment seatsLeft Matrix", nameBn: "সেগমেন্ট seatsLeft ম্যাট্রিক্স", pattern: "Segment Grid", description: "Displays seatsLeft = seats initialized across all 9 route segments." },
  { step: 3, code: "A2-304", name: "Past-Time Today Skip Notice", nameBn: "আজকের সময়-পার স্কিপ নোটিশ", pattern: "Time Guard", description: "Skips today if departTime already passed in Asia/Dhaka." },
  { step: 3, code: "A2-305", name: "Pro 5-Col Generated Rides Table", nameBn: "জেনারেটেড রাইড টেবিল", pattern: "Data Table", description: "Date, Time, Route, Segments, and Status table." },
  { step: 3, code: "A2-306", name: "3-Tier Schedule Kanban", nameBn: "৩-কলাম শিডিউল কানবান", pattern: "Kanban Board", description: "Scheduled Rides | Holiday Skipped | Already Exists." },
  { step: 3, code: "A2-307", name: "Vertical 7-Day Timeline", nameBn: "ভার্টিক্যাল ৭-দিনের টাইমলাইন", pattern: "Timeline", description: "Chronological list of upcoming 7-day generated rides." },
  { step: 3, code: "A2-308", name: "4-Stage Generator Pipeline", nameBn: "৪-ধাপ রাইড জেনারেটর পাইপলাইন", pattern: "Pipeline", description: "Check Holiday -> Check Past -> Check Existing -> Create Ride." },
  { step: 3, code: "A2-309", name: "Ticket-Stub Ride Cards", nameBn: "টিকেট-স্টাব রাইড কার্ড", pattern: "Ticket Stubs", description: "Left-bordered daily ride cards with segment seat count." },
  { step: 3, code: "A2-310", name: "Dark 7-Day Fleet Radar", nameBn: "ডার্ক ৭-দিনের ফ্লিট রাডার", pattern: "Dark HUD", description: "Obsidian summary of active 7-day scheduled trips." },
  { step: 3, code: "A2-311", name: "Holiday Calendar Alert Chip", nameBn: "সরকারি ছুটি অটো-স্কিপ চিপ", pattern: "Holiday Chip", description: "Highlights institution/national holidays skipped automatically." },
  { step: 3, code: "A2-312", name: "Minimalist Generated Ride Pills", nameBn: "মিনিমালিস্ট জেনারেটেড পিলস", pattern: "Pill Strip", description: "Compact horizontal pills of upcoming 7-day rides." },

  // Step 4: 60-Min Conflict & Edit Booking Protection (12 options)
  { step: 4, code: "A2-401", name: "60-Min Overlap Conflict Alert", nameBn: "৬০-মিনিট কনফ্লিক্ট সতর্কবার্তা", pattern: "Conflict Guard", description: "Rejects two active templates within 60 min on overlapping days." },
  { step: 4, code: "A2-402", name: "Booked-Ride Edit Protection", nameBn: "বুকিং-থাকা রাইড সুরক্ষা কার্ড", pattern: "Booking Guard", description: "Unbooked future rides regenerate; booked rides stay unchanged." },
  { step: 4, code: "A2-403", name: "Split: Regenerated vs Protected", nameBn: "রিজেনারেট বনাম সুরক্ষিত স্প্লিট", pattern: "Split Diff", description: "Left: Safe to update; Right: Has active bookings (Host notified)." },
  { step: 4, code: "A2-404", name: "Interactive 60-Min Gap Slider", nameBn: "৬০-মিনিট ব্যবধান স্লাইডার", pattern: "Gap Simulator", description: "Test 30m (Rejected) vs 75m (Allowed) gap between templates." },
  { step: 4, code: "A2-405", name: "Cancel-to-Modify Action Card", nameBn: "রাইড বাতিল করে আপডেট কার্ড", pattern: "Action Card", description: "Notifies Host about booked ride and offers Cancel option if needed." },
  { step: 4, code: "A2-406", name: "3-Step Template Edit Flow", nameBn: "৩-ধাপ টেমপ্লেট এডিট ফ্লো", pattern: "Stepper", description: "Save Edit -> Rebuild Unbooked -> Keep Booked Intact." },
  { step: 4, code: "A2-407", name: "Protected Booking Lock Badge", nameBn: "সক্রিয় বুকিং লক ব্যাজ", pattern: "Lock Badge", description: "Shows lock icon on dates that already have passenger bookings." },
  { step: 4, code: "A2-408", name: "Dark Conflict & Edit Monitor", nameBn: "ডার্ক কনফ্লিক্ট মনিটর", pattern: "Dark HUD", description: "Monospace validation of 60m gap & booking protection." },
  { step: 4, code: "A2-409", name: "Toast Warning on Overlap", nameBn: "ওভারল্যাপ টোস্ট সতর্কতা", pattern: "Toast Alert", description: "Clear Bengali error toast when templates are <60m apart." },
  { step: 4, code: "A2-410", name: "Bento Safety Rules Summary", nameBn: "বেনটো সেফটি রুলস কার্ড", pattern: "Bento Grid", description: "60-Min Gap, Max Cost Cap, Seat Limit & Booking Protection." },
  { step: 4, code: "A2-411", name: "Checklist of Template Guards", nameBn: "টেমপ্লেট গার্ড চেকলিস্ট", pattern: "Checklist", description: "Shows all 4 validations passing before template save." },
  { step: 4, code: "A2-412", name: "WCAG AAA Conflict & Edit Card", nameBn: "হাই-কনট্রাস্ট কনফ্লিক্ট কার্ড", pattern: "WCAG AAA", description: "Bold black-on-white 60m overlap & booking guard notice." },
];

export const A02_STEP_VARIETIES: A02StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
