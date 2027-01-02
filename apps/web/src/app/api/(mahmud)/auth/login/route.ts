import { prisma } from "@commutesync/db";
import { jsonError, jsonOk } from "@/features/mahmud/lib";
import {
  verifyPassword,
  createDbSession,
  setSessionCookie,
  extractErrorResponse,
} from "@/features/mahmud/lib/server/session";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return jsonError(422, "MISSING_CREDENTIALS", "Please enter both email and password.");
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { accounts: true, memberships: true },
    });
    const credAccount = user?.accounts.find((a) => a.providerId === "credential");

    if (!user || !credAccount?.password || !verifyPassword(password, credAccount.password)) {
      return jsonError(401, "INVALID_CREDENTIALS", "Invalid email or password.");
    }

    if (user.status === "SUSPENDED") {
      return jsonError(403, "ACCOUNT_SUSPENDED", "Your account has been suspended.");
    }

    // H-01 security rule: NEVER allow sign-in before email OTP is verified
    if (!user.emailVerified) {
      return jsonError(
        403,
        "EMAIL_NOT_VERIFIED",
        "Please verify your email using the 6-digit OTP sent to your inbox first."
      );
    }

    const session = await createDbSession(user.id);
    await setSessionCookie(session.rawToken, session.expiresAt);

    return jsonOk({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        status: user.status,
        language: user.language,
        roles: user.memberships.map((m) => m.role),
      },
    });
  } catch (err) {
    return extractErrorResponse(err);
  }
}
