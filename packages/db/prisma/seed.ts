import crypto from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function hashDemoPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${derived}`;
}

async function ensureCredentialAccount(userId: string, email: string, passwordHash: string) {
  const existing = await prisma.account.findFirst({
    where: { userId, providerId: "credential" },
  });
  if (existing) {
    await prisma.account.update({
      where: { id: existing.id },
      data: { password: passwordHash, accountId: email },
    });
  } else {
    await prisma.account.create({
      data: {
        userId,
        providerId: "credential",
        accountId: email,
        password: passwordHash,
      },
    });
  }
}

async function main() {
  const demoPasswordHash = hashDemoPassword("CommuteSync@2026");
  // 1. Seed all 7 verified institutions idempotently (H-01)
  const institutionSeeds = [
    {
      name: "Bangladesh University of Engineering & Technology (BUET)",
      domain: "buet.ac.bd",
      type: "CAMPUS" as const,
    },
    {
      name: "University of Dhaka (DU)",
      domain: "du.ac.bd",
      type: "CAMPUS" as const,
    },
    {
      name: "North South University (NSU)",
      domain: "northsouth.edu",
      type: "CAMPUS" as const,
    },
    {
      name: "BRAC University",
      domain: "g.bracu.ac.bd",
      type: "CAMPUS" as const,
    },
    {
      name: "Grameenphone Ltd.",
      domain: "grameenphone.com",
      type: "CORPORATE" as const,
    },
    {
      name: "BRAC Bank PLC",
      domain: "bracbank.com",
      type: "CORPORATE" as const,
    },
    {
      name: "bKash Limited",
      domain: "bkash.com",
      type: "CORPORATE" as const,
    },
  ];

  const byDomain = new Map<string, { id: string }>();
  for (const inst of institutionSeeds) {
    const row = await prisma.institution.upsert({
      where: { domain: inst.domain },
      update: {},
      create: inst,
    });
    byDomain.set(inst.domain, row);
  }

  const buet = byDomain.get("buet.ac.bd")!;
  const bracBank = byDomain.get("bracbank.com")!;

  // 2. Seed baseline users (Host, Passenger, Moderator)
  const moderator = await prisma.user.upsert({
    where: { email: "moderator@buet.ac.bd" },
    update: {},
    create: {
      name: "Community Moderator",
      email: "moderator@buet.ac.bd",
      emailVerified: true,
      status: "VERIFIED",
      language: "en",
    },
  });
  await ensureCredentialAccount(moderator.id, moderator.email, demoPasswordHash);

  await prisma.membership.upsert({
    where: {
      userId_institutionId_role: {
        userId: moderator.id,
        institutionId: buet.id,
        role: "MODERATOR",
      },
    },
    update: {},
    create: {
      userId: moderator.id,
      institutionId: buet.id,
      role: "MODERATOR",
      idNumber: "MOD-001",
    },
  });

  const host = await prisma.user.upsert({
    where: { email: "tanvir@bracbank.com" },
    update: {},
    create: {
      name: "Tanvir Ahmed",
      email: "tanvir@bracbank.com",
      emailVerified: true,
      gender: "MALE",
      status: "VERIFIED",
      language: "en",
    },
  });
  await ensureCredentialAccount(host.id, host.email, demoPasswordHash);

  await prisma.membership.upsert({
    where: {
      userId_institutionId_role: {
        userId: host.id,
        institutionId: bracBank.id,
        role: "HOST",
      },
    },
    update: {},
    create: {
      userId: host.id,
      institutionId: bracBank.id,
      role: "HOST",
      idNumber: "BBL-4201",
    },
  });

  const passenger = await prisma.user.upsert({
    where: { email: "passenger@bracbank.com" },
    update: {},
    create: {
      name: "Rashedul Islam",
      email: "passenger@bracbank.com",
      emailVerified: true,
      gender: "MALE",
      status: "VERIFIED",
      language: "en",
    },
  });
  await ensureCredentialAccount(passenger.id, passenger.email, demoPasswordHash);

  await prisma.membership.upsert({
    where: {
      userId_institutionId_role: {
        userId: passenger.id,
        institutionId: bracBank.id,
        role: "PASSENGER",
      },
    },
    update: {},
    create: {
      userId: passenger.id,
      institutionId: bracBank.id,
      role: "PASSENGER",
      idNumber: "BBL-4890",
    },
  });

  // Ensure A-13 demo counts on primary institution (BRAC Bank):
  // 1 Moderator, 3 Hosts, 6 Passengers
  await prisma.membership.upsert({
    where: {
      userId_institutionId_role: {
        userId: moderator.id,
        institutionId: bracBank.id,
        role: "MODERATOR",
      },
    },
    update: {},
    create: {
      userId: moderator.id,
      institutionId: bracBank.id,
      role: "MODERATOR",
      idNumber: "BBL-MOD-01",
    },
  });

  const extraHosts = [
    { email: "host2@bracbank.com", name: "Nadia Rahman", gender: "FEMALE" as const, idNo: "BBL-4202" },
    { email: "host3@bracbank.com", name: "Fahim Hasan", gender: "MALE" as const, idNo: "BBL-4203" },
  ];
  for (const h of extraHosts) {
    const u = await prisma.user.upsert({
      where: { email: h.email },
      update: {},
      create: {
        name: h.name,
        email: h.email,
        emailVerified: true,
        gender: h.gender,
        status: "VERIFIED",
        language: "bn",
      },
    });
    await prisma.membership.upsert({
      where: {
        userId_institutionId_role: {
          userId: u.id,
          institutionId: bracBank.id,
          role: "HOST",
        },
      },
      update: {},
      create: {
        userId: u.id,
        institutionId: bracBank.id,
        role: "HOST",
        idNumber: h.idNo,
      },
    });
  }

  const extraPassengers = [
    { email: "rider2@bracbank.com", name: "Sadia Islam", gender: "FEMALE" as const, idNo: "BBL-4891" },
    { email: "rider3@bracbank.com", name: "Mahir Chowdhury", gender: "MALE" as const, idNo: "BBL-4892" },
    { email: "rider4@bracbank.com", name: "Tasnim Akter", gender: "FEMALE" as const, idNo: "BBL-4893" },
    { email: "rider5@bracbank.com", name: "Arif Hossain", gender: "MALE" as const, idNo: "BBL-4894" },
    { email: "rider6@bracbank.com", name: "Farhan Karim", gender: "MALE" as const, idNo: "BBL-4895" },
  ];
  for (const p of extraPassengers) {
    const u = await prisma.user.upsert({
      where: { email: p.email },
      update: {},
      create: {
        name: p.name,
        email: p.email,
        emailVerified: true,
        gender: p.gender,
        status: "VERIFIED",
        language: "bn",
      },
    });
    await prisma.membership.upsert({
      where: {
        userId_institutionId_role: {
          userId: u.id,
          institutionId: bracBank.id,
          role: "PASSENGER",
        },
      },
      update: {},
      create: {
        userId: u.id,
        institutionId: bracBank.id,
        role: "PASSENGER",
        idNumber: p.idNo,
      },
    });
  }

  // 3. Seed pilot corridor C-01 (Uttara S7 -> Motijheel)
  const stopData = [
    { code: "uttara-s7", nameEn: "Uttara S7", nameBn: "উত্তরা সেক্টর ৭", distanceMeters: 0 },
    { code: "airport", nameEn: "Airport", nameBn: "এয়ারপোর্ট", distanceMeters: 4100 },
    { code: "banani", nameEn: "Banani", nameBn: "বনানী", distanceMeters: 12200 },
    { code: "gulshan-1", nameEn: "Gulshan 1", nameBn: "গুলশান ১", distanceMeters: 14800 },
    { code: "motijheel", nameEn: "Motijheel", nameBn: "মতিঝিল", distanceMeters: 22400 },
  ];

  const route = await prisma.route.upsert({
    where: { code: "C-01" },
    update: {},
    create: {
      code: "C-01",
      nameEn: "Uttara — Banani — Gulshan — Motijheel",
      nameBn: "উত্তরা — বনানী — গুলশান — মতিঝিল",
      totalMeters: 22400,
    },
  });

  for (let i = 0; i < stopData.length; i++) {
    const item = stopData[i];
    const stop = await prisma.stop.upsert({
      where: { code: item.code },
      update: {},
      create: {
        code: item.code,
        nameEn: item.nameEn,
        nameBn: item.nameBn,
        isApproved: true,
      },
    });
    await prisma.routeStop.upsert({
      where: { routeId_seq: { routeId: route.id, seq: i } },
      update: {},
      create: {
        routeId: route.id,
        stopId: stop.id,
        seq: i,
        distanceMeters: item.distanceMeters,
      },
    });
  }

  // 4. Seed A-01 Pilot Corridor: Kuril -> Malibag (TO) and Malibag -> Kuril (FROM)
  // Coordinates are initial reference points marked [needsCheck] for map verification.
  const pilotStops = [
    { code: "kuril", nameEn: "Kuril", nameBn: "কুড়িল", lat: 23.8203, lng: 90.4214, distFromKuril: 0 },
    { code: "bashundhara", nameEn: "Bashundhara", nameBn: "বসুন্ধরা", lat: 23.8135, lng: 90.4248, distFromKuril: 1100 },
    { code: "nadda", nameEn: "Nadda", nameBn: "নদ্দা", lat: 23.8065, lng: 90.4239, distFromKuril: 2000 },
    { code: "notun-bazar", nameEn: "Notun Bazar", nameBn: "নতুন বাজার", lat: 23.7979, lng: 90.4235, distFromKuril: 3000 },
    { code: "shahjadpur", nameEn: "Shahjadpur", nameBn: "শাহজাদপুর", lat: 23.7905, lng: 90.4242, distFromKuril: 3900 },
    { code: "uttar-badda", nameEn: "Uttar Badda", nameBn: "উত্তর বাড্ডা", lat: 23.7829, lng: 90.4252, distFromKuril: 4800 },
    { code: "badda-link-road", nameEn: "Badda Link Road", nameBn: "বাড্ডা লিংক রোড", lat: 23.7774, lng: 90.4256, distFromKuril: 5500 },
    { code: "merul-badda", nameEn: "Merul Badda", nameBn: "মেরুল বাড্ডা", lat: 23.7706, lng: 90.4249, distFromKuril: 6400 },
    { code: "rampura-bridge", nameEn: "Rampura Bridge", nameBn: "রামপুরা ব্রিজ", lat: 23.7634, lng: 90.4238, distFromKuril: 7300 },
    { code: "malibag", nameEn: "Malibag", nameBn: "মালিবাগ", lat: 23.7495, lng: 90.4126, distFromKuril: 9300 },
  ];

  const pilotStopIds: Record<string, string> = {};
  for (const s of pilotStops) {
    const stop = await prisma.stop.upsert({
      where: { code: s.code },
      update: {
        nameEn: s.nameEn,
        nameBn: s.nameBn,
      },
      create: {
        code: s.code,
        nameEn: s.nameEn,
        nameBn: s.nameBn,
        lat: s.lat,
        lng: s.lng,
        landmarkEn: "[needsCheck] Verify pin on map",
        landmarkBn: "[যাচাই প্রয়োজন] ম্যাপে অবস্থান নিশ্চিত করুন",
        isApproved: true,
      },
    });
    pilotStopIds[s.code] = stop.id;
  }

  const totalPilotMeters = 9300;
  const routeTo = await prisma.route.upsert({
    where: { code: "TO-KURIL-MALIBAG" },
    update: {},
    create: {
      code: "TO-KURIL-MALIBAG",
      nameEn: "Kuril → Malibag (Pragati Sarani)",
      nameBn: "কুড়িল → মালিবাগ (প্রগতি সরণি)",
      totalMeters: totalPilotMeters,
    },
  });

  for (let i = 0; i < pilotStops.length; i++) {
    const s = pilotStops[i];
    await prisma.routeStop.upsert({
      where: { routeId_seq: { routeId: routeTo.id, seq: i } },
      update: { distanceMeters: s.distFromKuril },
      create: {
        routeId: routeTo.id,
        stopId: pilotStopIds[s.code],
        seq: i,
        distanceMeters: s.distFromKuril,
      },
    });
  }

  const routeFrom = await prisma.route.upsert({
    where: { code: "FROM-MALIBAG-KURIL" },
    update: {},
    create: {
      code: "FROM-MALIBAG-KURIL",
      nameEn: "Malibag → Kuril (Return)",
      nameBn: "মালিবাগ → কুড়িল (ফেরার রুট)",
      totalMeters: totalPilotMeters,
    },
  });

  const reversedPilot = [...pilotStops].reverse();
  for (let i = 0; i < reversedPilot.length; i++) {
    const s = reversedPilot[i];
    await prisma.routeStop.upsert({
      where: { routeId_seq: { routeId: routeFrom.id, seq: i } },
      update: { distanceMeters: totalPilotMeters - s.distFromKuril },
      create: {
        routeId: routeFrom.id,
        stopId: pilotStopIds[s.code],
        seq: i,
        distanceMeters: totalPilotMeters - s.distFromKuril,
      },
    });
  }

  console.log("Seed completed: institutions, moderator, host, passenger, C-01, and A-01 pilot routes ready.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
