import type { LocalizedText } from "./i18n";

export interface Stop {
  id: string;
  name: LocalizedText;
  landmark: LocalizedText;
  kmFromStart: number;
  x: number;
  y: number;
  labelPos: "top" | "bottom";
  zone: LocalizedText;
}

export interface HostListing {
  id: string;
  name: LocalizedText;
  roleTitle: LocalizedText;
  org: string;
  emailDomain: string;
  verifiedType: "corporate" | "campus";
  corridorId: string;
  pickupStopIndex: number;
  dropoffStopIndex: number;
  departureTime: string;
  vehicle: LocalizedText;
  seatsTotal: number;
  seatsTaken: number;
  monthlyBasePool: number;
  rating: number;
  completedTrips: number;
  genderPref: LocalizedText;
}

export interface Corridor {
  id: string;
  code: string;
  name: LocalizedText;
  shortName: LocalizedText;
  audience: LocalizedText;
  totalKm: number;
  avgMonthlyPool: number;
  soloDailyFare: number;
  stops: Stop[];
  activeHosts: number;
}

export const CORRIDORS: Corridor[] = [
  {
    id: "kuril-malibag",
    code: "C-00",
    name: {
      en: "Kuril — Bashundhara — Notun Bazar — Badda — Rampura — Malibag",
      bn: "কুড়িল — বসুন্ধরা — নতুন বাজার — বাড্ডা — রামপুরা — মালিবাগ",
    },
    shortName: {
      en: "Pragati Sarani (Kuril → Malibag)",
      bn: "প্রগতি সরণি (কুড়িল → মালিবাগ)",
    },
    audience: {
      en: "Pragati Sarani offices & campuses",
      bn: "প্রগতি সরণির অফিস ও ক্যাম্পাস",
    },
    totalKm: 11.4,
    avgMonthlyPool: 11600,
    soloDailyFare: 350,
    activeHosts: 12,
    stops: [
      {
        id: "kuril",
        name: { en: "Kuril", bn: "কুড়িল" },
        landmark: { en: "Kuril Flyover West", bn: "কুড়িল ফ্লাইওভার পশ্চিম" },
        kmFromStart: 0,
        x: 68,
        y: 116,
        labelPos: "bottom",
        zone: { en: "North", bn: "উত্তর" },
      },
      {
        id: "bashundhara",
        name: { en: "Bashundhara", bn: "বসুন্ধরা" },
        landmark: { en: "Main Gate", bn: "মেইন গেট" },
        kmFromStart: 1.9,
        x: 196,
        y: 84,
        labelPos: "top",
        zone: { en: "Campus", bn: "ক্যাম্পাস" },
      },
      {
        id: "notun-bazar",
        name: { en: "Notun Bazar", bn: "নতুন বাজার" },
        landmark: { en: "Intersection", bn: "নতুন বাজার মোড়" },
        kmFromStart: 4.1,
        x: 326,
        y: 118,
        labelPos: "bottom",
        zone: { en: "Transit", bn: "ট্রানজিট" },
      },
      {
        id: "badda",
        name: { en: "Badda", bn: "বাড্ডা" },
        landmark: { en: "Link Road", bn: "লিঙ্ক রোড" },
        kmFromStart: 6.4,
        x: 454,
        y: 82,
        labelPos: "top",
        zone: { en: "Office Hub", bn: "অফিস হাব" },
      },
      {
        id: "rampura",
        name: { en: "Rampura", bn: "রামপুরা" },
        landmark: { en: "TV Center / Bridge", bn: "টিভি সেন্টার / ব্রিজ" },
        kmFromStart: 8.8,
        x: 582,
        y: 118,
        labelPos: "bottom",
        zone: { en: "Transit", bn: "ট্রানজিট" },
      },
      {
        id: "malibag",
        name: { en: "Malibag", bn: "মালিবাগ" },
        landmark: { en: "Mouchak Mor", bn: "মৌচাক মোড়" },
        kmFromStart: 11.4,
        x: 708,
        y: 88,
        labelPos: "top",
        zone: { en: "Central", bn: "কেন্দ্রীয়" },
      },
    ],
  },
  {
    id: "uttara-motijheel",
    code: "C-01",
    name: {
      en: "Uttara — Banani — Gulshan — Motijheel",
      bn: "উত্তরা — বনানী — গুলশান — মতিঝিল",
    },
    shortName: {
      en: "Uttara to Motijheel",
      bn: "উত্তরা থেকে মতিঝিল",
    },
    audience: {
      en: "Corporate offices & banks",
      bn: "কর্পোরেট অফিস ও ব্যাংক",
    },
    totalKm: 22.4,
    avgMonthlyPool: 16800,
    soloDailyFare: 680,
    activeHosts: 14,
    stops: [
      {
        id: "uttara-s7",
        name: { en: "Uttara S7", bn: "উত্তরা সেক্টর ৭" },
        landmark: { en: "House Building", bn: "হাউস বিল্ডিং" },
        kmFromStart: 0,
        x: 68,
        y: 120,
        labelPos: "bottom",
        zone: { en: "North", bn: "উত্তর" },
      },
      {
        id: "airport",
        name: { en: "Airport", bn: "এয়ারপোর্ট" },
        landmark: { en: "Rail Station Gate", bn: "রেলস্টেশন গেট" },
        kmFromStart: 4.1,
        x: 175,
        y: 88,
        labelPos: "top",
        zone: { en: "North", bn: "উত্তর" },
      },
      {
        id: "khilkhet",
        name: { en: "Khilkhet", bn: "খিলক্ষেত" },
        landmark: { en: "Kuril Flyover", bn: "কুড়িল ফ্লাইওভার" },
        kmFromStart: 7.5,
        x: 280,
        y: 118,
        labelPos: "bottom",
        zone: { en: "Transit", bn: "ট্রানজিট" },
      },
      {
        id: "banani",
        name: { en: "Banani", bn: "বনানী" },
        landmark: { en: "Road 11 Bridge", bn: "রোড ১১ ব্রিজ" },
        kmFromStart: 12.2,
        x: 392,
        y: 82,
        labelPos: "top",
        zone: { en: "Office Hub", bn: "অফিস হাব" },
      },
      {
        id: "gulshan-1",
        name: { en: "Gulshan 1", bn: "গুলশান ১" },
        landmark: { en: "Circle South", bn: "সার্কেল দক্ষিণ" },
        kmFromStart: 14.8,
        x: 500,
        y: 116,
        labelPos: "bottom",
        zone: { en: "Office Hub", bn: "অফিস হাব" },
      },
      {
        id: "mohakhali",
        name: { en: "Tejgaon", bn: "তেজগাঁও" },
        landmark: { en: "Satrasta Crossing", bn: "সাতরাস্তা মোড়" },
        kmFromStart: 18.0,
        x: 604,
        y: 88,
        labelPos: "top",
        zone: { en: "Commercial", bn: "বাণিজ্যিক" },
      },
      {
        id: "motijheel",
        name: { en: "Motijheel", bn: "মতিঝিল" },
        landmark: { en: "Dilkusha C/A", bn: "দিলকুশা বাণিজ্যিক এলাকা" },
        kmFromStart: 22.4,
        x: 710,
        y: 120,
        labelPos: "bottom",
        zone: { en: "CBD", bn: "কেন্দ্রীয় হাব" },
      },
    ],
  },
  {
    id: "mirpur-buet",
    code: "C-02",
    name: {
      en: "Mirpur 10 — Farmgate — Shahbagh — BUET / DU",
      bn: "মিরপুর ১০ — ফার্মগেট — শাহবাগ — বুয়েট / ঢাবি",
    },
    shortName: {
      en: "Mirpur to BUET/DU",
      bn: "মিরপুর থেকে বুয়েট/ঢাবি",
    },
    audience: {
      en: "Public university students & faculty",
      bn: "বিশ্ববিদ্যালয়ের শিক্ষার্থী ও শিক্ষক",
    },
    totalKm: 13.6,
    avgMonthlyPool: 11200,
    soloDailyFare: 420,
    activeHosts: 19,
    stops: [
      {
        id: "mirpur-10",
        name: { en: "Mirpur 10", bn: "মিরপুর ১০" },
        landmark: { en: "Roundabout East", bn: "গোলচত্বর পূর্ব" },
        kmFromStart: 0,
        x: 70,
        y: 108,
        labelPos: "bottom",
        zone: { en: "Residential", bn: "আবাসিক" },
      },
      {
        id: "kazipara",
        name: { en: "Kazipara", bn: "কাজীপাড়া" },
        landmark: { en: "Metro Pillar 286", bn: "মেট্রো পিলার ২৮৬" },
        kmFromStart: 2.3,
        x: 190,
        y: 80,
        labelPos: "top",
        zone: { en: "Residential", bn: "আবাসিক" },
      },
      {
        id: "agargaon",
        name: { en: "Agargaon", bn: "আগারগাঁও" },
        landmark: { en: "IDB Bhaban", bn: "আইডিবি ভবন" },
        kmFromStart: 4.9,
        x: 315,
        y: 118,
        labelPos: "bottom",
        zone: { en: "Civic Hub", bn: "অফিস এলাকা" },
      },
      {
        id: "farmgate",
        name: { en: "Farmgate", bn: "ফার্মগেট" },
        landmark: { en: "Khamarbari Mor", bn: "খামারবাড়ি মোড়" },
        kmFromStart: 7.4,
        x: 448,
        y: 80,
        labelPos: "top",
        zone: { en: "Transit", bn: "ট্রানজিট" },
      },
      {
        id: "shahbagh",
        name: { en: "Shahbagh", bn: "শাহবাগ" },
        landmark: { en: "TSC / Museum Gate", bn: "টিএসসি / জাদুঘর" },
        kmFromStart: 11.2,
        x: 582,
        y: 118,
        labelPos: "bottom",
        zone: { en: "Campus", bn: "ক্যাম্পাস" },
      },
      {
        id: "buet",
        name: { en: "BUET", bn: "বুয়েট" },
        landmark: { en: "Polashi Mor Gate", bn: "পলাশী মোড় গেট" },
        kmFromStart: 13.6,
        x: 706,
        y: 88,
        labelPos: "top",
        zone: { en: "Campus", bn: "ক্যাম্পাস" },
      },
    ],
  },
  {
    id: "dhanmondi-bashundhara",
    code: "C-03",
    name: {
      en: "Dhanmondi 27 — Mohakhali — Gulshan 2 — Bashundhara R/A",
      bn: "ধানমন্ডি ২৭ — মহাখালী — গুলশান ২ — বসুন্ধরা আ/এ",
    },
    shortName: {
      en: "Dhanmondi to NSU",
      bn: "ধানমন্ডি থেকে বসুন্ধরা",
    },
    audience: {
      en: "Private universities & tech offices",
      bn: "বেসরকারি বিশ্ববিদ্যালয় ও টেক অফিস",
    },
    totalKm: 15.8,
    avgMonthlyPool: 13800,
    soloDailyFare: 520,
    activeHosts: 16,
    stops: [
      {
        id: "dhanmondi-27",
        name: { en: "Dhanmondi 27", bn: "ধানমন্ডি ২৭" },
        landmark: { en: "Rapa Plaza", bn: "রাপা প্লাজা" },
        kmFromStart: 0,
        x: 68,
        y: 116,
        labelPos: "bottom",
        zone: { en: "Campus", bn: "ক্যাম্পাস" },
      },
      {
        id: "bijoy-sarani",
        name: { en: "Bijoy Sarani", bn: "বিজয় সরণি" },
        landmark: { en: "Novotheatre Mor", bn: "নভোথিয়েটার মোড়" },
        kmFromStart: 3.4,
        x: 196,
        y: 82,
        labelPos: "top",
        zone: { en: "Transit", bn: "ট্রানজিট" },
      },
      {
        id: "mohakhali-fly",
        name: { en: "Mohakhali", bn: "মহাখালী" },
        landmark: { en: "BRACU / Amtoli", bn: "মহাখালী আমতলী" },
        kmFromStart: 6.1,
        x: 325,
        y: 116,
        labelPos: "bottom",
        zone: { en: "Campus / Hub", bn: "ক্যাম্পাস হাব" },
      },
      {
        id: "gulshan-2",
        name: { en: "Gulshan 2", bn: "গুলশান ২" },
        landmark: { en: "Roundabout North", bn: "গোলচত্বর উত্তর" },
        kmFromStart: 9.7,
        x: 454,
        y: 82,
        labelPos: "top",
        zone: { en: "Office Hub", bn: "অফিস হাব" },
      },
      {
        id: "notun-bazar",
        name: { en: "Notun Bazar", bn: "নতুন বাজার" },
        landmark: { en: "US Embassy Link", bn: "নতুন বাজার মোড়" },
        kmFromStart: 12.6,
        x: 582,
        y: 116,
        labelPos: "bottom",
        zone: { en: "Transit", bn: "ট্রানজিট" },
      },
      {
        id: "bashundhara",
        name: { en: "Bashundhara", bn: "বসুন্ধরা আ/এ" },
        landmark: { en: "NSU / IUB Gate", bn: "এনএসইউ / আইইউবি গেট" },
        kmFromStart: 15.8,
        x: 708,
        y: 86,
        labelPos: "top",
        zone: { en: "Campus", bn: "ক্যাম্পাস" },
      },
    ],
  },
];

