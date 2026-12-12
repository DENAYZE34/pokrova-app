import type { Metadata } from "next";
import { requireUserId } from "@/lib/require-auth";
import { getCheckInDue, getProfileByUserId } from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { ShieldCheck } from "lucide-react";
import { EditProfileForm } from "@/components/profile/EditProfileForm";
import { ProfileStatusCard } from "@/components/profile/ProfileStatusCard";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";

export const metadata: Metadata = {
  title: "Мій профіль — Pokrova",
};

export default async function OwnProfilePage() {
  const userId = await requireUserId();
  const [profile, checkInDue] = await Promise.all([getProfileByUserId(userId), getCheckInDue(userId)]);

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="relative mx-auto mb-8 aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(26,20,18,0.6)]">
          <ProfileAvatar name={profile.name} seed={profile.userId} photoUrl={profile.photoUrl} />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent p-6">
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
              <span className="flex items-center gap-1.5 rounded-full bg-espresso/75 px-3 py-1 text-xs font-medium text-cream backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                Підтверджено
              </span>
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

        <ProfileStatusCard
          paused={profile.status === "PAUSED"}
          pausedAt={profile.pausedAt?.toISOString() ?? null}
          checkInDue={checkInDue}
        />

        <EditProfileForm
          initialPromptAnswer={profile.promptAnswer}
          initialCommunity={profile.community ?? ""}
        />
      </main>
    </div>
  );
}
