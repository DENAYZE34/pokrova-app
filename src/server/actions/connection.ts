"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { checkRateLimit } from "@/lib/rate-limit";
import { recordOutcomeSchema, setPausedSchema, shareContactSchema } from "@/lib/validation";
import { getProfileByUserId, getSafePeriodState } from "@/server/queries";
import type { ActionResult } from "@/server/actions/auth";

const SHARE_CONTACT_LIMIT = { max: 10, windowSeconds: 60 * 60 };
const NOT_SIGNED_IN: ActionResult = { success: false, error: "Потрібно увійти в акаунт" };

export async function shareContactAction(formValues: unknown): Promise<ActionResult> {
  const userId = await getSessionUserId();
  if (!userId) return NOT_SIGNED_IN;

  const limit = checkRateLimit(`share-contact:${userId}`, SHARE_CONTACT_LIMIT.max, SHARE_CONTACT_LIMIT.windowSeconds);
  if (!limit.allowed) {
    return { success: false, error: "Забагато спроб. Спробуйте трохи пізніше." };
  }

  const parsed = shareContactSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Некоректні дані" };
  }

  const { partnerId, contact } = parsed.data;
  if (partnerId === userId || !(await getProfileByUserId(partnerId))) {
    return { success: false, error: "Співрозмовника не знайдено" };
  }

  // Re-checked on the server: the button being hidden in the UI is not a guard.
  const safePeriod = await getSafePeriodState(userId, partnerId);
  if (!safePeriod.unlocked) {
    return { success: false, error: "Обмін контактами відкриється пізніше" };
  }

  await prisma.contactShare.upsert({
    where: { fromUserId_toUserId: { fromUserId: userId, toUserId: partnerId } },
    create: { fromUserId: userId, toUserId: partnerId, contact },
    update: { contact },
  });

  revalidatePath(`/messages/${partnerId}`);
  return { success: true };
}

export async function setPausedAction(formValues: unknown): Promise<ActionResult> {
  const userId = await getSessionUserId();
  if (!userId) return NOT_SIGNED_IN;

  const parsed = setPausedSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: "Некоректні дані" };
  }

  const { paused } = parsed.data;
  const updated = await prisma.profile.updateMany({
    where: { userId },
    data: paused ? { status: "PAUSED", pausedAt: new Date() } : { status: "ACTIVE", pausedAt: null },
  });
  if (updated.count === 0) {
    return { success: false, error: "Спочатку заповніть профіль" };
  }

  revalidatePath("/profile");
  revalidatePath("/discover");
  return { success: true };
}

export async function recordOutcomeAction(formValues: unknown): Promise<ActionResult> {
  const userId = await getSessionUserId();
  if (!userId) return NOT_SIGNED_IN;

  const parsed = recordOutcomeSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: "Некоректні дані" };
  }

  const { outcome } = parsed.data;
  await prisma.$transaction([
    prisma.connectionOutcome.create({ data: { userId, outcome } }),
    ...(outcome === "NOT_WORKED"
      ? [prisma.profile.updateMany({ where: { userId }, data: { status: "ACTIVE", pausedAt: null } })]
      : []),
  ]);

  revalidatePath("/profile");
  revalidatePath("/discover");
  return { success: true };
}
