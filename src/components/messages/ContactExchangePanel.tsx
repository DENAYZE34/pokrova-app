"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ShieldCheck, Lock, PauseCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";
import { setPausedAction, shareContactAction } from "@/server/actions/connection";
import { SAFE_PERIOD_MIN_MESSAGES_EACH, type SafePeriodState } from "@/lib/safe-period";
import type { ContactExchangeState } from "@/server/queries";

interface ContactExchangePanelProps {
  partnerId: string;
  partnerName: string;
  safePeriod: SafePeriodState;
  exchange: ContactExchangeState;
  myProfileActive: boolean;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function SafePeriodProgress({ label, remaining }: { label: string; remaining: number }) {
  const reduceMotion = useReducedMotion();
  const done = SAFE_PERIOD_MIN_MESSAGES_EACH - remaining;
  const ratio = done / SAFE_PERIOD_MIN_MESSAGES_EACH;

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-ink-soft">
        <span>{label}</span>
        <span>
          {done} / {SAFE_PERIOD_MIN_MESSAGES_EACH}
        </span>
      </div>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-cream-deep"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={SAFE_PERIOD_MIN_MESSAGES_EACH}
        aria-valuenow={done}
      >
        <motion.div
          className="h-full origin-left rounded-full bg-sage"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: ratio }}
          transition={{ duration: reduceMotion ? 0 : 0.4, ease: EASE_OUT }}
        />
      </div>
    </div>
  );
}

export function ContactExchangePanel({
  partnerId,
  partnerName,
  safePeriod,
  exchange,
  myProfileActive,
}: ContactExchangePanelProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [contact, setContact] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function runAction(action: () => Promise<{ success: boolean; error?: string }>) {
    setError(null);
    startTransition(async () => {
      const result = await action();
      if (!result.success) {
        setError(result.error ?? "Щось пішло не так");
        return;
      }
      router.refresh();
    });
  }

  function handleShare(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runAction(() => shareContactAction({ partnerId, contact }));
  }

  let content: React.ReactNode;

  if (!safePeriod.unlocked) {
    content = (
      <>
        <p className="flex items-center gap-2 font-medium text-ink">
          <Lock className="h-4 w-4 text-sage-deep" aria-hidden="true" />
          Безпечний період
        </p>
        <p className="text-sm text-ink-soft">
          {safePeriod.bothVerified
            ? "Телефони, @нікнейми й посилання поки приховані. Обмін контактами відкриється, коли кожен з вас напише хоча б 10 повідомлень. Так ми захищаємо від шахраїв, які одразу тягнуть у месенджери."
            : "Обмін контактами відкриється, коли ви обоє пройдете верифікацію та трохи поспілкуєтесь тут. Так ми захищаємо від шахраїв."}
        </p>
        {safePeriod.bothVerified ? (
          <div className="space-y-2">
            <SafePeriodProgress label="Ви" remaining={safePeriod.myRemaining} />
            <SafePeriodProgress label={partnerName} remaining={safePeriod.partnerRemaining} />
          </div>
        ) : null}
      </>
    );
  } else if (exchange.partnerContact) {
    content = (
      <>
        <p className="flex items-center gap-2 font-medium text-ink">
          <ShieldCheck className="h-4 w-4 text-sage-deep" aria-hidden="true" />
          Ви обмінялися контактами
        </p>
        <p className="text-sm text-ink-soft">
          Контакт {partnerName}: <span className="select-all font-medium text-ink">{exchange.partnerContact}</span>
        </p>
        {myProfileActive ? (
          <div className="space-y-2 rounded-xl bg-cream-deep/60 p-3">
            <p className="text-sm text-ink-soft">
              Хочете зосередитись на цій розмові? Поставте анкету на паузу: її не побачать нові люди, але все
              збережеться, і повернутись можна в один дотик.
            </p>
            <Button
              size="sm"
              variant="secondary"
              disabled={isPending}
              onClick={() => runAction(() => setPausedAction({ paused: true }))}
            >
              <PauseCircle className="h-4 w-4" aria-hidden="true" />
              Поставити анкету на паузу
            </Button>
          </div>
        ) : (
          <p className="text-sm text-sage-deep">Анкета на паузі. Повернутись можна в профілі.</p>
        )}
      </>
    );
  } else if (exchange.myContact) {
    content = (
      <>
        <p className="flex items-center gap-2 font-medium text-ink">
          <ShieldCheck className="h-4 w-4 text-sage-deep" aria-hidden="true" />
          Ваш контакт збережено
        </p>
        <p className="text-sm text-ink-soft">
          {partnerName} побачить його, коли теж поділиться своїм. Контакти відкриваються лише взаємно.
        </p>
      </>
    );
  } else {
    content = (
      <>
        <p className="flex items-center gap-2 font-medium text-ink">
          <ShieldCheck className="h-4 w-4 text-sage-deep" aria-hidden="true" />
          Можна обмінятися контактами
        </p>
        <p className="text-sm text-ink-soft">
          {exchange.partnerHasShared
            ? `${partnerName} уже поділилися контактом. Поділіться своїм, щоб побачити його.`
            : "Ви добре поспілкувались. Поділіться контактом: співрозмовник побачить його, лише коли теж поділиться своїм."}
        </p>
        <form onSubmit={handleShare} className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="share-contact" className="sr-only">
            Ваш контакт
          </label>
          <input
            id="share-contact"
            value={contact}
            onChange={(event) => setContact(event.target.value)}
            placeholder="Telegram, телефон або e-mail"
            maxLength={100}
            className="flex-1 rounded-xl border border-line bg-white/80 px-4 py-2 text-base text-ink placeholder:text-ink-soft/50 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/20 md:text-sm"
          />
          <Button type="submit" size="sm" disabled={isPending || contact.trim().length < 3}>
            {isPending ? "…" : "Поділитися"}
          </Button>
        </form>
      </>
    );
  }

  return (
    <motion.section
      aria-label="Обмін контактами"
      // initial must not depend on useReducedMotion: it is null on the server,
      // so branching here causes a hydration mismatch. Only the duration varies.
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE_OUT }}
      className="space-y-3 rounded-2xl border border-line bg-white/60 p-4"
    >
      <Toast message={error} tone="error" />
      {content}
    </motion.section>
  );
}
