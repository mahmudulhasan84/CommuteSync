import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@commutesync/db";
import { quoteMaxShare, splitTrip } from "@commutesync/core";
import { apiError } from "@/features/alamin/server/api-helpers";

const quoteSchema = z.object({
  rideId: z.string().min(1).optional(),
  routeId: z.string().min(1).optional(),
  tripCostPoisha: z.number().int().min(100).optional(),
  fromSeq: z.number().int().min(0),
  toSeq: z.number().int().min(1),
});

export async function POST(req: Request) {
  const raw = await req.json().catch(() => null);
  const parsed = quoteSchema.safeParse(raw);
  if (!parsed.success || parsed.data.fromSeq >= parsed.data.toSeq) {
    return apiError("INVALID_QUOTE_INPUT", "সঠিক স্টপ ক্রম ও ভাড়ার তথ্য দিন।", 400);
  }

  const { rideId, routeId, tripCostPoisha, fromSeq, toSeq } = parsed.data;

  let costPoisha = tripCostPoisha ?? 30000;
  let targetRouteId = routeId;

  if (rideId) {
    const ride = await prisma.ride.findUnique({ where: { id: rideId } });
    if (!ride) return apiError("RIDE_NOT_FOUND", "রাইড পাওয়া যায়নি।", 404);
    costPoisha = ride.costPoisha;
    targetRouteId = ride.routeId;
  }

  const route = targetRouteId
    ? await prisma.route.findUnique({
        where: { id: targetRouteId },
        include: { stops: { orderBy: { seq: "asc" } } },
      })
    : await prisma.route.findFirst({
        where: { code: "TO-KURIL-MALIBAG" },
        include: { stops: { orderBy: { seq: "asc" } } },
      });

  if (!route || route.stops.length < 2) {
    return apiError("ROUTE_NOT_FOUND", "রুট পাওয়া যায়নি।", 404);
  }

  const segments = [];
  for (let i = 0; i < route.stops.length - 1; i++) {
    const meters = Math.max(
      100,
      route.stops[i + 1].distanceMeters - route.stops[i].distanceMeters
    );
    segments.push({ seq: i, meters });
  }

  const maxSharePoisha = quoteMaxShare(costPoisha, segments, fromSeq, toSeq);
  const soloSplit = splitTrip(costPoisha, segments, [
    { userId: "you", fromSeq, toSeq },
  ]);

  return NextResponse.json({
    tripCostPoisha: costPoisha,
    maxSharePoisha,
    hostSharePoisha: soloSplit.hostShare,
    segmentCount: segments.length,
  });
}
