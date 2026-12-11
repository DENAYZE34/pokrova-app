import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireAdminUserId } from "@/lib/require-admin";
import { getPendingVerifications } from "@/server/queries";
import { VerificationQueueItem } from "@/components/admin/VerificationQueueItem";

export const metadata: Metadata = {
  title: "Черга верифікації — Pokrova",
};

export default async function AdminVerificationPage() {
  const adminCheck = await requireAdminUserId();
  if (!adminCheck.ok) {
    redirect("/sign-in");
  }

  const pending = await getPendingVerifications();

  return (
    <div className="min-h-screen bg-cream px-6 py-10">
      <main className="mx-auto max-w-3xl">
        <h1 className="font-display text-3xl text-ink">Черга верифікації</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Порівняйте селфі з фото профілю перед підтвердженням.
        </p>

        {pending.length === 0 ? (
          <p className="mt-10 text-sm text-ink-soft">Черга порожня.</p>
        ) : (
          <div className="mt-8 space-y-4">
            {pending.map((profile) => (
              <VerificationQueueItem key={profile.id} profile={profile} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
