"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { VerifiedBadge } from "@/components/ui/VerifiedBadge";
import { ProfileAvatar } from "@/components/ui/ProfileAvatar";
import { TiltCard } from "@/components/ui/TiltCard";
import { MatchChips } from "@/components/discover/MatchChips";
import type { ScoredProfile } from "@/server/queries";

interface DiscoveryCardProps {
  profile: ScoredProfile;
  index?: number;
}

export function DiscoveryCard({ profile, index = 0 }: DiscoveryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index, 8) * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link
        href={`/profile/${profile.id}`}
        className="block w-full rounded-[28px] border border-line bg-white/80 p-5 shadow-[0_30px_60px_-25px_rgba(43,36,32,0.25)] backdrop-blur-sm transition-shadow hover:shadow-[0_40px_70px_-25px_rgba(43,36,32,0.35)]"
      >
        <TiltCard className="relative mb-4 block h-64 w-full overflow-hidden rounded-2xl">
          <motion.div className="h-full w-full" whileHover={{ scale: 1.04 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
            <ProfileAvatar name={profile.name} seed={profile.id} photoUrl={profile.photoUrl} />
          </motion.div>
          {profile.verificationStatus === "VERIFIED" ? (
            <div className="absolute right-3 top-3">
              <VerifiedBadge />
            </div>
          ) : null}
        </TiltCard>

        <div className="flex items-baseline justify-between gap-2">
          <p className="font-display text-xl text-ink">
            {profile.name}, {profile.age}
          </p>
          <p className="text-sm text-ink-soft">{profile.city}</p>
        </div>
        <p className="mt-0.5 text-sm text-ink-soft/80">{profile.denomination}</p>

        <div className="mt-3">
          <MatchChips reasons={profile.matchReasons} />
        </div>

        <div className="mt-4 space-y-1.5 border-t border-line pt-4">
          <p className="text-xs font-medium text-ink-soft/70">{profile.promptQuestion}</p>
          <p className="text-sm text-ink-soft">{profile.promptAnswer}</p>
        </div>
      </Link>
    </motion.div>
  );
}
