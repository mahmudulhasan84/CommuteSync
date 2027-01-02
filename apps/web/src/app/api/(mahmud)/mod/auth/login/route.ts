import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import {
  verifyPassword,
  createDbSession,
  setModSessionCookie,
  extractErrorResponse,
} from "@/features/mahmud/lib/server/session";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return jsonError(422, "MISSING_CREDENTIALS", "ইমেইল ও পাসওয়ার্ড দাও।");
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { accounts: true, memberships: true },
    });
    const credAccount = user?.accounts.find((a) => a.providerId === "credential");

    if (!user || !credAccount?.password || !verifyPassword(password, credAccount.password)) {
      return jsonError(401, "INVALID_CREDENTIALS", "ইমেইল বা পাসওয়ার্ড সঠিক নয়।");
    }

    if (user.status === "SUSPENDED") {
      return jsonError(403, "ACCOUNT_SUSPENDED", "তোমার অ্যাকাউন্টটি স্থগিত করা হয়েছে।");
    }

    if (!user.emailVerified || user.status !== "VERIFIED") {
      return jsonError(403, "UNVERIFIED", "এই অ্যাকাউন্টটি ভেরিফায়েড নয়।");
    }

    const isModerator = user.memberships.some((m) => m.role === "MODERATOR");
    if (!isModerator) {
      return jsonError(
        403,
        "NOT_MODERATOR",
        "এই অ্যাকাউন্টটি মডারেটর নয়। শুধু অনুমোদিত মডারেটরই এখানে লগইন করতে পারবেন।"
      );
    }

    const session = await createDbSession(user.id);
    await setModSessionCookie(session.rawToken, session.expiresAt);

    return jsonOk({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        status: user.status,
        roles: user.memberships.map((m) => m.role),
      },
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