export const HOST_LISTINGS: HostListing[] = [
  {
    id: "h-ps-1",
    name: { en: "Tanvir Rahman", bn: "তানভীর রহমান" },
    roleTitle: { en: "Product Engineer", bn: "প্রোডাক্ট ইঞ্জিনিয়ার" },
    org: "BRAC Bank PLC",
    emailDomain: "@bracbank.com",
    verifiedType: "corporate",
    corridorId: "kuril-malibag",
    pickupStopIndex: 0,
    dropoffStopIndex: 5,
    departureTime: "08:00",
    vehicle: { en: "Toyota Aqua · Blue", bn: "টয়োটা অ্যাকুয়া · নীল" },
    seatsTotal: 3,
    seatsTaken: 1,
    monthlyBasePool: 11600,
    rating: 4.9,
    completedTrips: 84,
    genderPref: { en: "Open to verified peers", bn: "সব ভেরিফায়েড সদস্য" },
  },
  {
    id: "h-ps-2",
    name: { en: "Farhana Yeasmin", bn: "ফারহানা ইয়াসমিন" },
    roleTitle: { en: "Faculty Lecturer", bn: "প্রভাষক" },
    org: "BRAC University",
    emailDomain: "@g.bracu.ac.bd",
    verifiedType: "campus",
    corridorId: "kuril-malibag",
    pickupStopIndex: 1,
    dropoffStopIndex: 5,
    departureTime: "08:30",
    vehicle: { en: "Honda Grace · Silver", bn: "হোন্ডা গ্রেস · সিলভার" },
    seatsTotal: 3,
    seatsTaken: 2,
    monthlyBasePool: 10800,
    rating: 5.0,
    completedTrips: 62,
    genderPref: { en: "Women-only option", bn: "শুধুমাত্র নারী যাত্রী" },
  },
  {
    id: "h1",
    name: { en: "Tanvir Ahmed", bn: "তানভীর আহমেদ" },
    roleTitle: { en: "Senior Analyst", bn: "সিনিয়র অ্যানালিস্ট" },
    org: "BRAC Bank PLC",
    emailDomain: "@bracbank.com",
    verifiedType: "corporate",
    corridorId: "uttara-motijheel",
    pickupStopIndex: 0,
    dropoffStopIndex: 6,
    departureTime: "07:45",
    vehicle: { en: "Toyota Axio · White", bn: "টয়োটা অ্যাক্সিও · সাদা" },
    seatsTotal: 3,
    seatsTaken: 2,
    monthlyBasePool: 16800,
    rating: 4.9,
    completedTrips: 142,
    genderPref: { en: "Open to verified peers", bn: "সব ভেরিফায়েড সদস্য" },
  },
  {
    id: "h2",
    name: { en: "Nusrat Jahan", bn: "নুসরাত জাহান" },
    roleTitle: { en: "Product Lead", bn: "প্রোডাক্ট লিড" },
    org: "Grameenphone",
    emailDomain: "@grameenphone.com",
    verifiedType: "corporate",
    corridorId: "uttara-motijheel",
    pickupStopIndex: 0,
    dropoffStopIndex: 4,
    departureTime: "08:00",
    vehicle: { en: "Honda Civic · Silver", bn: "হোন্ডা সিভিক · সিলভার" },
    seatsTotal: 3,
    seatsTaken: 1,
    monthlyBasePool: 14200,
    rating: 5.0,
    completedTrips: 98,
    genderPref: { en: "Women-only option", bn: "শুধুমাত্র নারী যাত্রী" },
  },
  {
    id: "h3",
    name: { en: "Mahfuzul Karim", bn: "মাহফুজুল করিম" },
    roleTitle: { en: "Finance Manager", bn: "ফাইন্যান্স ম্যানেজার" },
    org: "Eastern Bank",
    emailDomain: "@ebl-bd.com",
    verifiedType: "corporate",
    corridorId: "uttara-motijheel",
    pickupStopIndex: 1,
    dropoffStopIndex: 6,
    departureTime: "08:30",
    vehicle: { en: "Toyota Premio · Pearl", bn: "টয়োটা প্রিমিও · পার্ল" },
    seatsTotal: 4,
    seatsTaken: 2,
    monthlyBasePool: 15800,
    rating: 4.8,
    completedTrips: 184,
    genderPref: { en: "Open to verified peers", bn: "সব ভেরিফায়েড সদস্য" },
  },
  {
    id: "h4",
    name: { en: "Sadia Islam", bn: "সাদিয়া ইসলাম" },
    roleTitle: { en: "CSE Lecturer", bn: "সিএসই প্রভাষক" },
    org: "BUET",
    emailDomain: "@buet.ac.bd",
    verifiedType: "campus",
    corridorId: "mirpur-buet",
    pickupStopIndex: 0,
    dropoffStopIndex: 5,
    departureTime: "07:45",
    vehicle: { en: "Toyota Allion · Slate", bn: "টয়োটা অ্যালিয়ন · স্লেট" },
    seatsTotal: 3,
    seatsTaken: 2,
    monthlyBasePool: 11200,
    rating: 4.9,
    completedTrips: 120,
    genderPref: { en: "Women & faculty priority", bn: "নারী ও শিক্ষক অগ্রাধিকার" },
  },
  {
    id: "h5",
    name: { en: "Rafiqul Hasan", bn: "রফিকুল হাসান" },
    roleTitle: { en: "Final Year BBA", bn: "বিবিএ শেষ বর্ষ" },
    org: "Dhaka University",
    emailDomain: "@du.ac.bd",
    verifiedType: "campus",
    corridorId: "mirpur-buet",
    pickupStopIndex: 0,
    dropoffStopIndex: 4,
    departureTime: "08:00",
    vehicle: { en: "Toyota Corolla · Black", bn: "টয়োটা করোলা · কালো" },
    seatsTotal: 4,
    seatsTaken: 2,
    monthlyBasePool: 10400,
    rating: 4.8,
    completedTrips: 76,
    genderPref: { en: "Open to verified peers", bn: "সব ভেরিফায়েড সদস্য" },
  },
  {
    id: "h6",
    name: { en: "Farhana Yasmin", bn: "ফারহানা ইয়াসমিন" },
    roleTitle: { en: "ECE Undergraduate", bn: "ইসিই শিক্ষার্থী" },
    org: "North South University",
    emailDomain: "@northsouth.edu",
    verifiedType: "campus",
    corridorId: "dhanmondi-bashundhara",
    pickupStopIndex: 0,
    dropoffStopIndex: 5,
    departureTime: "08:00",
    vehicle: { en: "Honda Grace · Blue", bn: "হোন্ডা গ্রেস · নীল" },
    seatsTotal: 3,
    seatsTaken: 1,
    monthlyBasePool: 13800,
    rating: 5.0,
    completedTrips: 112,
    genderPref: { en: "Women-only option", bn: "শুধুমাত্র নারী যাত্রী" },
  },
  {
    id: "h7",
    name: { en: "Imran Chowdhury", bn: "ইমরান চৌধুরী" },
    roleTitle: { en: "Software Engineer", bn: "সফটওয়্যার ইঞ্জিনিয়ার" },
    org: "bKash Limited",
    emailDomain: "@bkash.com",
    verifiedType: "corporate",
    corridorId: "dhanmondi-bashundhara",
    pickupStopIndex: 0,
    dropoffStopIndex: 3,
    departureTime: "08:30",
    vehicle: { en: "Toyota Aqua · Grey", bn: "টয়োটা অ্যাকুয়া · ধূসর" },
    seatsTotal: 3,
    seatsTaken: 1,
    monthlyBasePool: 12000,
    rating: 4.9,
    completedTrips: 89,
    genderPref: { en: "Open to verified peers", bn: "সব ভেরিফায়েড সদস্য" },
  },
];

