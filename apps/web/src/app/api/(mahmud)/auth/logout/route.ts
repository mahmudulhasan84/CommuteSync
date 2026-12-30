import { cookies } from "next/headers";
import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import {
  SESSION_COOKIE_NAME,
  hashSessionToken,
  clearSessionCookie,
  extractErrorResponse,
} from "@/features/mahmud/lib/server/session";

export async function POST() {
  try {
    const store = await cookies();
    const rawToken = store.get(SESSION_COOKIE_NAME)?.value;
    if (rawToken) {
      await prisma.session.deleteMany({
        where: { token: hashSessionToken(rawToken) },
      });
    }
    await clearSessionCookie();
    return jsonOk({ loggedOut: true });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
