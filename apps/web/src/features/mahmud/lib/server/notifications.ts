import { prisma } from "@commutesync/db";
import type { Prisma } from "@commutesync/db";
import { shouldSendEmailForNotification } from "../safety-rules";
import { sendEmailSafe } from "./email";

/**
 * H-07 real DB notification creator.
 * Email delivery failure NEVER aborts or rolls back the main action.
 */
export async function createNotificationDb(input: {
  userId: string;
  type: string;
  title: string;
  body: string;
  metaJson?: Prisma.InputJsonValue;
  recipientEmail?: string;
}): Promise<void> {
  try {
    await prisma.notification.create({
      data: {
        userId: input.userId,
        type: input.type,
        title: input.title,
        body: input.body,
        metaJson: input.metaJson ?? undefined,
      },
    });

    if (shouldSendEmailForNotification(input.type)) {
      let email = input.recipientEmail;
      if (!email) {
        const user = await prisma.user.findUnique({
          where: { id: input.userId },
          select: { email: true },
        });
        email = user?.email;
      }
      if (email) {
        const result = await sendEmailSafe({
          to: email,
          subject: input.title,
          text: input.body,
        });
        if (!result.sent) {
          console.warn("[notification:email_failed]", input.type);
        }
      }
    }
  } catch (err) {
    console.warn("[notification:create_failed]", err instanceof Error ? err.message : "unknown");
  }
}

/**
 * Spec-named export matching H-00 shared contract.
 */
export async function createNotification(
  userId: string,
  type: string,
  data: Record<string, unknown>
): Promise<void> {
  await createNotificationDb({
    userId,
    type,
    title: typeof data.title === "string" ? data.title : type,
    body: typeof data.body === "string" ? data.body : "",
    metaJson: data as Prisma.InputJsonValue,
  });
}
