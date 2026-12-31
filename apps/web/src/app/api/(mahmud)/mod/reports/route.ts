import { prisma } from "@commutesync/db";
import { validateSameRideReport, jsonError, jsonOk } from "@/features/mahmud/lib";
import { requireUser, extractErrorResponse } from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const ctx = await requireUser("MODERATOR");
    const reports = await prisma.report.findMany({
      where: {
        reporter: {
          memberships: { some: { institutionId: ctx.institutionId } },
        },
      },
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      include: {
        reporter: { select: { id: true, name: true, email: true } },
        targetUser: { select: { id: true, name: true, email: true } },
      },
    });
    return jsonOk({ reports });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function POST(req: Request) {
  try {
    const ctx = await requireUser();
    const body = (await req.json()) as {
      rideId?: string;
      targetUserId?: string;
      category?: string;
      details?: string;
    };

    if (!body.rideId || !body.targetUserId || !body.category) {
      return jsonError(422, "MISSING_FIELDS", "রাইড, অভিযুক্ত সদস্য ও রিপোর্টের ধরন দাও।");
    }

    const ride = await prisma.ride.findUnique({
      where: { id: body.rideId },
      include: { bookings: { select: { passengerId: true } } },
    });
    if (!ride) return jsonError(404, "NOT_FOUND", "রাইডটি পাওয়া যায়নি।");

    const participantIds = [
      ride.hostId,
      ...ride.bookings.map((b) => b.passengerId),
    ];

    validateSameRideReport({
      reporterId: ctx.userId,
      targetUserId: body.targetUserId,
      participantIds,
      category: body.category,
    });

    const report = await prisma.report.create({
      data: {
        reporterId: ctx.userId,
        targetUserId: body.targetUserId,
        rideId: ride.id,
        reason: body.category,
        details: body.details?.trim() || null,
        status: "OPEN",
      },
    });

    return jsonOk({ report }, 201);
  } catch (err) {
    return extractErrorResponse(err);
  }
}
