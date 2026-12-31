export interface A07StepVariety {
  id: number; // 1..36
  step: 1 | 2 | 3;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A07StepVariety, "id">> = [
  // Step 1: hasOverdue Detection & New Booking / Waitlist Lock (12)
  { step: 1, code: "A7-101", name: "Overdue Lock Banner + ACCEPTED Safe", nameBn: "বকেয়া লক ব্যানার ও ACCEPTED সুরক্ষা", pattern: "Status Banner", description: "Blocks new bookings & waitlist when unpaid dueAt < now; keeps ACCEPTED rides safe." },
  { step: 1, code: "A7-102", name: "Due-Date Condition Formula Strip", nameBn: "hasOverdue শর্ত সূত্র স্ট্রিপ", pattern: "Formula Strip", description: "Shows paidAt == null AND dueAt < now -> hasOverdue = true." },
  { step: 1, code: "A7-103", name: "2-Col Locked vs Preserved Split", nameBn: "বন্ধ বনাম সচল ফিচার স্প্লিট", pattern: "Split Card", description: "Left: New Booking & Waitlist Locked; Right: Existing ACCEPTED Bookings Active." },
  { step: 1, code: "A7-104", name: "Overdue Days Counter Badge", nameBn: "বকেয়া দিন গণনা ব্যাজ", pattern: "Overdue Badge", description: "Highlights exact days past dueAt and overdue amount (৳)." },
  { step: 1, code: "A7-105", name: "Dark Overdue Gate HUD", nameBn: "ডার্ক বকেয়া গেট HUD", pattern: "Dark HUD", description: "Obsidian lockout indicator for overdue rider accounts." },
  { step: 1, code: "A7-106", name: "Inline Booking Button Lock Guard", nameBn: "বুকিং বাটন ইনলাইন লক", pattern: "Button Guard", description: "Disables 'Request Seat' & 'Notify Me' with clear overdue reason." },
  { step: 1, code: "A7-107", name: "Warm Editorial Grace-Expired Card", nameBn: "ওয়ার্ম মেয়াদোত্তীর্ণ সতর্কতা কার্ড", pattern: "Warm Card", description: "Polite amber warning explaining temporary booking pause." },
  { step: 1, code: "A7-108", name: "Bento Lockout Rules Grid", nameBn: "বেনটো লকআউট নিয়মাবলি", pattern: "Bento Grid", description: "New Booking: Locked, Waitlist: Locked, ACCEPTED: Preserved." },
  { step: 1, code: "A7-109", name: "Ticket-Stub Overdue Notice", nameBn: "টিকেট-স্টাব বকেয়া নোটিশ", pattern: "Ticket Stubs", description: "Left-bordered rose overdue alert vs emerald ACCEPTED ticket." },
  { step: 1, code: "A7-110", name: "Compact Overdue Status Pill", nameBn: "কম্প্যাক্ট বকেয়া স্ট্যাটাস পিল", pattern: "Status Pill", description: "Single-line 'বকেয়া: ৳240 · নতুন বুকিং বন্ধ · ACCEPTED সচল' strip." },
  { step: 1, code: "A7-111", name: "Glassmorphic Overdue Guard", nameBn: "গ্লাস বকেয়া গার্ড কার্ড", pattern: "Backdrop Blur", description: "Frosted glass overdue warning with instant Jump-to-Billing link." },
  { step: 1, code: "A7-112", name: "WCAG AAA Overdue Lockout", nameBn: "হাই-কনট্রাস্ট বকেয়া লকআউট", pattern: "WCAG AAA", description: "High-contrast black-on-white overdue lockout banner." },

  // Step 2: 1-Tap 'দিয়েছি' Instant Auto-Unlock (12)
  { step: 2, code: "A7-201", name: "Interactive দিয়েছি -> Instant Unlock", nameBn: "'দিয়েছি' চাপলেই তাৎক্ষণিক আনলক", pattern: "Live Unlock", description: "Clicking 'দিয়েছি' clears hasOverdue immediately and re-enables booking." },
  { step: 2, code: "A7-202", name: "Locked -> Paid -> Unlocked Stepper", nameBn: "লক → পরিশোধ → চালু স্টেপার", pattern: "3-Step Flow", description: "Visualizes instant transition from OVERDUE to ACTIVE." },
  { step: 2, code: "A7-203", name: "TxnRef + Unlock Action Strip", nameBn: "TxnRef সহ আনলক অ্যাকশন স্ট্রিপ", pattern: "Inline Pay", description: "Enter bKash/Nagad TxnRef and click 'দিয়েছি' to lift block." },
  { step: 2, code: "A7-204", name: "Zero-Wait Re-Enablement Badge", nameBn: "অপেক্ষাহীন পুনরায় চালু ব্যাজ", pattern: "Instant Badge", description: "No moderator wait needed to resume booking after 'দিয়েছি'." },
  { step: 2, code: "A7-205", name: "Dark Unlock Terminal", nameBn: "ডার্ক আনলক টার্মিনাল", pattern: "Dark CLI", description: "Shows paidAt != null -> hasOverdue: false -> BOOKING_OPEN." },
  { step: 2, code: "A7-206", name: "Before vs After Pay Comparison", nameBn: "পরিশোধের আগে বনাম পরে তুলনা", pattern: "Split Diff", description: "Before: Booking Locked; After 'দিয়েছি': Booking & Waitlist Open." },
  { step: 2, code: "A7-207", name: "Floating Sticky Pay-to-Unlock Bar", nameBn: "স্টিকি পে-টু-আনলক বার", pattern: "Sticky Dock", description: "Bottom action bar showing overdue amount and 1-tap 'দিয়েছি'." },
  { step: 2, code: "A7-208", name: "Bento Unlock Confirmation", nameBn: "বেনটো আনলক কনফার্মেশন", pattern: "Bento Grid", description: "Overdue Cleared, New Booking Ready, Waitlist Ready." },
  { step: 2, code: "A7-209", name: "Celebration Unlock Toast", nameBn: "আনলক সফল টোস্ট কার্ড", pattern: "Success Toast", description: "Friendly confirmation when overdue settlement is marked paid." },
  { step: 2, code: "A7-210", name: "Accordion Settlement Unlock", nameBn: "অ্যাকর্ডিয়ন বকেয়া পরিশোধ", pattern: "Accordion", description: "Expand overdue settlement row to pay and unlock account." },
  { step: 2, code: "A7-211", name: "Glassmorphic Unlock Card", nameBn: "গ্লাস আনলক কার্ড", pattern: "Backdrop Blur", description: "Frosted glass payment-to-unlock transition card." },
  { step: 2, code: "A7-212", name: "WCAG AAA Pay & Unlock Strip", nameBn: "হাই-কনট্রাস্ট পে ও আনলক", pattern: "WCAG AAA", description: "Bold accessible 'দিয়েছি' button to lift booking block." },

  // Step 3: Host Rides, SOS & Cancel Always Allowed (12)
  { step: 3, code: "A7-301", name: "Always-Open Safety & Host Trio", nameBn: "হোস্ট রাইড, SOS ও বাতিল সচল কার্ড", pattern: "Safety Trio", description: "Even when overdue, Host Rides, SOS, and Ride Cancel remain 100% active." },
  { step: 3, code: "A7-302", name: "SOS Priority Bypass Shield", nameBn: "SOS অগ্রাধিকার বাইপাস শিল্ড", pattern: "SOS Shield", description: "Emergency SOS is never blocked by billing or overdue state." },
  { step: 3, code: "A7-303", name: "Host Offering Exemption Badge", nameBn: "হোস্ট হিসেবে রাইড দেওয়ার ছাড়", pattern: "Host Exempt", description: "Overdue users can still offer rides as Host to earn credits." },
  { step: 3, code: "A7-304", name: "2-Col Blocked vs Exempt Matrix", nameBn: "ব্লকড বনাম আনব্লকড ম্যাট্রিক্স", pattern: "Matrix Split", description: "Blocked: New Seat/Waitlist; Exempt: Host Ride, SOS, Cancel." },
  { step: 3, code: "A7-305", name: "Dark Safety Exemption HUD", nameBn: "ডার্ক সেফটি এক্সেম্পশন HUD", pattern: "Dark HUD", description: "Obsidian status proving SOS, Cancel, and Host remain ONLINE." },
  { step: 3, code: "A7-306", name: "Pro 4-Row Permission Table", nameBn: "৪-সারি ফিচার পারমিশন টেবিল", pattern: "Data Table", description: "Action-by-action table showing Blocked vs Allowed during overdue." },
  { step: 3, code: "A7-307", name: "Interactive Overdue Sim Toggle", nameBn: "বকেয়া সিমুলেশন টগল", pattern: "Live Sim", description: "Toggle Overdue ON/OFF to verify Host, SOS, and Cancel stay enabled." },
  { step: 3, code: "A7-308", name: "Ticket-Stub Safety Guarantee", nameBn: "টিকেট-স্টাব সেফটি গ্যারান্টি", pattern: "Ticket Stubs", description: "Emerald left-border guarantee for SOS, Cancel & Host duties." },
  { step: 3, code: "A7-309", name: "Compact Exemption Strip", nameBn: "কম্প্যাক্ট সেফটি সচল স্ট্রিপ", pattern: "Compact Strip", description: "Single-line 'Host রাইড ✓ · SOS ✓ · বাতিল ✓ (বকেয়া থাকলেও সচল)'." },
  { step: 3, code: "A7-310", name: "Bento Exemption Tiles", nameBn: "বেনটো সেফটি টাইলস", pattern: "Bento Grid", description: "3 green tiles: Host Rides Active, SOS Active, Cancel Active." },
  { step: 3, code: "A7-311", name: "Warm Reassurance Banner", nameBn: "ওয়ার্ম আশ্বাস ব্যানার", pattern: "Warm Banner", description: "Reassures users that safety (SOS) & cancellations are never restricted." },
  { step: 3, code: "A7-312", name: "WCAG AAA Safety Exemption", nameBn: "হাই-কনট্রাস্ট সেফটি পারমিশন", pattern: "WCAG AAA", description: "Bold black-on-white safety & host exemption notice." },
];

export const A07_STEP_VARIETIES: A07StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