export const COMPARISON_ROWS: Array<{
  metric: LocalizedText;
  ordinary: LocalizedText;
  sync: LocalizedText;
}> = [
  {
    metric: { en: "Driver & rider identity", bn: "চালক ও যাত্রীর পরিচয়" },
    ordinary: { en: "Unfamiliar strangers each day", bn: "প্রতিদিন অপরিচিত মানুষ" },
    sync: { en: "Verified .edu / corporate ID only", bn: "শুধুমাত্র ভেরিফায়েড প্রাতিষ্ঠানিক আইডি" },
  },
  {
    metric: { en: "Cost predictability", bn: "খরচের নিশ্চয়তা" },
    ordinary: { en: "Surge pricing in rain & rush hour", bn: "বৃষ্টি ও পিক আওয়ারে বাড়তি ভাড়া" },
    sync: { en: "Fixed monthly shared fuel pool", bn: "নির্দিষ্ট মাসিক জ্বালানি খরচ ভাগ" },
  },
  {
    metric: { en: "Daily booking friction", bn: "দৈনিক বুকিংয়ের ঝামেলা" },
    ordinary: { en: "Re-book and wait every morning", bn: "প্রতিদিন সকালে নতুন করে খোঁজা ও অপেক্ষা" },
    sync: { en: "Recurring Sun–Thu reserved seat", bn: "রবি–বৃহস্পতি স্থায়ী আসন বুকিং" },
  },
  {
    metric: { en: "Community oversight", bn: "নিরাপত্তা ও তদারকি" },
    ordinary: { en: "Generic automated support", bn: "সাধারণ অটোমেটেড সাপোর্ট" },
    sync: { en: "Dedicated campus/office moderators", bn: "নির্ধারিত কমিউনিটি মডারেটর" },
  },
];

