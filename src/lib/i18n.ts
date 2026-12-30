export type Locale = "en" | "bn";

export interface LocalizedText {
  en: string;
  bn: string;
}

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function formatBDT(amount: number, locale: Locale): string {
  const formatted = Math.round(amount).toLocaleString(locale === "bn" ? "bn-BD" : "en-IN");
  return `৳${formatted}`;
}

export function formatNumber(value: number, locale: Locale): string {
  return value.toLocaleString(locale === "bn" ? "bn-BD" : "en-US");
}

export const copy = {
  brand: {
    tagline: {
      en: "Verified campus & office carpooling",
      bn: "ক্যাম্পাস ও অফিসের ভেরিফায়েড কারপুলিং",
    },
  },
  nav: {
    routes: { en: "Routes", bn: "রুট ম্যাচিং" },
    howItWorks: { en: "Trust & Services", bn: "নিরাপত্তা ও সার্ভিস" },
    costSplit: { en: "Cost Split", bn: "খরচ হিসাব" },
    dashboards: { en: "Dashboards", bn: "ড্যাশবোর্ড" },
    verifyId: { en: "Verify ID", bn: "আইডি যাচাই" },
    langToggle: { en: "বাংলা", bn: "English" },
  },
  hero: {
    title: {
      en: "Daily shared commutes strictly inside your campus and office community.",
      bn: "প্রতিদিনের অফিস ও ক্যাম্পাস যাতায়াত, শুধুমাত্র ভেরিফায়েড কমিউনিটির সাথে।",
    },
    subtitle: {
      en: "Match with verified students and coworkers heading down the same Dhaka corridor at the same hour. Book a recurring seat and split actual monthly fuel costs automatically.",
      bn: "একই সময়ে একই ঢাকার রুটে যাতায়াত করা যাচাইকৃত শিক্ষার্থী ও সহকর্মীদের সাথে যুক্ত হও। প্রতিদিনের আসন বুক করো আর মাসিক জ্বালানি খরচ স্বয়ংক্রিয়ভাবে ভাগ করে নাও।",
    },
    primaryCta: {
      en: "Verify institutional ID",
      bn: "প্রাতিষ্ঠানিক আইডি যাচাই করো",
    },
    secondaryCta: {
      en: "Preview role dashboards",
      bn: "ড্যাশবোর্ড প্রিভিউ দেখো",
    },
    trustPoint1: {
      en: "Closed .edu / corporate email OTP",
      bn: "প্রাতিষ্ঠানিক ইমেইল ও আইডি যাচাইকৃত",
    },
    trustPoint2: {
      en: "Sun–Thu recurring seats",
      bn: "রবি–বৃহস্পতি নিয়মিত আসন বুকিং",
    },
    trustPoint3: {
      en: "Fair monthly ledger split",
      bn: "স্বচ্ছ মাসিক খরচ ভাগাভাগির হিসাব",
    },
    livePreviewLabel: {
      en: "Live corridor match preview",
      bn: "লাইভ রুট ও স্টপেজ ম্যাচ প্রিভিউ",
    },
    overlapSuffix: {
      en: "route overlap",
      bn: "রুট মিল",
    },
    monthlyPerRider: {
      en: "Monthly share",
      bn: "মাসিক খরচ",
    },
    seatsOpen: {
      en: "seats open",
      bn: "টি আসন ফাঁকা",
    },
  },
  matcher: {
    title: {
      en: "Find matching stops along your morning corridor",
      bn: "তোমার সকালের রুটের স্টপেজ অনুযায়ী ম্যাচ খুঁজে নাও",
    },
    subtitle: {
      en: "Select a corridor, boarding stop, drop-off, and departure window. The route matching engine highlights the shared segment and ranks verified hosts.",
      bn: "একটি রুট, ওঠার ও নামার স্টপেজ এবং সময় বেছে নাও। ম্যাচিং অ্যালগরিদম তাৎক্ষণিকভাবে মিল থাকা অংশ এবং ভেরিফায়েড রাইড হোস্ট দেখাবে।",
    },
    corridorLabel: { en: "Corridor", bn: "করিডোর" },
    pickupLabel: { en: "Boarding stop", bn: "ওঠার স্টপেজ" },
    dropoffLabel: { en: "Drop-off stop", bn: "নামার স্টপেজ" },
    timeLabel: { en: "Departure window", bn: "ছাড়ার সময়" },
    sharedStops: { en: "Shared stops", bn: "মিল থাকা স্টপেজ" },
    sharedDistance: { en: "Shared distance", bn: "যৌথ দূরত্ব" },
    matchScore: { en: "Match score", bn: "ম্যাচ স্কোর" },
    estMonthly: { en: "Est. monthly share", bn: "আনুমানিক মাসিক খরচ" },
    matchingHostsHeading: {
      en: "Compatible verified hosts",
      bn: "উপযুক্ত ভেরিফায়েড রাইড হোস্ট",
    },
    requestSeat: { en: "Request seat", bn: "আসনের অনুরোধ" },
    requested: { en: "Seat requested", bn: "অনুরোধ পাঠানো হয়েছে" },
    verifiedBadge: { en: "Verified ID", bn: "ভেরিফায়েড আইডি" },
    noMatches: {
      en: "Pick a boarding stop earlier than your drop-off stop to view route matches.",
      bn: "রুট ম্যাচ দেখতে নামার স্টপেজের আগের একটি ওঠার স্টপেজ নির্বাচন করো।",
    },
    legendHost: { en: "Full host route", bn: "হোস্টের সম্পূর্ণ রুট" },
    legendShared: { en: "Your matched segment", bn: "তোমার মিল থাকা অংশ" },
    legendSelected: { en: "Boarding / drop-off", bn: "ওঠা / নামার স্টপেজ" },
    detourNote: {
      en: "Detour tolerance: max 0.8 km from primary corridor",
      bn: "সর্বোচ্চ রুট বিচ্যুতি সহনশীলতা: ০.৮ কিমি",
    },
  },
  trust: {
    title: {
      en: "Why closed community commuting works better",
      bn: "কেন সাধারণ রাইড-শেয়ারিংয়ের চেয়ে কমিউনিটি কারপুলিং সেরা",
    },
    subtitle: {
      en: "Commercial ride-hailing is built for one-off trips with strangers. CommuteSync connects verified peers who take the same road every week.",
      bn: "সাধারণ রাইড অ্যাপগুলো অচেনা চালকের সাথে তাৎক্ষণিক ভ্রমণের জন্য তৈরি এবং প্রতিদিন ব্যবহারে ব্যয়বহুল। CommuteSync একই ক্যাম্পাস বা অফিসের মানুষদের নিরাপদ ও সাশ্রয়ীভাবে যুক্ত করে।",
    },
    comparisonTitle: {
      en: "Side-by-side reality",
      bn: "তুলনামূলক চিত্র",
    },
    ordinaryApp: { en: "Standard ride-sharing", bn: "সাধারণ রাইড-শেয়ারিং অ্যাপ" },
    commuteSync: { en: "CommuteSync", bn: "CommuteSync" },
    servicesTitle: {
      en: "Two dedicated background services",
      bn: "দুটি আলাদা ব্যাকগ্রাউন্ড সার্ভিস কাঠামো",
    },
    servicesSubtitle: {
      en: "Core route matching and monthly cost splitting run independently so bookings stay fast and monthly statements stay auditable.",
      bn: "রুট ম্যাচিং এবং মাসিক খরচ ভাগাভাগির হিসাব আলাদা ব্যাকগ্রাউন্ড সার্ভিস হিসেবে চলে, যাতে বুকিং দ্রুত থাকে এবং হিসাব শতভাগ নির্ভুল থাকে।",
    },
  },
  calculator: {
    title: {
      en: "Monthly cost split calculator",
      bn: "মাসিক খরচ ভাগাভাগির ক্যালকুলেটর",
    },
    subtitle: {
      en: "See how much each commuter pays monthly compared to solo ride-sharing in Dhaka.",
      bn: "ঢাকায় এককভাবে রাইড-শেয়ারিংয়ে যাতায়াতের তুলনায় CommuteSync-এ প্রতি মাসে কত সাশ্রয় হবে তা হিসাব করো।",
    },
    corridorPreset: { en: "Route distance (round trip)", bn: "দৈনিক আসা-যাওয়ার দূরত্ব" },
    commuteDays: { en: "Commute days / month", bn: "মাসে যাতায়াতের দিন" },
    ridersSharing: { en: "Passengers sharing fuel", bn: "যাত্রী সংখ্যা (হোস্টসহ)" },
    soloRideFare: { en: "Est. solo ride-app / day", bn: "একক রাইড অ্যাপে দৈনিক ভাড়া" },
    fuelRate: { en: "Fuel & maintenance / km", bn: "জ্বালানি ও রক্ষণাবেক্ষণ / কিমি" },
    yourMonthlyShare: { en: "Your monthly share", bn: "তোমার মাসিক খরচ" },
    monthlySavings: { en: "Monthly savings vs solo apps", bn: "প্রতি মাসে সাশ্রয়" },
    totalPool: { en: "Total monthly route pool", bn: "মোট মাসিক রুট খরচ" },
    perDayEquiv: { en: "Per commute day", bn: "প্রতিদিনের খরচ" },
    savingsLabel: { en: "cheaper", bn: "সাশ্রয়ী" },
    soloLabel: { en: "Solo ride apps", bn: "একক রাইড অ্যাপ" },
    syncLabel: { en: "CommuteSync share", bn: "CommuteSync শেয়ার" },
    breakdownTitle: { en: "Automated monthly pool breakdown", bn: "স্বয়ংক্রিয় মাসিক খরচের বিবরণ" },
    fuelCost: { en: "Estimated fuel / CNG / octane", bn: "আনুমানিক জ্বালানি (অকটেন/সিএনজি)" },
    tollsParking: { en: "Flyover toll & campus parking", bn: "ফ্লাইওভার টোল ও পার্কিং" },
    hostUpkeep: { en: "Host vehicle upkeep buffer (8%)", bn: "হোস্টের গাড়ি রক্ষণাবেক্ষণ (৮%)" },
  },
  roles: {
    title: {
      en: "Built around three community roles",
      bn: "তিনটি নির্দিষ্ট রোলের জন্য সাজানো ড্যাশবোর্ড",
    },
    subtitle: {
      en: "Open any interactive preview below to explore how riders book seats, hosts manage routes, and moderators protect institutional trust.",
      bn: "যাত্রী, রাইড হোস্ট এবং মডারেটর—তিনটি রোলের জন্য তৈরি ইন্টারঅ্যাক্টিভ ড্যাশবোর্ডগুলো সরাসরি ঘুরে দেখো।",
    },
    openPreview: { en: "Open dashboard", bn: "ড্যাশবোর্ড খোলো" },
  },
  footer: {
    note: {
      en: "CommuteSync UI Foundation — Phase 1 interactive prototype using realistic Dhaka campus and office corridor data.",
      bn: "CommuteSync ইউআই ফাউন্ডেশন — প্রথম ধাপের ইন্টারঅ্যাক্টিভ প্রোটোটাইপ (ঢাকার ক্যাম্পাস ও অফিস রুটের ডেমো ডেটাসহ)।",
    },
    product: { en: "Platform", bn: "প্ল্যাটফর্ম" },
    dashboards: { en: "Role Dashboards", bn: "রোল ড্যাশবোর্ড" },
    account: { en: "Verification", bn: "ভেরিফিকেশন" },
    language: { en: "Language", bn: "ভাষা" },
  },
};
