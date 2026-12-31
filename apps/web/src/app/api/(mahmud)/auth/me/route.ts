import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import {
  getSessionUser,
  requireUser,
  extractErrorResponse,
} from "@/features/mahmud/lib/server/session";

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return jsonError(401, "UNAUTHORIZED", "দয়া করে আগে লগইন করো।");
    }
    return jsonOk({ user });
  } catch (err) {
    return extractErrorResponse(err);
  }
}

export async function PATCH(req: Request) {
  try {
    const ctx = await requireUser(undefined, { requireVerified: false });
    const body = (await req.json()) as {
      language?: "en" | "bn";
      gender?: "FEMALE" | "MALE" | "OTHER";
    };

    const data: { language?: string; gender?: "FEMALE" | "MALE" | "OTHER" } = {};

    if (body.language === "en" || body.language === "bn") {
      data.language = body.language;
    }

    // H-13: Gender enum validation + can only be set once by the user
    if (body.gender !== undefined) {
      if (body.gender !== "FEMALE" && body.gender !== "MALE" && body.gender !== "OTHER") {
        return jsonError(422, "INVALID_GENDER", "সঠিক জেন্ডার নির্বাচন করো (FEMALE, MALE বা OTHER)।");
      }
      const current = await prisma.user.findUnique({
        where: { id: ctx.userId },
        select: { gender: true },
      });
      if (current && current.gender !== "UNSPECIFIED" && current.gender !== body.gender) {
        return jsonError(403, "GENDER_LOCKED", "জেন্ডার পরিবর্তন করতে মডারেটরের অনুমোদন লাগবে।");
      }
      data.gender = body.gender;
    }

    const updated = await prisma.user.update({
      where: { id: ctx.userId },
      data,
      select: { id: true, language: true, gender: true },
    });

    return jsonOk({ user: updated });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