export const ORGANIZATIONS = [
  { name: "Bangladesh University of Engineering & Technology (BUET)", domain: "buet.ac.bd", type: "campus" as const },
  { name: "University of Dhaka (DU)", domain: "du.ac.bd", type: "campus" as const },
  { name: "North South University (NSU)", domain: "northsouth.edu", type: "campus" as const },
  { name: "BRAC University", domain: "g.bracu.ac.bd", type: "campus" as const },
  { name: "Grameenphone Ltd.", domain: "grameenphone.com", type: "corporate" as const },
  { name: "BRAC Bank PLC", domain: "bracbank.com", type: "corporate" as const },
  { name: "bKash Limited", domain: "bkash.com", type: "corporate" as const },
];

export interface VerificationQueueItem {
  id: string;
  name: LocalizedText;
  org: string;
  email: string;
  role: "rider" | "host";
  submittedAt: LocalizedText;
  idNumber: string;
  corridor: LocalizedText;
  status: "pending" | "approved" | "rejected";
  flag?: LocalizedText;
}

export const INITIAL_VERIFICATION_QUEUE: VerificationQueueItem[] = [
  {
    id: "v-101",
    name: { en: "Arifur Rahman", bn: "আরিফুর রহমান" },
    org: "BUET",
    email: "1905042@ugrad.cse.buet.ac.bd",
    role: "rider",
    submittedAt: { en: "14 mins ago", bn: "১৪ মিনিট আগে" },
    idNumber: "STU-1905042",
    corridor: { en: "Mirpur 10 to BUET", bn: "মিরপুর ১০ থেকে বুয়েট" },
    status: "pending",
  },
  {
    id: "v-102",
    name: { en: "Samira Hossain", bn: "সামিরা হোসেন" },
    org: "Grameenphone",
    email: "samira.h@grameenphone.com",
    role: "host",
    submittedAt: { en: "38 mins ago", bn: "৩৮ মিনিট আগে" },
    idNumber: "EMP-GP-4821",
    corridor: { en: "Uttara to Banani", bn: "উত্তরা থেকে বনানী" },
    status: "pending",
    flag: { en: "License & vehicle docs attached", bn: "লাইসেন্স ও গাড়ির কাগজ সংযুক্ত" },
  },
  {
    id: "v-103",
    name: { en: "Nayeem Siddiqui", bn: "নাঈম সিদ্দিকী" },
    org: "North South University",
    email: "nayeem.s@northsouth.edu",
    role: "rider",
    submittedAt: { en: "1 hr ago", bn: "১ ঘণ্টা আগে" },
    idNumber: "NSU-2121048",
    corridor: { en: "Dhanmondi to Bashundhara", bn: "ধানমন্ডি থেকে বসুন্ধরা" },
    status: "pending",
  },
  {
    id: "v-104",
    name: { en: "Tamanna Akter", bn: "তামান্না আক্তার" },
    org: "BRAC Bank PLC",
    email: "tamanna.akter@bracbank.com",
    role: "host",
    submittedAt: { en: "2 hrs ago", bn: "২ ঘণ্টা আগে" },
    idNumber: "BBL-9012",
    corridor: { en: "Uttara to Motijheel", bn: "উত্তরা থেকে মতিঝিল" },
    status: "approved",
  },
];

export interface JoinRequest {
  id: string;
  riderName: LocalizedText;
  org: string;
  email: string;
  boardingStop: LocalizedText;
  dropoffStop: LocalizedText;
  matchScore: number;
  daysPerWeek: number;
  status: "pending" | "accepted" | "declined";
}

export const INITIAL_HOST_REQUESTS: JoinRequest[] = [
  {
    id: "jr-1",
    riderName: { en: "Rashedul Islam", bn: "রাশেদুল ইসলাম" },
    org: "BRAC Bank PLC",
    email: "rashed.i@bracbank.com",
    boardingStop: { en: "Airport", bn: "এয়ারপোর্ট" },
    dropoffStop: { en: "Motijheel", bn: "মতিঝিল" },
    matchScore: 94,
    daysPerWeek: 5,
    status: "pending",
  },
  {
    id: "jr-2",
    riderName: { en: "Maliha Tabassum", bn: "মালিহা তাবাসসুম" },
    org: "Eastern Bank",
    email: "maliha.t@ebl-bd.com",
    boardingStop: { en: "Banani", bn: "বনানী" },
    dropoffStop: { en: "Motijheel", bn: "মতিঝিল" },
    matchScore: 81,
    daysPerWeek: 4,
    status: "pending",
  },
];
