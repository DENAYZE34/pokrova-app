"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { TiltCard } from "@/components/ui/TiltCard";
import { MatchChips } from "@/components/discover/MatchChips";
import type { ScoredProfile } from "@/server/queries";

interface DiscoveryCardProps {
  profile: ScoredProfile;
  index?: number;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function DiscoveryCard({ profile, index = 0 }: DiscoveryCardProps) {
  const reduceMotion = useReducedMotion();
  const isVerified = profile.verificationStatus === "VERIFIED";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : Math.min(index, 8) * 0.06, ease: EASE_OUT }}
    >
      <Link
        href={`/profile/${profile.id}`}
        className="group block rounded-[28px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
      >
        <TiltCard className="relative aspect-[3/4] w-full">
          <div className="relative h-full w-full overflow-hidden rounded-[28px] shadow-[0_30px_60px_-30px_rgba(26,20,18,0.55)]">
            <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
              <ProfileAvatar name={profile.name} seed={profile.id} photoUrl={profile.photoUrl} />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-espresso/85 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-cream">
              <p className="flex items-center gap-2 font-display text-3xl leading-none">
                {profile.name}, {profile.age}
                {isVerified ? (
                  <ShieldCheck className="h-5 w-5 text-gold" strokeWidth={2} aria-label="Профіль перевірено" />
                ) : null}
              </p>
              <p className="mt-2 text-sm text-cream/80">
                {profile.city} · {profile.denomination}
              </p>
            </div>
          </div>
        </TiltCard>

        <div className="px-1 pt-5">
          <MatchChips reasons={profile.matchReasons} />
          <p className="mt-4 text-xs font-medium text-ink-soft/70">{profile.promptQuestion}</p>
          <p className="mt-1 line-clamp-2 text-[0.95rem] leading-relaxed text-ink">{profile.promptAnswer}</p>
        </div>
      </Link>
    </motion.div>
  );
}
