import type { PrismaClient } from "@prisma/client";
import {
  DEFAULT_HOLIDAYS_DHAKA,
  build7DayDepartureSlots,
} from "@commutesync/core";

export async function generateRidesForTemplate(
  prisma: PrismaClient,
  templateId: string,
  nowUtc: Date = new Date()
): Promise<{ created: number; skipped: number }> {
  const template = await prisma.rideTemplate.findUnique({
    where: { id: templateId },
    include: {
      route: {
        include: { stops: { orderBy: { seq: "asc" } } },
      },
    },
  });

  if (!template || !template.isActive || template.route.stops.length < 2) {
    return { created: 0, skipped: 0 };
  }

  const slots = build7DayDepartureSlots({
    nowUtc,
    departureTime: template.departureTime,
    activeDays: template.activeDays,
    holidays: DEFAULT_HOLIDAYS_DHAKA,
  });

  let created = 0;
  let skipped = 0;

  for (const slot of slots) {
    const existing = await prisma.ride.findFirst({
      where: {
        templateId: template.id,
        departureAt: slot.departureAtUtc,
      },
      select: { id: true },
    });

    if (existing) {
      skipped++;
      continue;
    }

    const segmentCount = template.route.stops.length - 1;
    await prisma.$transaction(async (tx) => {
      const ride = await tx.ride.create({
        data: {
          templateId: template.id,
          hostId: template.hostId,
          vehicleId: template.vehicleId,
          routeId: template.routeId,
          departureAt: slot.departureAtUtc,
          totalSeats: template.totalSeats,
          costPoisha: template.costPoisha,
          isWomenOnly: template.isWomenOnly,
          status: "SCHEDULED",
        },
      });

      const segmentData = Array.from({ length: segmentCount }, (_, i) => ({
        rideId: ride.id,
        fromSeq: i,
        toSeq: i + 1,
        seatsLeft: template.totalSeats,
      }));

      await tx.rideSegment.createMany({ data: segmentData });
    });

    created++;
  }

  return { created, skipped };
}

export async function generateAllActiveRides(
  prisma: PrismaClient,
  nowUtc: Date = new Date()
): Promise<{ templates: number; created: number; skipped: number }> {
  const activeTemplates = await prisma.rideTemplate.findMany({
    where: { isActive: true },
    select: { id: true },
  });

  let created = 0;
  let skipped = 0;

  for (const tpl of activeTemplates) {
    const res = await generateRidesForTemplate(prisma, tpl.id, nowUtc);
    created += res.created;
    skipped += res.skipped;
  }

  return { templates: activeTemplates.length, created, skipped };
}
