export interface A09StepVariety {
  id: number; // 1..48
  step: 1 | 2 | 3 | 4;
  code: string;
  name: string;
  nameBn: string;
  pattern: string;
  description: string;
}

const ITEMS: Array<Omit<A09StepVariety, "id">> = [
  // Step 1: User Proposal (approved=false) & Moderator Approval (12)
  { step: 1, code: "A9-101", name: "Pending Queue + 1-Tap Approve", nameBn: "পেন্ডিং প্রস্তাব কিউ ও অনুমোদন", pattern: "Queue Card", description: "User proposals start approved=false; hidden from routes until Moderator approves." },
  { step: 1, code: "A9-102", name: "Unapproved Route Exclusion Guard", nameBn: "অনুমোদন ছাড়া রুটে না আসার গার্ড", pattern: "Route Guard", description: "Shows approved=false stops are excluded from Stop Picker & Ride Creation." },
  { step: 1, code: "A9-103", name: "2-Col Pending vs Approved Stops", nameBn: "অপেক্ষমান বনাম অনুমোদিত স্প্লিট", pattern: "Split View", description: "Left: Pending (approved=false); Right: Live Approved Pickup Points." },
  { step: 1, code: "A9-104", name: "Proposal Form + Pending Badge", nameBn: "নতুন স্টপ প্রস্তাব ফর্ম", pattern: "Submit Form", description: "Users submit stop name & lat/lng -> enters approved=false queue." },
  { step: 1, code: "A9-105", name: "Dark Moderator Stop Console", nameBn: "ডার্ক মডারেটর স্টপ কনসোল", pattern: "Dark HUD", description: "Obsidian review panel for pending pickup point proposals." },
  { step: 1, code: "A9-106", name: "Ticket-Stub Approval Queue", nameBn: "টিকেট-স্টাব অনুমোদন কার্ড", pattern: "Ticket Stubs", description: "Amber stub for pending proposals; emerald stub for approved stops." },
  { step: 1, code: "A9-107", name: "3-Step Proposal Lifecycle", nameBn: "৩-ধাপ প্রস্তাব লাইফসাইকেল", pattern: "Stepper", description: "Proposed (false) -> Moderator Review -> Approved (Live on Route)." },
  { step: 1, code: "A9-108", name: "Bento Stop Approval KPIs", nameBn: "বেনটো স্টপ অনুমোদন KPI", pattern: "Bento Grid", description: "Pending Review, Approved Live, and Rejected counts." },
  { step: 1, code: "A9-109", name: "Compact Approval Pill Row", nameBn: "কম্প্যাক্ট অনুমোদন সারি", pattern: "Compact Row", description: "Single-line stop name, coords, and Approve/Reject pills." },
  { step: 1, code: "A9-110", name: "Warm Editorial Review Notice", nameBn: "ওয়ার্ম স্টপ রিভিউ নোটিশ", pattern: "Warm Banner", description: "Explains why community pickup points require Moderator approval." },
  { step: 1, code: "A9-111", name: "Glassmorphic Stop Queue", nameBn: "গ্লাস স্টপ কিউ কার্ড", pattern: "Backdrop Blur", description: "Frosted glass approval queue for pickup points." },
  { step: 1, code: "A9-112", name: "WCAG AAA Approval Queue", nameBn: "হাই-কনট্রাস্ট অনুমোদন তালিকা", pattern: "WCAG AAA", description: "Bold black-on-white pending stop approval controls." },

  // Step 2: 50-Meter Nearby Stop Deduplication (12)
  { step: 2, code: "A9-201", name: "50m Nearby Stop Alert Card", nameBn: "৫০ মিটার নিকটস্থ স্টপ এলার্ট কার্ড", pattern: "Radius Alert", description: "If an approved stop exists within 50m, suggests using it instead." },
  { step: 2, code: "A9-202", name: "Haversine 50m Distance Meter", nameBn: "৫০ মিটার দূরত্ব মিটার", pattern: "Distance Bar", description: "Visualizes exact distance (e.g. 28m < 50m limit) to nearest stop." },
  { step: 2, code: "A9-203", name: "2-Col Proposed vs Existing 50m", nameBn: "প্রস্তাবিত বনাম ৫০মি নিকটস্থ স্টপ", pattern: "Split Diff", description: "Compare user pin with existing approved stop within 50 meters." },
  { step: 2, code: "A9-204", name: "1-Tap Use Existing Stop CTA", nameBn: "এক-ট্যাপে নিকটস্থ স্টপ ব্যবহার", pattern: "Smart Merge", description: "Button to select the nearby approved stop directly." },
  { step: 2, code: "A9-205", name: "Dark 50m Geo-Fence HUD", nameBn: "ডার্ক ৫০মি জিও-ফেন্স HUD", pattern: "Dark CLI", description: "Monospace 50m spatial deduplication check output." },
  { step: 2, code: "A9-206", name: "50m Radar Ring Badge", nameBn: "৫০ মিটার রাডার রিং ব্যাজ", pattern: "Radar Pill", description: "Shows 50m radius check around submitted coordinates." },
  { step: 2, code: "A9-207", name: "Bento 50m Check Summary", nameBn: "বেনটো ৫০মি যাচাই সামারি", pattern: "Bento Grid", description: "Threshold: 50m, Nearest: 32m, Action: Suggest Existing." },
  { step: 2, code: "A9-208", name: "Ticket-Stub Duplicate Guard", nameBn: "টিকেট-স্টাব ডুপ্লিকেট গার্ড", pattern: "Ticket Stubs", description: "Amber left-border card flagging nearby stop within 50m." },
  { step: 2, code: "A9-209", name: "Compact 50m Warning Strip", nameBn: "কম্প্যাক্ট ৫০মি সতর্কতা স্ট্রিপ", pattern: "Compact Strip", description: "Single-line '৩২ মিটারের মধ্যে স্টপ আছে: Kuril Flyover Gate'." },
  { step: 2, code: "A9-210", name: "Interactive Distance Simulator", nameBn: "ইন্টারেক্টিভ ৫০মি সিমুলেটর", pattern: "Live Sim", description: "Toggle 30m (Match Found) vs 120m (New Proposal Allowed)." },
  { step: 2, code: "A9-211", name: "Glassmorphic 50m Dedupe", nameBn: "গ্লাস ৫০মি ডিডুপ কার্ড", pattern: "Backdrop Blur", description: "Frosted glass nearby-stop suggestion card." },
  { step: 2, code: "A9-212", name: "WCAG AAA 50m Stop Match", nameBn: "হাই-কনট্রাস্ট ৫০মি স্টপ ম্যাচ", pattern: "WCAG AAA", description: "Bold black-on-white 50m proximity warning." },

  // Step 3: Future Ride Delete-Protect & Disable for New Use (12)
  { step: 3, code: "A9-301", name: "Future-Ride Lock + Disable Toggle", nameBn: "ভবিষ্যতের রাইড সুরক্ষা ও বন্ধ টগল", pattern: "Soft Disable", description: "Stops used in future rides cannot be deleted; only disabled for new use." },
  { step: 3, code: "A9-302", name: "409 Conflict Delete Guard", nameBn: "মোছা নিষেধ (409) সুরক্ষা ব্যাজ", pattern: "Delete Guard", description: "Explains why hard-delete is blocked when future rides reference a stop." },
  { step: 3, code: "A9-303", name: "2-Col Active vs Disabled Stops", nameBn: "সচল বনাম নতুন ব্যবহারে বন্ধ স্প্লিট", pattern: "Split View", description: "Existing future rides stay intact; new rides cannot pick disabled stops." },
  { step: 3, code: "A9-304", name: "Stop Lifecycle Status Pills", nameBn: "স্টপ অবস্থা পিল (Active/Disabled)", pattern: "Status Pills", description: "Clear badge showing Active vs Disabled for New Use." },
  { step: 3, code: "A9-305", name: "Dark Integrity Guard HUD", nameBn: "ডার্ক ডেটা-ইন্টিগ্রিটি HUD", pattern: "Dark HUD", description: "Obsidian guard preventing orphan foreign keys on future rides." },
  { step: 3, code: "A9-306", name: "Future Ride Count Chip", nameBn: "ভবিষ্যতের রাইড সংখ্যা চিপ", pattern: "Count Chip", description: "Shows '2 future rides using this stop — disable instead of delete'." },
  { step: 3, code: "A9-307", name: "Warm Editorial Archive Banner", nameBn: "ওয়ার্ম আর্কাইভ নোটিশ ব্যানার", pattern: "Warm Banner", description: "Calm explanation for disabling stops without breaking scheduled rides." },
  { step: 3, code: "A9-308", name: "Bento Stop Protection Grid", nameBn: "বেনটো স্টপ সুরক্ষা গ্রিড", pattern: "Bento Grid", description: "Delete: Blocked, Disable: Allowed, Future Rides: Safe." },
  { step: 3, code: "A9-309", name: "Ticket-Stub Disable Action", nameBn: "টিকেট-স্টাব স্টপ বন্ধ কার্ড", pattern: "Ticket Stubs", description: "Rose-bordered delete block + amber disable button." },
  { step: 3, code: "A9-310", name: "Compact Stop Action Row", nameBn: "কম্প্যাক্ট স্টপ অ্যাকশন সারি", pattern: "Compact Row", description: "Single-line stop name, future ride count, and Disable button." },
  { step: 3, code: "A9-311", name: "Glassmorphic Disable Card", nameBn: "গ্লাস স্টপ-বন্ধ কার্ড", pattern: "Backdrop Blur", description: "Frosted glass soft-disable control." },
  { step: 3, code: "A9-312", name: "WCAG AAA Delete Protection", nameBn: "হাই-কনট্রাস্ট ডিলিট সুরক্ষা", pattern: "WCAG AAA", description: "Bold black-on-white future-ride stop protection notice." },

  // Step 4: Home Address Privacy & Self-Only Origin (12)
  { step: 4, code: "A9-401", name: "Zero-Home-Address Privacy Shield", nameBn: "বাসার ঠিকানা গোপন ও উৎস সুরক্ষা", pattern: "Privacy Shield", description: "Never stores home address; origin point used only for own matching & hidden." },
  { step: 4, code: "A9-402", name: "Self-Only Origin Visibility Diff", nameBn: "নিজের হিসাব বনাম অন্যের দৃশ্যমানতা", pattern: "Visibility Diff", description: "You: Own origin for walk calc; Others: Only approved public pickup point." },
  { step: 4, code: "A9-403", name: "Dark Privacy Lock HUD", nameBn: "ডার্ক প্রাইভেসি লক HUD", pattern: "Dark HUD", description: "Obsidian indicator confirming 0 home addresses stored in DB." },
  { step: 4, code: "A9-404", name: "Public Stop vs Private Origin", nameBn: "পাবলিক স্টপ বনাম প্রাইভেট উৎস", pattern: "2-Col Privacy", description: "Public: Kuril Flyover Gate; Private: Ephemeral self-only distance check." },
  { step: 4, code: "A9-405", name: "Zero-Storage Guarantee Pill", nameBn: "বাসার ঠিকানা সংরক্ষণ-মুক্ত পিল", pattern: "Status Pill", description: "Single-line 'Home Address: Not Stored · Origin: Private'." },
  { step: 4, code: "A9-406", name: "Bento Privacy Rules Grid", nameBn: "বেনটো প্রাইভেসি নিয়মাবলি", pattern: "Bento Grid", description: "No Home Address, Self-Only Origin, Public Pickup Points Only." },
  { step: 4, code: "A9-407", name: "Warm Reassurance Privacy Note", nameBn: "ওয়ার্ম প্রাইভেসি আশ্বাস কার্ড", pattern: "Warm Note", description: "Friendly assurance to riders/hosts that home locations remain private." },
  { step: 4, code: "A9-408", name: "Ticket-Stub Privacy Proof", nameBn: "টিকেট-স্টাব প্রাইভেসি প্রমাণ", pattern: "Ticket Stubs", description: "Emerald left-border guarantee of private origin handling." },
  { step: 4, code: "A9-409", name: "API Payload Privacy Inspector", nameBn: "API পেলোড প্রাইভেসি ইন্সপেক্টর", pattern: "Payload Check", description: "Shows public match cards contain stopId only — never user origin." },
  { step: 4, code: "A9-410", name: "Checklist: 3 Privacy Guarantees", nameBn: "৩টি প্রাইভেসি গ্যারান্টি চেকলিস্ট", pattern: "Checklist", description: "✓ No home address DB column, ✓ Self-only walk calc, ✓ Public stop only." },
  { step: 4, code: "A9-411", name: "Glassmorphic Privacy Banner", nameBn: "গ্লাস প্রাইভেসি ব্যানার", pattern: "Backdrop Blur", description: "Frosted glass privacy shield for pickup points." },
  { step: 4, code: "A9-412", name: "WCAG AAA Privacy Notice", nameBn: "হাই-কনট্রাস্ট প্রাইভেসি নোটিশ", pattern: "WCAG AAA", description: "Bold black-on-white home-address privacy guarantee." },
];

export const A09_STEP_VARIETIES: A09StepVariety[] = ITEMS.map((item, idx) => ({
  id: idx + 1,
  ...item,
}));
