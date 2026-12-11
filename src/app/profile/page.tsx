import type { Metadata } from "next";
import { requireUserId } from "@/lib/require-auth";
import { getProfileByUserId } from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { EditProfileForm } from "@/components/profile/EditProfileForm";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

export const metadata: Metadata = {
  title: "Мій профіль — Pokrova",
};

export default async function OwnProfilePage() {
  const userId = await requireUserId();
  const profile = await getProfileByUserId(userId);

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="relative mb-6 h-64 w-full overflow-hidden rounded-[28px]">
          <ProfileAvatar name={profile.name} seed={profile.userId} photoUrl={profile.photoUrl} />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/55 via-ink/0 to-transparent p-6">
            <div>
              <p className="font-display text-3xl text-cream">
                {profile.name}, {profile.age}
              </p>
              <p className="text-cream/85">
                {profile.city} · {profile.denomination}
              </p>
            </div>
          </div>
          <div className="absolute right-4 top-4 flex items-center gap-2">
            {profile.verificationStatus === "VERIFIED" ? (
              <VerifiedBadge />
            ) : profile.verificationStatus === "REJECTED" ? (
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs text-clay-deep">
                Верифікацію відхилено
              </span>
            ) : profile.selfieUrl ? (
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs text-ink-soft">
                Верифікація на розгляді
              </span>
            ) : (
              <span className="rounded-full bg-white/80 px-3 py-1 text-xs text-ink-soft">
                Верифікація не пройдена
              </span>
            )}
          </div>
        </div>

        <EditProfileForm
          initialPromptAnswer={profile.promptAnswer}
          initialCommunity={profile.community ?? ""}
        />
      </main>
    </div>
  );
}
