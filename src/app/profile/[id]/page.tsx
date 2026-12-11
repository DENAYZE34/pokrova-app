import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { requireUserId } from "@/lib/require-auth";
import { getProfileById } from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { Button } from "@/components/ui/Button";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Анкета — Pokrova",
};

export default async function ProfileByIdPage({ params }: ProfilePageProps) {
  const userId = await requireUserId();
  const { id } = await params;
  const profile = await getProfileById(id);

  if (!profile) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="relative mb-6 h-80 w-full overflow-hidden rounded-[28px]">
          <ProfileAvatar name={profile.name} seed={profile.id} photoUrl={profile.photoUrl} />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/55 via-ink/0 to-transparent p-6">
            <div>
              <p className="font-display text-3xl text-cream">
                {profile.name}, {profile.age}
              </p>
              <p className="text-cream/85">{profile.city}</p>
            </div>
          </div>
          {profile.verificationStatus === "VERIFIED" ? (
            <div className="absolute right-4 top-4">
              <VerifiedBadge />
            </div>
          ) : null}
        </div>

        <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-line bg-white/70 p-5 text-sm">
          <div>
            <dt className="text-ink-soft/70">Конфесія</dt>
            <dd className="text-ink">{profile.denomination}</dd>
          </div>
          <div>
            <dt className="text-ink-soft/70">Відвідування церкви</dt>
            <dd className="text-ink">{profile.churchFrequency}</dd>
          </div>
          {profile.community ? (
            <div className="col-span-2">
              <dt className="text-ink-soft/70">Спільнота</dt>
              <dd className="text-ink">{profile.community}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-6 space-y-2">
          <p className="text-xs font-medium text-ink-soft/70">
            {profile.promptQuestion}
          </p>
          <p className="text-ink-soft">{profile.promptAnswer}</p>
        </div>

        <div className="mt-8">
          <Link href={`/messages/${profile.userId}`}>
            <Button size="lg">Написати повідомлення</Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
