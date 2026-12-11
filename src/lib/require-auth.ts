import "server-only";
import { redirect } from "next/navigation";
import { getSessionUserId } from "@/lib/session";

export async function requireUserId(): Promise<string> {
  const userId = await getSessionUserId();
  if (!userId) {
    redirect("/sign-in");
  }
  return userId;
}
