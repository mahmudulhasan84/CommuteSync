import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

const createVehicleSchema = z.object({
  type: z.enum(["CAR", "MICROBUS", "CNG"]),
  model: z.string().trim().min(2).max(60),
  color: z.string().trim().min(2).max(30),
  plateNumber: z.string().trim().min(4).max(30),
  passengerSeats: z.number().int().min(1).max(15),
  licenseNumber: z.string().trim().min(4).max(40).optional(),
  fitnessDocUrl: z
    .string()
    .regex(/^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/=]+$/)
    .max(750_000)
    .optional(),
});

export async function GET(req: Request) {
  const auth = await requireUser(req, ["HOST", "MODERATOR"]);
  if ("response" in auth) return auth.response;

  const vehicles = await prisma.vehicle.findMany({
    where: { ownerId: auth.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ vehicles });
}

export async function POST(req: Request) {
  const auth = await requireUser(req, ["HOST"]);
  if ("response" in auth) return auth.response;

  const raw = await req.json().catch(() => null);
  const parsed = createVehicleSchema.safeParse(raw);
  if (!parsed.success) {
    return apiError("INVALID_INPUT", "গাড়ির তথ্য সঠিকভাবে দিন (আসন সংখ্যা ও নম্বর প্লেট যাচাই করুন)।", 400);
  }

  const { type, model, color, plateNumber, passengerSeats, licenseNumber, fitnessDocUrl } =
    parsed.data;
  const formattedModel = model.toUpperCase().includes(`[${type}]`)
    ? model
    : `[${type}] ${model}`;

  const duplicate = await prisma.vehicle.findUnique({
    where: { plateNumber },
    select: { id: true },
  });
  if (duplicate) {
    return apiError("DUPLICATE_PLATE", "এই নম্বর প্লেটের গাড়ি আগেই নিবন্ধিত আছে।", 409);
  }

  const vehicle = await prisma.vehicle.create({
    data: {
      ownerId: auth.user.id,
      model: formattedModel,
      color,
      plateNumber,
      seatCount: passengerSeats,
      licenseNumber: licenseNumber ?? null,
      fitnessDocUrl: fitnessDocUrl ?? null,
      docsVerified: false,
    },
  });

  return NextResponse.json({ vehicle }, { status: 201 });
}
