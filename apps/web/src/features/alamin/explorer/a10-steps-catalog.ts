export interface A10StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A10StepVariety, "id">> = [
  // Step 1: Join Waitlist Only When Full & Departure Cutoff (12)
  { step: 1, code: "A10-101", name: "Join Waitlist (0 Seats) + Cutoff", nameBn: "সিট খালি না থাকলে ওয়েটলিস্ট যোগ", pattern: "Queue Join", description: "Waitlist opens only when seatsLeft == 0; closes automatically at departure." },
  { step: 1, code: "A10-102", name: "Unique (rideId + userId) Guard", nameBn: "ডুপ্লিকেট-মুক্ত ওয়েটলিস্ট গার্ড", pattern: "Unique Key", description: "Prevents duplicate WaitlistEntry rows for the same ride and user." },
  { step: 1, code: "A10-103", name: "Seats > 0 vs Seats == 0 Split", nameBn: "সিট আছে বনাম সিট নেই স্প্লিট", pattern: "Split Card", description: "Seats > 0 -> Book directly; Seats == 0 -> Join Waitlist button." },
  { step: 1, code: "A10-104", name: "Departure Cutoff Lock Badge", nameBn: "যাত্রার সময়ে ওয়েটলিস্ট বন্ধ", pattern: "Time Lock", description: "Automatically closes waitlist when departure time passes." },
  { step: 1, code: "A10-105", name: "Dark Waitlist Entry HUD", nameBn: "ডার্ক ওয়েটলিস্ট এন্ট্রি HUD", pattern: "Dark HUD", description: "Obsidian status for WaitlistEntry(fromSeq..toSeq, status)." },
  { step: 1, code: "A10-106", name: "Ticket-Stub Waitlist Ticket", nameBn: "টিকেট-স্টাব ওয়েটলিস্ট টিকেট", pattern: "Ticket Stubs", description: "Left-bordered waitlist pass showing queue position & segment range." },
  { step: 1, code: "A10-107", name: "Bento Waitlist Eligibility", nameBn: "বেনটো ওয়েটলিস্ট যোগ্যতা", pattern: "Bento Grid", description: "Seats Left: 0, Unique Entry: Yes, Cutoff: Departure Time." },
  { step: 1, code: "A10-108", name: "Compact Waitlist Join Row", nameBn: "কম্প্যাক্ট ওয়েটলিস্ট যোগ সারি", pattern: "Compact Row", description: "Single-line ride info + 1-tap Join Waitlist button." },
  { step: 1, code: "A10-109", name: "Segment-Range Waitlist Pill", nameBn: "সেগমেন্ট-ভিত্তিক ওয়েটলিস্ট পিল", pattern: "Segment Pill", description: "Displays requested fromSeq -> toSeq segment span." },
  { step: 1, code: "A10-110", name: "Warm Full-Ride Waitlist Card", nameBn: "ওয়ার্ম ফুল-রাইড ওয়েটলিস্ট কার্ড", pattern: "Warm Card", description: "Friendly prompt inviting rider to join queue when ride is full." },
  { step: 1, code: "A10-111", name: "Glassmorphic Waitlist Join", nameBn: "গ্লাস ওয়েটলিস্ট কার্ড", pattern: "Backdrop Blur", description: "Frosted glass waitlist entry card." },
  { step: 1, code: "A10-112", name: "WCAG AAA Waitlist Gate", nameBn: "হাই-কনট্রাস্ট ওয়েটলিস্ট গেট", pattern: "WCAG AAA", description: "Bold black-on-white Waitlist eligibility and cutoff." },

  // Step 2: FIFO Full-Segment Seat Match & Notify (12)
  { step: 2, code: "A10-201", name: "FIFO Full-Segment Match Queue", nameBn: "FIFO পুরো পথের সিট ম্যাচ কিউ", pattern: "FIFO Queue", description: "When a seat frees up, notifies the first queued rider whose full path fits." },
  { step: 2, code: "A10-202", name: "Segment Fit Check Diff", nameBn: "পুরো পথে সিট যাচাই তুলনা", pattern: "Segment Fit", description: "Skips riders if only partial segment opened; notifies first full-path fit." },
  { step: 2, code: "A10-203", name: "Dark FIFO Dispatcher HUD", nameBn: "ডার্ক FIFO ডিসপ্যাচার HUD", pattern: "Dark CLI", description: "Monospace queue scan notifying first eligible full-path rider." },
  { step: 2, code: "A10-204", name: "3-Step Notify Stepper", nameBn: "৩-ধাপ নোটিফিকেশন স্টেপার", pattern: "Stepper", description: "Seat Freed -> Full-Path Check -> First Rider Notified." },
  { step: 2, code: "A10-205", name: "Notified Rider Highlight Card", nameBn: "নোটিশপ্রাপ্ত যাত্রী হাইলাইট কার্ড", pattern: "Alert Card", description: "Shows notifiedAt timestamp and active 15-minute booking window." },
  { step: 2, code: "A10-206", name: "Bento FIFO Matching KPIs", nameBn: "বেনটো FIFO ম্যাচিং KPI", pattern: "Bento Grid", description: "Order: FIFO, Check: Full fromSeq..toSeq, Action: Notify." },
  { step: 2, code: "A10-207", name: "Ticket-Stub Queue Dispatch", nameBn: "টিকেট-স্টাব কিউ ডিসপ্যাচ", pattern: "Ticket Stubs", description: "Emerald stub for matched rider; slate stub for skipped partial fit." },
  { step: 2, code: "A10-208", name: "Compact FIFO Match Pill", nameBn: "কম্প্যাক্ট FIFO ম্যাচ পিল", pattern: "Status Pill", description: "Single-line '#1 Rashedul · Full Path Fits · Notified'." },
  { step: 2, code: "A10-209", name: "Live Seat-Free Simulator", nameBn: "লাইভ সিট-খালি সিমুলেটর", pattern: "Live Sim", description: "Simulate seat cancellation to watch #1 full-path rider get notified." },
  { step: 2, code: "A10-210", name: "Warm Queue Notification Toast", nameBn: "ওয়ার্ম সিট-খালি নোটিফিকেশন", pattern: "Toast Alert", description: "Instant alert: 'সিট খালি হয়েছে — আপনার পুরো পথে সিট পাওয়া গেছে!'" },
  { step: 2, code: "A10-211", name: "Glassmorphic FIFO Card", nameBn: "গ্লাস FIFO ম্যাচ কার্ড", pattern: "Backdrop Blur", description: "Frosted glass FIFO waitlist matching card." },
  { step: 2, code: "A10-212", name: "WCAG AAA FIFO Queue", nameBn: "হাই-কনট্রাস্ট FIFO কিউ", pattern: "WCAG AAA", description: "Bold black-on-white FIFO full-segment notification rule." },

  // Step 3: No-Seat-Hold Notice & 15-Minute Rotation (12)
  { step: 3, code: "A10-301", name: "No-Seat-Hold + 15m Timer Card", nameBn: "সিট ধরে রাখা হয় না ও ১৫-মি. টাইমার", pattern: "No-Hold Banner", description: "Explicitly states seats are not held; 15m timeout rotates to next rider." },
  { step: 3, code: "A10-302", name: "15-Min Countdown Progress", nameBn: "১৫ মিনিটের কাউন্টডাউন বার", pattern: "Timer Bar", description: "Visualizes 15:00 window before notification advances to next rider." },
  { step: 3, code: "A10-303", name: "Auto-Rotate to Next Rider Split", nameBn: "১৫মি পরে পরের জনে রোটেশন", pattern: "Split Rotation", description: "0-15m: Rider #1 Window; >15m Unbooked: Advances to Rider #2." },
  { step: 3, code: "A10-304", name: "Warm Editorial No-Hold Notice", nameBn: "ওয়ার্ম 'সিট ধরে রাখা হয় না' নোটিশ", pattern: "Warm Banner", description: "Clear Bengali notice: 'সিট ধরে রাখা হবে না — দ্রুত বুক করুন'।" },
  { step: 3, code: "A10-305", name: "Dark 15m Rotation HUD", nameBn: "ডার্ক ১৫-মি. রোটেশন HUD", pattern: "Dark HUD", description: "Obsidian timer tracking notifiedAt + 15m rotation." },
  { step: 3, code: "A10-306", name: "Ticket-Stub Rotation Alert", nameBn: "টিকেট-স্টাব রোটেশন এলার্ট", pattern: "Ticket Stubs", description: "Amber left-border warning about non-held seat & 15m expiry." },
  { step: 3, code: "A10-307", name: "Bento No-Hold Rules Grid", nameBn: "বেনটো নো-হোল্ড নিয়মাবলি", pattern: "Bento Grid", description: "Seat Hold: No, Window: 15 Min, On Expiry: Next Rider." },
  { step: 3, code: "A10-308", name: "Compact No-Hold Status Pill", nameBn: "কম্প্যাক্ট নো-হোল্ড পিল", pattern: "Status Pill", description: "Single-line 'সিট ধরে রাখা হয় না · ১৫ মিনিটে বুক না করলে পরের জন'।" },
  { step: 3, code: "A10-309", name: "1-Tap Book Now Before Expiry", nameBn: "১৫মি শেষের আগে এক-ট্যাপ বুকিং", pattern: "Quick Book", description: "Direct 'এখনই বুক করুন' CTA inside the 15-minute notice." },
  { step: 3, code: "A10-310", name: "Interactive 15m Expiry Sim", nameBn: "ইন্টারেক্টিভ ১৫মি এক্সপায়ারি সিম", pattern: "Live Sim", description: "Simulate 15m timeout to see notification pass to #2." },
  { step: 3, code: "A10-311", name: "Glassmorphic No-Hold Card", nameBn: "গ্লাস নো-হোল্ড কার্ড", pattern: "Backdrop Blur", description: "Frosted glass 15-minute window & no-hold disclosure." },
  { step: 3, code: "A10-312", name: "WCAG AAA No-Hold Disclosure", nameBn: "হাই-কনট্রাস্ট নো-হোল্ড নোটিশ", pattern: "WCAG AAA", description: "Bold black-on-white no-seat-hold & 15m rotation notice." },

  // Step 4: Host Cancel -> Alternative Ride or Bus/Metro Advice (12)
  { step: 4, code: "A10-401", name: "Host Cancel -> Alt Ride or Transit", nameBn: "হোস্ট বাতিলে বিকল্প রাইড বা বাস/মেট্রো", pattern: "Fallback Card", description: "Re-runs matcher on Host cancel; suggests Bus/Metro with no guarantee if none." },
  { step: 4, code: "A10-402", name: "2-Col Alt Ride vs Bus/Metro", nameBn: "বিকল্প রাইড বনাম বাস/মেট্রো স্প্লিট", pattern: "Split View", description: "If matching ride found -> show it; else -> Bus/Metro suggestion." },
  { step: 4, code: "A10-403", name: "No-Guarantee Transit Disclaimer", nameBn: "নিশ্চয়তা-বিহীন ট্রানজিট পরামর্শ", pattern: "Disclaimer", description: "Clearly marks Bus/Metro option as advisory without seat guarantee." },
  { step: 4, code: "A10-404", name: "Interactive Alt-Match Toggle", nameBn: "বিকল্প রাইড বনাম ট্রানজিট সিমুলেটর", pattern: "Live Toggle", description: "Switch between 'Alt Ride Found' and 'No Match -> Bus/Metro'." },
  { step: 4, code: "A10-405", name: "Dark Cancellation Recovery HUD", nameBn: "ডার্ক ক্যানসেল রিকভারি HUD", pattern: "Dark HUD", description: "Obsidian auto-rematch & transit fallback card." },
  { step: 4, code: "A10-406", name: "3-Step Cancel Fallback Flow", nameBn: "৩-ধাপ ক্যানসেল ফলব্যাক ফ্লো", pattern: "Stepper", description: "Host Cancels -> Re-Run Match -> Alt Ride or Bus/Metro Advice." },
  { step: 4, code: "A10-407", name: "Transit Route Badge Strip", nameBn: "বাস ও মেট্রোরেল বিকল্প ব্যাজ", pattern: "Transit Badges", description: "Shows Dhaka Bus / MRT Line-6 suggestion badges when no carpool fits." },
  { step: 4, code: "A10-408", name: "Bento Fallback Options", nameBn: "বেনটো বিকল্প অপশন গ্রিড", pattern: "Bento Grid", description: "Auto Rematch, Bus Option, Metro Rail Option (No Guarantee)." },
  { step: 4, code: "A10-409", name: "Warm Editorial Cancel Support", nameBn: "ওয়ার্ম ক্যানসেল সহায়তা কার্ড", pattern: "Warm Card", description: "Calm reassurance & immediate alternative options after Host cancel." },
  { step: 4, code: "A10-410", name: "Ticket-Stub Transit Fallback", nameBn: "টিকেট-স্টাব ট্রানজিট ফলব্যাক", pattern: "Ticket Stubs", description: "Teal stub for alt carpool; amber stub for Bus/Metro advice." },
  { step: 4, code: "A10-411", name: "Glassmorphic Transit Fallback", nameBn: "গ্লাস ট্রানজিট ফলব্যাক কার্ড", pattern: "Backdrop Blur", description: "Frosted glass alternative ride & transit advice." },
  { step: 4, code: "A10-412", name: "WCAG AAA Cancel Fallback", nameBn: "হাই-কনট্রাস্ট ক্যানসেল ফলব্যাক", pattern: "WCAG AAA", description: "Bold black-on-white alternative ride & transit guidance." },
];

export const A10_STEP_VARIETIES: A10StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
