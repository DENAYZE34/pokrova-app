import "server-only";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/session";

function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

type AdminCheck = { ok: true; userId: string } | { ok: false; error: string };

/**
 * Allowlist-based admin check: ADMIN_EMAILS is a comma-separated env var,
 * set per deployment (never committed — .env is gitignored). No admin role
 * exists in the schema; this is the minimal honest gate for the verification
 * review queue until a real roles system is needed.
 */
export async function requireAdminUserId(): Promise<AdminCheck> {
  const userId = await getSessionUserId();
  if (!userId) {
    return { ok: false, error: "Потрібно увійти в акаунт" };
  }

  const admins = getAdminEmails();
  if (admins.length === 0) {
    return { ok: false, error: "ADMIN_EMAILS не налаштовано" };
  }

  const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
  if (!user || !admins.includes(user.email.toLowerCase())) {
    return { ok: false, error: "Немає доступу" };
  }

  return { ok: true, userId };
}
