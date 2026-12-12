"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { sendMessageSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { redactContacts } from "@/lib/contact-filter";
import { getSafePeriodState } from "@/server/queries";
import type { ActionResult } from "@/server/actions/auth";

const SEND_MESSAGE_LIMIT = { max: 30, windowSeconds: 60 * 60 };

export async function sendMessageAction(formValues: unknown): Promise<ActionResult> {
  const userId = await getSessionUserId();
  if (!userId) {
    return { success: false, error: "Потрібно увійти в акаунт" };
  }

  const limit = checkRateLimit(`send-message:${userId}`, SEND_MESSAGE_LIMIT.max, SEND_MESSAGE_LIMIT.windowSeconds);
  if (!limit.allowed) {
    return { success: false, error: "Забагато повідомлень. Спробуйте трохи пізніше." };
  }

  const parsed = sendMessageSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Некоректні дані" };
  }

  const senderProfile = await prisma.profile.findUnique({ where: { userId } });
  if (senderProfile?.verificationStatus !== "VERIFIED") {
    return {
      success: false,
      error: "Спілкування доступне лише після верифікації профілю",
    };
  }

  const { recipientId, body } = parsed.data;
  if (recipientId === userId) {
    return { success: false, error: "Не можна написати самому собі" };
  }

  const safePeriod = await getSafePeriodState(userId, recipientId);
  const { text, redacted } = safePeriod.unlocked ? { text: body, redacted: false } : redactContacts(body);

  await prisma.message.create({
    data: { senderId: userId, recipientId, body: text },
  });

  revalidatePath(`/messages/${recipientId}`);
  revalidatePath("/messages");

  return {
    success: true,
    notice: redacted
      ? "Контакти приховано: ними можна буде обмінятися, коли ви трохи поспілкуєтесь тут. Це захист від шахраїв."
      : undefined,
  };
}
