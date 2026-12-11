import type { Metadata } from "next";
import { requireUserId } from "@/lib/require-auth";
import { getDiscoveryProfiles } from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { DiscoveryCard } from "@/components/discover/DiscoveryCard";

export const metadata: Metadata = {
  title: "Добірка — Pokrova",
};

export default async function DiscoverPage() {
  const userId = await requireUserId();
  const candidates = await getDiscoveryProfiles(userId);

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <h1 className="font-display text-3xl text-ink">Добірка для вас</h1>
        <p className="mt-1 text-sm text-ink-soft">
          Відсортовано за спільною конфесією, містом і віком.
        </p>

        {candidates.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-line bg-white/60 p-10 text-center">
            <p className="font-display text-xl text-ink">Поки що нікого немає</p>
            <p className="mt-2 text-sm text-ink-soft">
              Нові анкети зʼявляться тут, щойно приєднаються інші учасники спільноти.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {candidates.map((profile, index) => (
              <DiscoveryCard key={profile.id} profile={profile} index={index} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
