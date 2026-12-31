export interface A07VarietyConfig {
  id: number; // 1..50
  code: string; // "O-001".."O-050"
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<{ name: string; nameBn: string; pattern: string; description: string }> = [
  { name: "Top Slim Alert Ticker", nameBn: "টপ স্লিম অ্যালার্ট টিকার", pattern: "Sticky Top Bar", description: "Full-width slim warning bar pinned at top." },
  { name: "Blocked vs Allowed Split Matrix", nameBn: "ব্লক বনাম অনুমোদিত স্প্লিট", pattern: "2-Col Matrix", description: "Red locked actions vs green preserved actions (SOS, Host, Cancel)." },
  { name: "Frosted Blur Curtain Over Booking", nameBn: "বুকিংয়ের ওপর ফ্রস্টেড ব্লার পর্দা", pattern: "Blur Overlay", description: "Blurs new booking CTA with centered unlock card." },
  { name: "3-Step Recovery Stepper", nameBn: "৩-ধাপ রিকভারি স্টেপার", pattern: "Step Wizard", description: "1. Overdue Notice → 2. Click 'দিয়েছি' → 3. Instant Unlock." },
  { name: "Overdue Days Countdown Clock", nameBn: "বকেয়া দিন কাউন্টডাউন ক্লক", pattern: "Timer Badge", description: "Shows exact days past 7-day dueAt deadline." },
  { name: "Dark Cyber Security Lock", nameBn: "ডার্ক সিকিউরিটি লক গেট", pattern: "Dark Gate", description: "Obsidian security shield locking new bookings." },
  { name: "Warm Editorial Payment Letter", nameBn: "ওয়ার্ম পেমেন্ট রিমাইন্ডার চিঠি", pattern: "Editorial Card", description: "Polite paper-toned overdue notice with 'দিয়েছি' button." },
  { name: "3-Tile Bento Lock Summary", nameBn: "৩-টাইল বেনটো লক সামারি", pattern: "Bento Grid", description: "Amount Due + Locked Features + Active Features tiles." },
  { name: "Radial Risk & Lock Gauge", nameBn: "রেডিয়াল রিস্ক ও লক গেজ", pattern: "SVG Gauge", description: "Circular gauge showing 100% lock until settled." },
  { name: "Compact Inline Pill Warning", nameBn: "কম্প্যাক্ট ইনলাইন পিল সতর্কতা", pattern: "Inline Pill", description: "Single-line rounded pill next to Search/Book." },
  { name: "Kanban: Blocked vs Preserved", nameBn: "কানবান: বন্ধ বনাম চালু", pattern: "Kanban Board", description: "Columns for Locked, Preserved, and Unlock Action." },
  { name: "Vertical Grace-to-Lock Timeline", nameBn: "গ্রেস থেকে লক টাইমলাইন", pattern: "Timeline", description: "Issued -> Day 7 Due -> Day 8 Locked -> Paid Unlocked." },
  { name: "Receipt-Style Overdue Slip", nameBn: "রিসিট-স্টাইল বকেয়া স্লিপ", pattern: "Receipt Slip", description: "Thermal-style due breakdown with instant pay CTA." },
  { name: "Terminal CLI Lock Diagnostic", nameBn: "টার্মিনাল CLI লক ডায়াগনস্টিক", pattern: "Monospace CLI", description: "Developer-style hasOverdue(userId) === true output." },
  { name: "Mobile Bottom-Dock Pay Gate", nameBn: "মোবাইল বটম-ডক পে গেট", pattern: "Mobile Dock", description: "Sticky thumb-zone pay bar locking booking button." },
  { name: "High-Contrast Stripe Warning", nameBn: "হাই-কনট্রাস্ট স্ট্রাইপ সতর্কতা", pattern: "WCAG AAA", description: "Bold black/amber hazard stripe border." },
  { name: "Interactive Lock/Unlock Simulator", nameBn: "লক/আনলক সিমুলেটর সুইচ", pattern: "Toggle Demo", description: "Toggle 'দিয়েছি' to watch booking button unlock live." },
  { name: "Accordion FAQ: What Still Works?", nameBn: "অ্যাকর্ডিয়ন: কী কী চালু থাকবে?", pattern: "Accordion", description: "Expandable list explaining SOS, Host rides & Cancel stay active." },
  { name: "Dual-Role Host vs Rider Card", nameBn: "হোস্ট বনাম যাত্রী প্রভাব কার্ড", pattern: "Role Compare", description: "Shows Rider blocked while Host rides continue." },
  { name: "Floating Toast Notification Gate", nameBn: "ফ্লোটিং টোস্ট নোটিফিকেশন", pattern: "Toast Stack", description: "Elevated floating alert card with dismiss/pay." },
  { name: "Pro Data Table of Unpaid Dues", nameBn: "বকেয়া হিসাবের প্রো টেবিল", pattern: "Data Table", description: "Tabular overdue statement rows with dueAt & action." },
  { name: "Progress Bar: Grace Period Expired", nameBn: "গ্রেস পিরিয়ড প্রোগ্রেস বার", pattern: "Progress Bar", description: "100% red bar showing 7-day window elapsed." },
  { name: "Ticket-Stub Suspension Notice", nameBn: "টিকেট-স্টাব বকেয়া নোটিশ", pattern: "Ticket Stub", description: "Left-bordered ticket showing statement month & amount." },
  { name: "Glassmorphic Floating Gate", nameBn: "গ্লাসমরফিক ফ্লোটিং গেট", pattern: "Backdrop Blur", description: "Translucent frosted gate card over booking area." },
  { name: "Minimalist Text-Only Alert", nameBn: "মিনিমালিস্ট টেক্সট-অনলি অ্যালার্ট", pattern: "Plain Alert", description: "Zero-clutter text notice with underlined 'দিয়েছি' link." },
  { name: "Shield Badge + Quick Pay Chip", nameBn: "শিল্ড ব্যাজ ও কুইক পে চিপ", pattern: "Badge Chip", description: "Compact shield status with instant settle chip." },
  { name: "2-Column Action + Proof Card", nameBn: "২-কলাম অ্যাকশন ও রুল প্রুফ", pattern: "Split Proof", description: "Pay control on left, A-07 rule checklist on right." },
  { name: "Circular Lock Icon Hero Card", nameBn: "বড় লক আইকন হিরো কার্ড", pattern: "Hero Empty/Lock", description: "Centered padlock emblem with clear Bengali guidance." },
  { name: "Ribbon Corner Overdue Tag", nameBn: "কর্নার রিবন বকেয়া ট্যাগ", pattern: "Corner Ribbon", description: "Diagonal OVERDUE ribbon across statement card." },
  { name: "Stepper + Live Booking Button", nameBn: "স্টেপার ও লাইভ বুকিং বাটন", pattern: "Action Gate", description: "Disabled 'Book Ride' button that turns emerald on pay." },
  { name: "Dark Neon Pulse Alert", nameBn: "ডার্ক নিয়ন পালস সতর্কতা", pattern: "Dark Pulse", description: "Glowing amber border on dark slate background." },
  { name: "Key-Value Overdue Audit Box", nameBn: "কি-ভ্যালু বকেয়া অডিট বক্স", pattern: "Key-Value", description: "Hairline key-value pairs for Due, Status & Unlock." },
  { name: "Waitlist + Booking Dual Lock", nameBn: "ওয়েটলিস্ট ও বুকিং ডুয়াল লক", pattern: "Dual Lock", description: "Explicitly shows both Booking and Waitlist paused." },
  { name: "Existing ACCEPTED Ride Safe Card", nameBn: "আগের ACCEPTED বুকিং নিরাপদ কার্ড", pattern: "Safe Badge", description: "Reassures rider that accepted rides are untouched." },
  { name: "SOS & Cancel Always-On Strip", nameBn: "SOS ও বাতিল সবসময় চালু স্ট্রিপ", pattern: "Safety Strip", description: "Highlights emergency SOS & cancellation availability." },
  { name: "Gradient Sunset Warning Banner", nameBn: "গ্রেডিয়েন্ট ওয়ার্নিং ব্যানার", pattern: "Gradient Card", description: "Warm amber-to-rose gradient overdue header." },
  { name: "Compact Sidebar Lock Widget", nameBn: "কম্প্যাক্ট সাইডবার লক উইজেট", pattern: "Sidebar Card", description: "Narrow vertical lock card for sidebars." },
  { name: "Interactive TxnRef + Unlock", nameBn: "ট্রানজেকশন রেফারেন্স ও আনলক", pattern: "Form + Unlock", description: "Enter bKash/Nagad txnRef to immediately unlock." },
  { name: "Checklist of 4 A-07 Rules", nameBn: "A-07 ৪টি নিয়মের চেকলিস্ট", pattern: "Rule Checklist", description: "Interactive verification of all A-07 guarantees." },
  { name: "Monochrome Ink Editorial Alert", nameBn: "মনোক্রম ইঙ্ক এডিটোরিয়াল", pattern: "Ink Minimal", description: "Crisp black-and-white newspaper-style alert." },
  { name: "Pill Matrix of Permissions", nameBn: "অনুমতি পিল ম্যাট্রিক্স", pattern: "Pill Grid", description: "6 status pills (Book ✕, Waitlist ✕, Accepted ✓, Host ✓, SOS ✓, Cancel ✓)." },
  { name: "Drawer-Style Overdue Inspector", nameBn: "ড্রয়ার-স্টাইল বকেয়া ইন্সপেক্টর", pattern: "Slide Drawer", description: "Detailed side-panel style overdue breakdown." },
  { name: "Flashcard Flip: Locked vs Free", nameBn: "ফ্ল্যাশকার্ড: লকড বনাম মুক্ত", pattern: "Flip Card", description: "Click card to toggle Locked vs Paid state." },
  { name: "Horizontal 4-Stage Meter", nameBn: "৪-ধাপ হরিজন্টাল মিটার", pattern: "4-Stage Meter", description: "Issued → Due → Overdue → Paid horizontal bar." },
  { name: "Notification Bell + Lock Popover", nameBn: "বেল আইকন ও লক পপওভার", pattern: "Popover Card", description: "Header notification popover showing overdue lock." },
  { name: "Split Donut + Unlock CTA", nameBn: "স্প্লিট ডোনাট ও আনলক বাটন", pattern: "Donut + CTA", description: "Overdue proportion ring beside instant pay button." },
  { name: "Minimalist Footer Sticky Bar", nameBn: "মিনিমালিস্ট ফুটার স্টিকি বার", pattern: "Footer Bar", description: "Subtle bottom bar that disappears on 'দিয়েছি'." },
  { name: "Executive Summary + Dispute Link", nameBn: "এক্সিকিউটিভ সামারি ও বিরোধ লিংক", pattern: "Exec Card", description: "Clean summary with direct link to statement dispute." },
  { name: "Gamified Unlock Progress Ring", nameBn: "গেমিফায়েড আনলক প্রোগ্রেস রিং", pattern: "Ring + CTA", description: "0% -> 100% unlocked ring when user marks paid." },
  { name: "Zero-Friction Instant Unlock Bar", nameBn: "জিরো-ফ্রিকশন ইনস্ট্যান্ট আনলক", pattern: "Instant Bar", description: "Ultra-fast single-click 'দিয়েছি' unlock strip." },
];

export const A07_VARIETIES: A07VarietyConfig[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  code: `O-${String(idx + 1).padStart(3, "0")}`,
  ...item,
}));
