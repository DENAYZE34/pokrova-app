"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession } from "@/lib/session";
import { signInSchema, signUpSchema } from "@/lib/validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const PASSWORD_HASH_ROUNDS = 12;
const SIGN_UP_LIMIT = { max: 5, windowSeconds: 60 * 60 };
const SIGN_IN_LIMIT = { max: 10, windowSeconds: 15 * 60 };

export interface ActionResult {
  success: boolean;
  error?: string;
  // Non-error information for the user, e.g. "contacts were hidden".
  notice?: string;
}

export async function signUpAction(formValues: unknown): Promise<ActionResult> {
  const ip = await getClientIp();
  const limit = checkRateLimit(`sign-up:${ip}`, SIGN_UP_LIMIT.max, SIGN_UP_LIMIT.windowSeconds);
  if (!limit.allowed) {
    return { success: false, error: "Забагато спроб. Спробуйте пізніше." };
  }

  const parsed = signUpSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Некоректні дані" };
  }
  const data = parsed.data;

  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    // Deliberately generic: confirming "this email already has an account" on
    // a dating site is a privacy leak (it outs who is a member), not just the
    // usual UX tradeoff — see common/security.md "no sensitive data in error
    // messages". The sign-in form is where a real owner discovers this.
    return { success: false, error: "Не вдалося створити акаунт із цими даними" };
  }

  const passwordHash = await bcrypt.hash(data.password, PASSWORD_HASH_ROUNDS);

  const user = await prisma.user.create({
    data: {
      email: data.email,
      passwordHash,
      profile: {
        create: {
          name: data.name,
          age: data.age,
          city: data.city,
          denomination: data.denomination,
          churchFrequency: data.churchFrequency,
          community: data.community || null,
          promptQuestion: data.promptQuestion,
          promptAnswer: data.promptAnswer,
          photoUrl: data.photoUrl || null,
        },
      },
    },
  });

  await createSession(user.id);
  return { success: true };
}

export async function signInAction(formValues: unknown): Promise<ActionResult> {
  const ip = await getClientIp();
  const limit = checkRateLimit(`sign-in:${ip}`, SIGN_IN_LIMIT.max, SIGN_IN_LIMIT.windowSeconds);
  if (!limit.allowed) {
    return { success: false, error: "Забагато спроб. Спробуйте пізніше." };
  }

  const parsed = signInSchema.safeParse(formValues);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Некоректні дані" };
  }
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return { success: false, error: "Невірна пошта або пароль" };
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    return { success: false, error: "Невірна пошта або пароль" };
  }

  await createSession(user.id);
  return { success: true };
}

export async function signOutAction(): Promise<void> {
  await destroySession();
}
