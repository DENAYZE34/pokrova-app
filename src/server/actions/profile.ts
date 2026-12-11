"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";
import { requireAdminUserId } from "@/lib/require-admin";
import type { ActionResult } from "@/server/actions/auth";
import { updateProfileSchema } from "@/lib/validation";

/**
 * Verification is a real manual-review queue, not a self-click approval:
 * submitting sets PENDING and stores the selfie for an admin to compare
 * against the profile photo. Only requireAdminUserId() can move a profile to
 * VERIFIED/REJECTED. A paid ID-verification vendor (Stripe Identity, Sumsub…)
 * is the right upgrade before public launch; this is the honest MVP baseline
 * in the meantime — never auto-approve.
 */
export async function submitVerificationAction(
  selfieUrl: string,
  faceMatchDistance?: number,
): Promise<ActionResult> {
  const userId = await getSessionUserId();
  if (!userId) {
    return { success: false, error: "Потрібно увійти в акаунт" };
  }
  if (!selfieUrl) {
    return { success: false, error: "Спочатку зробіть фото" };
  }

  // Always PENDING, never auto-VERIFIED here: faceMatchDistance is computed
  // client-side from files the user themselves chose, so a client could
  // report any number it likes. It's only a triage hint for the admin queue
  // (sort/show likely-easy matches) — the approve/reject decision stays
  // human. See submitVerificationAction's doc comment above for why.
  const clampedDistance =
    typeof faceMatchDistance === "number" && Number.isFinite(faceMatchDistance)
      ? Math.max(0, Math.min(2, faceMatchDistance))
      : null;

  await prisma.profile.update({
    where: { userId },
    data: { selfieUrl, faceMatchDistance: clampedDistance, verificationStatus: "PENDING" },
  });

  return { success: true };
}

export async function approveVerificationAction(profileId: string): Promise<ActionResult> {
  const adminCheck = await requireAdminUserId();
  if (!adminCheck.ok) {
    return { success: false, error: adminCheck.error };
  }

  await prisma.profile.update({
    where: { id: profileId },
    data: { verificationStatus: "VERIFIED" },
  });
  revalidatePath("/admin/verification");
  return { success: true };
}

export async function rejectVerificationAction(profileId: string): Promise<ActionResult> {
  const adminCheck = await requireAdminUserId();
  if (!adminCheck.ok) {
    return { success: false, error: adminCheck.error };
  }

  await prisma.profile.update({
    where: { id: profileId },
    data: { verificationStatus: "REJECTED" },
  });
  revalidatePath("/admin/verification");
  return { success: true };
}

export async function updateProfileAction(formValues: unknown): Promise<ActionResult> {
  const userId = await getSessionUserId();
  if (!userId) {
    return { success: false, error: "Потрібно увійти в акаунт" };
  }

  const parsed = updateProfileSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Некоректні дані" };
  }

  await prisma.profile.update({
    where: { userId },
    data: {
      promptAnswer: parsed.data.promptAnswer,
      community: parsed.data.community || null,
    },
  });

  return { success: true };
}
