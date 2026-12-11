"use client";

import { useState, useTransition } from "react";
import { approveVerificationAction, rejectVerificationAction } from "@/server/actions/profile";
import { Button } from "@/components/ui/Button";
import type { Profile } from "@prisma/client";

interface VerificationQueueItemProps {
  profile: Profile;
}

export function VerificationQueueItem({ profile }: VerificationQueueItemProps) {
  const [isPending, startTransition] = useTransition();
  const [done, setDone] = useState<"approved" | "rejected" | null>(null);

  function handle(action: "approve" | "reject") {
    startTransition(async () => {
      const result =
        action === "approve"
          ? await approveVerificationAction(profile.id)
          : await rejectVerificationAction(profile.id);
      if (result.success) {
        setDone(action === "approve" ? "approved" : "rejected");
      }
    });
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-line bg-white/60 p-5 text-sm text-ink-soft">
        {profile.name}: {done === "approved" ? "верифіковано" : "відхилено"}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-white/80 p-5 sm:grid-cols-[auto_auto_1fr]">
      <div className="space-y-1">
        <p className="text-xs font-medium text-ink-soft/70">Фото профілю</p>
        {profile.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={profile.photoUrl} alt="Фото профілю" className="h-40 w-32 rounded-xl object-cover" />
        ) : (
          <div className="flex h-40 w-32 items-center justify-center rounded-xl bg-line text-xs text-ink-soft/70">
            Немає фото
          </div>
        )}
      </div>
      <div className="space-y-1">
        <p className="text-xs font-medium text-ink-soft/70">Селфі на верифікацію</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.selfieUrl ?? undefined} alt="Селфі" className="h-40 w-32 rounded-xl object-cover" />
      </div>
      <div className="flex flex-col justify-between">
        <div>
          <p className="font-display text-lg text-ink">
            {profile.name}, {profile.age}
          </p>
          <p className="text-sm text-ink-soft">
            {profile.city} · {profile.denomination}
          </p>
          <p className="mt-1 text-xs text-ink-soft/70">
            {profile.faceMatchDistance === null
              ? "Автоматичне порівняння: обличчя не розпізнано"
              : `Автоматичне порівняння: ${profile.faceMatchDistance <= 0.5 ? "схоже на збіг" : "потребує уваги"} (${profile.faceMatchDistance.toFixed(2)})`}
          </p>
        </div>
        <div className="mt-4 flex gap-3">
          <Button size="lg" onClick={() => handle("approve")} disabled={isPending}>
            Підтвердити
          </Button>
          <Button variant="ghost" size="lg" onClick={() => handle("reject")} disabled={isPending}>
            Відхилити
          </Button>
        </div>
      </div>
    </div>
  );
}
