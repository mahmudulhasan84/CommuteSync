import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import {
  computeMaxTripCostPoisha,
  formatPoishaBDT,
  hasTemplateTimeConflict,
  inferVehicleCategory,
  validateSeatsForVehicle,
} from "@commutesync/core";
import {
  apiError,
  enqueueWorkerJob,
  requireUser,
} from "@/features/alamin/server/api-helpers";

const templateSchema = z.object({
  id: z.string().optional(),
  vehicleId: z.string().min(1),
  routeId: z.string().min(1),
  days: z.array(z.number().int().min(0).max(6)).min(1),
  departTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  seats: z.number().int().min(1),
  tripCostPoisha: z.number().int().min(100),
  womenOnly: z.boolean().default(false),
  active: z.boolean().default(true),
});

export async function GET(req: Request) {
  const auth = await requireUser(req, ["HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const [templates, rides, routes, vehicles] = await Promise.all([
    prisma.rideTemplate.findMany({
      where: { hostId: auth.user.id },
      include: { route: true, vehicle: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.ride.findMany({
      where: {
        hostId: auth.user.id,
        departureAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) },
      },
      include: {
        route: true,
        vehicle: true,
        segments: { orderBy: { fromSeq: "asc" } },
        bookings: {
          where: { status: "ACCEPTED" },
          include: { passenger: { select: { id: true, name: true } } },
        },
      },
      orderBy: { departureAt: "asc" },
      take: 30,
    }),
    prisma.route.findMany({ orderBy: { code: "asc" } }),
    prisma.vehicle.findMany({
      where: { ownerId: auth.user.id },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return NextResponse.json({ templates, rides, routes, vehicles });
}

async function validateAndSaveTemplate(
  req: Request,
  isEdit: boolean
): Promise<NextResponse> {
  const auth = await requireUser(req, ["HOST"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = templateSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError(
      "INVALID_TEMPLATE_INPUT",
      "রাইডের সব তথ্য সঠিকভাবে দিন এবং কমপক্ষে একটি দিন নির্বাচন করুন।",
      400
    );
  }

  const data = parsed.data;
  if (isEdit && !data.id) {
    return apiError("MISSING_TEMPLATE_ID", "সম্পাদনার জন্য টেমপ্লেট আইডি প্রয়োজন।", 400);
  }

  const [vehicle, route, hostTemplates] = await Promise.all([
    prisma.vehicle.findUnique({ where: { id: data.vehicleId } }),
    prisma.route.findUnique({ where: { id: data.routeId } }),
    prisma.rideTemplate.findMany({
      where: { hostId: auth.user.id },
      select: { id: true, departureTime: true, activeDays: true, isActive: true },
    }),
  ]);

  if (!vehicle || vehicle.ownerId !== auth.user.id) {
    return apiError("VEHICLE_NOT_FOUND", "আপনার নিবন্ধিত গাড়ি পাওয়া যায়নি।", 404);
  }

  if (!vehicle.docsVerified) {
    return apiError(
      "VEHICLE_DOCS_UNVERIFIED",
      "মডারেটর কর্তৃক ড্রাইভিং লাইসেন্স ও গাড়ির কাগজ অনুমোদনের আগে রাইড চালু করা যাবে না।",
      403
    );
  }

  if (!route) {
    return apiError("ROUTE_NOT_FOUND", "নির্বাচিত রুট পাওয়া যায়নি।", 404);
  }

  if (!validateSeatsForVehicle(data.seats, vehicle.seatCount)) {
    return apiError(
      "INVALID_SEATS",
      `যাত্রী আসন ১ থেকে ${vehicle.seatCount}-এর মধ্যে হতে হবে (চালক গোনা হবে না)।`,
      400
    );
  }

  const category = inferVehicleCategory(vehicle.model);
  const maxCostPoisha = computeMaxTripCostPoisha(route.totalMeters, category);
  if (data.tripCostPoisha > maxCostPoisha) {
    return apiError(
      "COST_LIMIT_EXCEEDED",
      `রাইডের খরচ সর্বোচ্চ সীমা ${formatPoishaBDT(maxCostPoisha, "bn")}-এর বেশি হতে পারবে না।`,
      400
    );
  }

  if (
    data.active &&
    hasTemplateTimeConflict(data.departTime, data.days, hostTemplates, data.id)
  ) {
    return apiError(
      "TEMPLATE_TIME_CONFLICT",
      "একই দিনে ৬০ মিনিটের মধ্যে আপনার আরেকটি সক্রিয় রাইড টেমপ্লেট রয়েছে।",
      409
    );
  }

  let protectedRidesCount = 0;

  const saved = isEdit
    ? await prisma.$transaction(async (tx) => {
        const existing = await tx.rideTemplate.findUnique({
          where: { id: data.id! },
        });
        if (!existing || existing.hostId !== auth.user.id) {
          throw new Error("NOT_OWN_TEMPLATE");
        }

        // Delete future SCHEDULED rides without active bookings; keep booked ones untouched
        const futureRides = await tx.ride.findMany({
          where: {
            templateId: existing.id,
            status: "SCHEDULED",
            departureAt: { gt: new Date() },
          },
          include: {
            bookings: {
              where: { status: { in: ["PENDING", "ACCEPTED", "CHECKED_IN"] } },
              select: { id: true },
            },
          },
        });

        const unbookedIds = futureRides
          .filter((r) => r.bookings.length === 0)
          .map((r) => r.id);
        protectedRidesCount = futureRides.length - unbookedIds.length;

        if (unbookedIds.length > 0) {
          await tx.ride.deleteMany({ where: { id: { in: unbookedIds } } });
        }

        return tx.rideTemplate.update({
          where: { id: existing.id },
          data: {
            vehicleId: data.vehicleId,
            routeId: data.routeId,
            departureTime: data.departTime,
            activeDays: data.days,
            totalSeats: data.seats,
            costPoisha: data.tripCostPoisha,
            isWomenOnly: data.womenOnly,
            isActive: data.active,
          },
        });
      })
    : await prisma.rideTemplate.create({
        data: {
          hostId: auth.user.id,
          vehicleId: data.vehicleId,
          routeId: data.routeId,
          departureTime: data.departTime,
          activeDays: data.days,
          totalSeats: data.seats,
          costPoisha: data.tripCostPoisha,
          isWomenOnly: data.womenOnly,
          isActive: data.active,
        },
      });

  await enqueueWorkerJob("rides.generate7d", { templateId: saved.id });

  return NextResponse.json(
    {
      template: saved,
      protectedRidesCount,
      warningBn:
        protectedRidesCount > 0
          ? `${protectedRidesCount}টি ভবিষ্যৎ রাইডে সক্রিয় বুকিং থাকায় সেগুলো অপরিবর্তিত রাখা হয়েছে; চাইলে আলাদাভাবে বাতিল করতে পারেন।`
          : null,
    },
    { status: isEdit ? 200 : 201 }
  );
}

export async function POST(req: Request) {
  try {
    return await validateAndSaveTemplate(req, false);
  } catch (err) {
    console.error("[api/rides/templates POST] error:", err);
    return apiError("TEMPLATE_CREATE_FAILED", "রাইড টেমপ্লেট সংরক্ষণ করা যায়নি।", 500);
  }
}

export async function PATCH(req: Request) {
  try {
    return await validateAndSaveTemplate(req, true);
  } catch (err) {
    if (err instanceof Error && err.message === "NOT_OWN_TEMPLATE") {
      return apiError("FORBIDDEN", "এই টেমপ্লেট সম্পাদনার অনুমতি আপনার নেই।", 403);
    }
    console.error("[api/rides/templates PATCH] error:", err);
    return apiError("TEMPLATE_UPDATE_FAILED", "রাইড টেমপ্লেট আপডেট করা যায়নি।", 500);
  }
}
