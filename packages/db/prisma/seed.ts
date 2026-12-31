import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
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

  console.log("Seed completed: institutions, moderator, host, passenger, and C-01 route ready.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
