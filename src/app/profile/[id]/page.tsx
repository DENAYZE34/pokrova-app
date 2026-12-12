import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Church, MapPin, MessageCircleHeart, ShieldCheck, Users } from "lucide-react";
import { requireUserId } from "@/lib/require-auth";
import { getProfileById, getProfileByUserId } from "@/server/queries";
import { AppNav } from "@/components/app/AppNav";
import { ButtonLink } from "@/components/ui/Button";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { Reveal } from "@/components/landing/Reveal";

interface ProfilePageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Анкета — Pokrova",
};

export default async function ProfileByIdPage({ params }: ProfilePageProps) {
  const userId = await requireUserId();
  const { id } = await params;
  const [profile, me] = await Promise.all([getProfileById(id), getProfileByUserId(userId)]);

  if (!profile) {
    notFound();
  }

  const isVerified = profile.verificationStatus === "VERIFIED";
  const sharedDenomination = me?.denomination === profile.denomination;
  const sameCity = me?.city.toLowerCase() === profile.city.toLowerCase();

  const facts = [
    { icon: Church, label: "Конфесія", value: profile.denomination },
    { icon: Users, label: "Церква", value: profile.churchFrequency },
    { icon: MapPin, label: "Місто", value: profile.city },
  ];

  return (
    <div className="min-h-screen bg-cream">
      <AppNav userId={userId} />
      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[32px] shadow-[0_40px_80px_-40px_rgba(26,20,18,0.6)]">
            <ProfileAvatar name={profile.name} seed={profile.id} photoUrl={profile.photoUrl} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso/85 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
              <h1 className="flex items-center gap-3 text-5xl leading-none">
                {profile.name}, {profile.age}
                {isVerified ? <ShieldCheck className="h-7 w-7 text-gold" aria-label="Профіль перевірено" /> : null}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-cream/85">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {profile.city}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="space-y-8">
          <Reveal>
            <ButtonLink href="/discover" variant="ghost" size="sm" className="-ml-4">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              До добірки
            </ButtonLink>
            {sharedDenomination || sameCity ? (
              <p className="mt-4 text-sm font-medium text-clay">
                {[sharedDenomination && "Спільна конфесія", sameCity && "Те саме місто"].filter(Boolean).join(" · ")}
              </p>
            ) : null}
            {isVerified ? (
              <p className="mt-2 flex items-center gap-2 text-sm text-sage-deep">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Особу підтверджено селфі
              </p>
            ) : null}
          </Reveal>

          <Reveal delay={0.08} className="rounded-[28px] border border-line bg-white/70 p-7">
            <p className="text-sm text-ink-soft/80">{profile.promptQuestion}</p>
            <p className="mt-3 font-display text-3xl leading-snug text-ink">«{profile.promptAnswer}»</p>
          </Reveal>

          <Reveal delay={0.14}>
            <h2 className="text-2xl text-ink">Про віру</h2>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 py-4">
                  <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <dt className="w-28 shrink-0 text-sm text-ink-soft">{label}</dt>
                  <dd className="text-ink">{value}</dd>
                </div>
              ))}
              {profile.community ? (
                <div className="flex items-center gap-4 py-4">
                  <Users className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden="true" />
                  <dt className="w-28 shrink-0 text-sm text-ink-soft">Спільнота</dt>
                  <dd className="text-ink">{profile.community}</dd>
                </div>
              ) : null}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="flex flex-wrap gap-3">
            <ButtonLink href={`/messages/${profile.userId}`} size="lg">
              <MessageCircleHeart className="h-5 w-5" aria-hidden="true" />
              Написати {profile.name}
            </ButtonLink>
          </Reveal>
        </div>
      </main>
    </div>
  );
}
