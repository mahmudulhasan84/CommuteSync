import { NextResponse } from "next/server";
import { prisma } from "@commutesync/db";
import { apiError, requireUser } from "@/features/alamin/server/api-helpers";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") ?? "").trim();
    const includePending = searchParams.get("includePending") === "true";

    if (includePending) {
      const auth = await requireUser(req, ["MODERATOR"]);
      if ("response" in auth) return auth.response;
    }

    const stops = await prisma.stop.findMany({
      where: {
        ...(includePending ? {} : { isApproved: true }),
        ...(q
          ? {
              OR: [
                { nameEn: { contains: q, mode: "insensitive" } },
                { nameBn: { contains: q, mode: "insensitive" } },
                { code: { contains: q, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: "asc" },
    });

    const routes = await prisma.route.findMany({
      include: {
        stops: {
          orderBy: { seq: "asc" },
          include: { stop: true },
        },
      },
      orderBy: { code: "asc" },
    });

    const enrichedStops = stops.map((s) => {
      const needsCheck =
        s.lat === null ||
        s.lng === null ||
        Boolean(s.landmarkEn?.includes("[needsCheck]"));
      return {
        ...s,
        needsCheck,
      };
    });

    const needsCheck = enrichedStops.filter((s) => s.needsCheck);

    return NextResponse.json({
      stops: enrichedStops,
      needsCheck,
      routes,
    });
  } catch (err) {
    console.error("[api/stops] error:", err);
    return apiError("STOPS_FETCH_FAILED", "স্টপ তালিকা লোড করা যায়নি।", 500);
  }
}
