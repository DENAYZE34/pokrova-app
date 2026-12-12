"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Heart, PauseCircle, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { recordOutcomeAction, setPausedAction } from "@/server/actions/connection";

interface ProfileStatusCardProps {
  paused: boolean;
  pausedAt: string | null;
  checkInDue: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const DATE_FORMAT = new Intl.DateTimeFormat("uk-UA", { day: "numeric", month: "long" });

export function ProfileStatusCard({ paused, pausedAt, checkInDue }: ProfileStatusCardProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [error, setError] = useState<string | null>(null);
  const [thanks, setThanks] = useState(false);
  const [isPending, startTransition] = useTransition();

  function runAction(action: () => Promise<{ success: boolean; error?: string }>, onSuccess?: () => void) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (!result.success) {
        setError(result.error ?? "Щось пішло не так");
        return;
      }
      onSuccess?.();
      router.refresh();
    });
  }

  let stateKey: string;
  let content: React.ReactNode;

  if (thanks) {
    stateKey = "thanks";
    content = (
      <p className="flex items-center gap-2 text-ink">
        <Heart className="h-4 w-4 text-clay" aria-hidden="true" />
        Радіємо за вас! Анкета лишається на паузі. Якщо захочете поділитися вашою історією, напишіть нам у
        підтримку.
      </p>
    );
  } else if (checkInDue) {
    stateKey = "check-in";
    content = (
      <>
        <p className="font-display text-xl text-ink">Як усе склалося?</p>
        <p className="text-sm text-ink-soft">
          Кілька тижнів тому ви поставили анкету на паузу. Розкажіть, як ваші справи: це допоможе нам краще
          підбирати пари.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            disabled={isPending}
            onClick={() => runAction(() => recordOutcomeAction({ outcome: "TOGETHER" }), () => setThanks(true))}
          >
            <Heart className="h-4 w-4" aria-hidden="true" />
            Ми разом
          </Button>
          <Button
            size="sm"
            variant="secondary"
            disabled={isPending}
            onClick={() => runAction(() => recordOutcomeAction({ outcome: "NOT_WORKED" }))}
          >
            Не склалося, повернутись до пошуку
          </Button>
        </div>
      </>
    );
  } else if (paused) {
    stateKey = "paused";
    content = (
      <>
        <p className="flex items-center gap-2 font-medium text-ink">
          <PauseCircle className="h-4 w-4 text-sage-deep" aria-hidden="true" />
          Анкета на паузі{pausedAt ? ` з ${DATE_FORMAT.format(new Date(pausedAt))}` : ""}
        </p>
        <p className="text-sm text-ink-soft">
          Нові люди вас не бачать. Розмови, фото й налаштування збережені, а підписка за час паузи не згорає.
        </p>
        <Button size="sm" disabled={isPending} onClick={() => runAction(() => setPausedAction({ paused: false }))}>
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          Повернутися до пошуку
        </Button>
      </>
    );
  } else {
    stateKey = "active";
    content = (
      <>
        <p className="font-medium text-ink">Анкета активна</p>
        <p className="text-sm text-ink-soft">
          Познайомились із кимось і хочете зосередитись на цих стосунках? Поставте анкету на паузу замість
          видалення: повернутися можна в один дотик.
        </p>
        <Button
          size="sm"
          variant="secondary"
          disabled={isPending}
          onClick={() => runAction(() => setPausedAction({ paused: true }))}
        >
          <PauseCircle className="h-4 w-4" aria-hidden="true" />
          Поставити на паузу
        </Button>
      </>
    );
  }

  return (
    <section aria-label="Статус анкети" className="mb-6 rounded-2xl border border-line bg-white/60 p-5">
      <Toast message={error} tone="error" />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={stateKey}
          className="space-y-3"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE_OUT }}
        >
          {content}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
