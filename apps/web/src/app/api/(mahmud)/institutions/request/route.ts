import { z } from "zod";
import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import { extractErrorResponse } from "@/features/mahmud/lib/server/session";

const requestSchema = z.object({
  name: z.string().trim().min(2).max(120),
  domain: z.string().trim().min(3).max(80),
  type: z.enum(["CAMPUS", "CORPORATE"]).default("CAMPUS"),
  requestedBy: z.string().trim().email(),
});

/**
 * Allows students or employees whose institution isn't listed yet to request onboarding.
 */
export async function POST(req: Request) {
  try {
    const raw = await req.json().catch(() => null);
    const parsed = requestSchema.safeParse(raw);
    if (!parsed.success) {
      return jsonError(400, "INVALID_REQUEST", "প্রতিষ্ঠানের নাম, ডোমেইন ও সঠিক ইমেইল দাও।");
    }

    const request = await prisma.institutionRequest.create({
      data: {
        name: parsed.data.name,
        domain: parsed.data.domain.toLowerCase().replace(/^@/, ""),
        type: parsed.data.type,
        requestedBy: parsed.data.requestedBy.toLowerCase(),
        status: "PENDING",
      },
      select: { id: true, name: true, domain: true, status: true },
    });

    return jsonOk({ request }, 201);
  } catch (err) {
    return extractErrorResponse(err);
  }
}
