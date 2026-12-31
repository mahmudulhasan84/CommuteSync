export interface A04StepVariety {
  id: number; // 1..36
  step: 1 | 2 | 3;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A04StepVariety, "id">> = [
  // Step 1: Segment-Based Split & Host Remainder (12)
  { step: 1, code: "A4-101", name: "SVG Donut Share Ring", nameBn: "ডোনাট শেয়ার রিং চার্ট", pattern: "SVG Donut", description: "40% Host / 40% Full Rider / 20% 2nd Seg Rider visual ring." },
  { step: 1, code: "A4-102", name: "Proportional Segment Bar", nameBn: "প্রোপোরশনাল সেগমেন্ট বার", pattern: "Stacked Bar", description: "4 km (৳120) and 6 km (৳180) split proportionally by meters." },
  { step: 1, code: "A4-103", name: "Empty-Segment 100% Host Rule", nameBn: "যাত্রীহীন অংশে ১০০% হোস্ট নিয়ম", pattern: "Empty Rule", description: "Segments with 0 riders go 100% to Host automatically." },
  { step: 1, code: "A4-104", name: "Floor-Round + Host Remainder", nameBn: "নিচের পূর্ণসংখ্যা ও হোস্ট ব্যালেন্স", pattern: "Floor Math", description: "Rider shares floor to whole poisha; odd remainder goes to Host." },
  { step: 1, code: "A4-105", name: "2-Col Segment vs Rider Split", nameBn: "২-কলাম সেগমেন্ট ও রাইডার ভাগ", pattern: "Split Grid", description: "Left: Segment meter split; Right: Per-rider exact shares." },
  { step: 1, code: "A4-106", name: "Dark Fare Split HUD", nameBn: "ডার্ক ভাড়া ভাগ HUD", pattern: "Dark HUD", description: "Obsidian breakdown of meter-weighted tripCost shares." },
  { step: 1, code: "A4-107", name: "Recharts Segment Cost Bars", nameBn: "রি-চার্টস সেগমেন্ট খরচ", pattern: "Bar Chart", description: "Visualizes Host vs Full Rider vs Partial Rider shares." },
  { step: 1, code: "A4-108", name: "Ticket-Stub Share Cards", nameBn: "টিকেট-স্টাব শেয়ার কার্ড", pattern: "Ticket Stubs", description: "Left-bordered share cards for Host, Rider 1, Rider 2." },
  { step: 1, code: "A4-109", name: "Interactive 300 Taka Simulator", nameBn: "ইন্টারেক্টিভ খরচ সিমুলেটর", pattern: "Live Calc", description: "Adjust tripCost (৳) and see live segment shares update." },
  { step: 1, code: "A4-110", name: "No-Rider 100% Host Badge", nameBn: "যাত্রী না থাকলে ১০০% হোস্ট", pattern: "Solo Guard", description: "When 0 riders board, Host covers 100% of tripCost." },
  { step: 1, code: "A4-111", name: "Glassmorphic Split Studio", nameBn: "গ্লাস ফ্লোটিং খরচ কার্ড", pattern: "Backdrop Blur", description: "Frosted glass card with meter-weighted cost breakdown." },
  { step: 1, code: "A4-112", name: "WCAG AAA Cost Split Table", nameBn: "হাই-কনট্রাস্ট খরচ টেবিল", pattern: "WCAG AAA", description: "Bold black-on-white segment cost table." },

  // Step 2: quoteMaxShare Worst-Case Quote (12)
  { step: 2, code: "A4-201", name: "Max-Share Highlight Banner", nameBn: "সর্বোচ্চ শেয়ার (quoteMaxShare) ব্যানার", pattern: "Max Banner", description: "Shows worst-case quote assuming only Host + You share segments." },
  { step: 2, code: "A4-202", name: "Actual vs Max-Share Range", nameBn: "সম্ভাব্য বনাম সর্বোচ্চ খরচ রেঞ্জ", pattern: "Range Bar", description: "Shows 'Pay ৳90–৳150 (Max guaranteed ৳150)'." },
  { step: 2, code: "A4-203", name: "1+1 Host-and-Rider Formula", nameBn: "হোস্ট + আপনি (১+১) কোট সূত্র", pattern: "Formula Pill", description: "Segment cost ÷ 2 across your traveled segments." },
  { step: 2, code: "A4-204", name: "Segment Picker + Live Quote", nameBn: "সেগমেন্ট পিকার ও লাইভ কোট", pattern: "Live Quote", description: "Select fromSeq & toSeq to see quoteMaxShare update instantly." },
  { step: 2, code: "A4-205", name: "Price-Cap Guarantee Shield", nameBn: "সর্বোচ্চ মূল্যের নিশ্চয়তা শিল্ড", pattern: "Price Cap", description: "Assures rider they will NEVER pay more than quoteMaxShare." },
  { step: 2, code: "A4-206", name: "Dark Max-Quote Terminal", nameBn: "ডার্ক ম্যাক্স-কোট টার্মিনাল", pattern: "Dark CLI", description: "Monospace readout of quoteMaxShare in integer poisha." },
  { step: 2, code: "A4-207", name: "2-Card Co-Rider Savings", nameBn: "সহযাত্রী বাড়লে সাশ্রয় কার্ড", pattern: "Savings Diff", description: "Compare solo-with-host (৳150) vs 2-rider shared (৳100)." },
  { step: 2, code: "A4-208", name: "Compact Quote Pill", nameBn: "কম্প্যাক্ট ম্যাক্স-কোট পিল", pattern: "Header Pill", description: "Single-line 'Max Share: ৳150 (Less if others join)'." },
  { step: 2, code: "A4-209", name: "Bento 3-Tile Quote Card", nameBn: "৩-টাইল বেনটো কোট কার্ড", pattern: "Bento Grid", description: "Your Distance, Max Quote (1+1), and Potential Discount." },
  { step: 2, code: "A4-210", name: "Mobile Quote Bottom Strip", nameBn: "মোবাইল কোট স্ট্রিপ", pattern: "Mobile Strip", description: "Thumb-friendly max quote summary before booking." },
  { step: 2, code: "A4-211", name: "Warm Quote Explanation Card", nameBn: "ওয়ার্ম কোট ব্যাখ্যা কার্ড", pattern: "Warm Card", description: "Plain-Bangla explanation of quoteMaxShare protection." },
  { step: 2, code: "A4-212", name: "WCAG AAA Max-Share Card", nameBn: "হাই-কনট্রাস্ট ম্যাক্স-কোট", pattern: "WCAG AAA", description: "Bold black-on-white quoteMaxShare card." },

  // Step 3: Exact Zero-Sum Proof (hostShare + Σshares = tripCost) (12)
  { step: 3, code: "A4-301", name: "Zero-Sum Equation Proof", nameBn: "জিরো-সাম যোগফল প্রমাণ কার্ড", pattern: "Zero-Sum", description: "৳120 (Host) + ৳120 (R1) + ৳60 (R2) = ৳300 Exact!" },
  { step: 3, code: "A4-302", name: "4km + 6km Canonical Test", nameBn: "৪ ও ৬ কিমি ক্যানোনিকাল টেস্ট", pattern: "Spec Proof", description: "Live proof of ৳300 over 4km + 6km -> ৳120, ৳120, ৳60." },
  { step: 3, code: "A4-303", name: "Integer Poisha Audit Receipt", nameBn: "পয়সা-নির্ভুল অডিট রিসিট", pattern: "Receipt", description: "Monospace receipt proving 0 poisha rounding drift." },
  { step: 3, code: "A4-304", name: "Last-Segment Remainder Rule", nameBn: "শেষ অংশে ভাগের বাকি নিয়ম", pattern: "Remainder Pill", description: "Shows odd poisha from tripCost × meters / totalMeters in last segment." },
  { step: 3, code: "A4-305", name: "Pro 4-Col Reconciliation Table", nameBn: "৪-কলাম রিকনসিলিয়েশন টেবিল", pattern: "Data Table", description: "Participant, Segments, Share (৳), and Poisha Exactness." },
  { step: 3, code: "A4-306", name: "Green Check Invariant Badge", nameBn: "ইনভ্যারিয়েন্ট যাচাই ব্যাজ", pattern: "Verified Pill", description: "Shows hostShare + sum(shares) === tripCost ✓." },
  { step: 3, code: "A4-307", name: "Dark Poisha Ledger Check", nameBn: "ডার্ক পয়সা-ম্যাথ চেক", pattern: "Dark HUD", description: "Obsidian invariant verification: 12000 + 12000 + 6000 = 30000p." },
  { step: 3, code: "A4-308", name: "Random-Input Stress Badge", nameBn: "র‍্যান্ডম ইনপুট টেস্ট ব্যাজ", pattern: "Test Proof", description: "Confirms sum === tripCost across 100+ randomized inputs." },
  { step: 3, code: "A4-309", name: "Accordion Math Inspector", nameBn: "অ্যাকর্ডিয়ন ম্যাথ ইন্সপেক্টর", pattern: "Accordion", description: "Expand each segment to verify integer division & remainder." },
  { step: 3, code: "A4-310", name: "Bento Invariant Cards", nameBn: "বেনটো ইনভ্যারিয়েন্ট কার্ডস", pattern: "Bento Grid", description: "Trip Total, Host Share, Rider Sum, and Drift (৳0)." },
  { step: 3, code: "A4-311", name: "2-Col Formula vs Output", nameBn: "সূত্র বনাম ফলাফল তুলনা", pattern: "Split Diff", description: "Left: Exact math formula; Right: Verified ৳300 sum." },
  { step: 3, code: "A4-312", name: "WCAG AAA Zero-Sum Ledger", nameBn: "হাই-কনট্রাস্ট যোগফল লেজার", pattern: "WCAG AAA", description: "Bold black-on-white exact sum verification." },
];

export const A04_STEP_VARIETIES: A04StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
