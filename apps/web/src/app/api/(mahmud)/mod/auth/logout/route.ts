import { cookies } from "next/headers";
import { prisma } from "@commutesync/db";
import { jsonOk } from "@/features/mahmud/lib";
import {
  MOD_SESSION_COOKIE_NAME,
  clearModSessionCookie,
  hashSessionToken,
} from "@/features/mahmud/lib/server/session";

export async function POST() {
  const store = await cookies();
  const rawToken = store.get(MOD_SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    await prisma.session
      .deleteMany({ where: { token: hashSessionToken(rawToken) } })
      .catch(() => {});
  }
  await clearModSessionCookie();
  return jsonOk({ loggedOut: true });
}
