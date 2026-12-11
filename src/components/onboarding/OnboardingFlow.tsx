"use client";

import { useState, useTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AuthCard } from "@/components/ui/AuthCard";
import { Button } from "@/components/ui/Button";
import { LivingBackground } from "@/components/ui/LivingBackground";
import { ProgressIndicator } from "@/components/onboarding/ProgressIndicator";
import {
  EMPTY_ONBOARDING_DATA,
  ONBOARDING_STEPS,
  type OnboardingData,
} from "@/components/onboarding/types";
import { StepAccount } from "@/components/onboarding/steps/StepAccount";
import { StepBasics } from "@/components/onboarding/steps/StepBasics";
import { StepFaith } from "@/components/onboarding/steps/StepFaith";
import { StepPhoto } from "@/components/onboarding/steps/StepPhoto";
import { StepPrompts } from "@/components/onboarding/steps/StepPrompts";
import { StepVerify } from "@/components/onboarding/steps/StepVerify";
import { signUpAction } from "@/server/actions/auth";

export function OnboardingFlow() {
  const [stepIndex, setStepIndex] = useState(0);
  const [data, setData] = useState<OnboardingData>(EMPTY_ONBOARDING_DATA);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const step = ONBOARDING_STEPS[stepIndex];
  const isLastStep = stepIndex === ONBOARDING_STEPS.length - 1;
  const isAccountCreationStep = step.id === "prompts";
  const isNextDisabled = step.id === "account" && !data.consent;

  function patchData(patch: Partial<OnboardingData>) {
    setData((current) => ({ ...current, ...patch }));
  }

  function goNext() {
    if (isAccountCreationStep) {
      setSubmitError(null);
      startTransition(async () => {
        const result = await signUpAction(data);
        if (!result.success) {
          setSubmitError(result.error ?? "Щось пішло не так");
          return;
        }
        setStepIndex((current) => Math.min(current + 1, ONBOARDING_STEPS.length - 1));
      });
      return;
    }
    setStepIndex((current) => Math.min(current + 1, ONBOARDING_STEPS.length - 1));
  }

  function goBack() {
    setStepIndex((current) => Math.max(current - 1, 0));
  }

  return (
    <div className="relative mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
      <LivingBackground />
      <AuthCard>
        <ProgressIndicator currentIndex={stepIndex} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <h1 className="font-display text-3xl text-ink">{step.title}</h1>
            <p className="mt-2 text-sm text-ink-soft">{step.reassurance}</p>

            <div className="mt-8">
              {step.id === "account" && <StepAccount data={data} onChange={patchData} />}
              {step.id === "basics" && <StepBasics data={data} onChange={patchData} />}
              {step.id === "faith" && <StepFaith data={data} onChange={patchData} />}
              {step.id === "photo" && <StepPhoto data={data} onChange={patchData} />}
              {step.id === "prompts" && <StepPrompts data={data} onChange={patchData} />}
              {step.id === "verify" && <StepVerify photoUrl={data.photoUrl} />}
            </div>
          </motion.div>
        </AnimatePresence>

        {submitError ? (
          <p className="mt-4 text-sm text-clay-deep">{submitError}</p>
        ) : null}

        <div className="mt-10 flex items-center justify-between">
          {stepIndex > 0 ? (
            <Button variant="ghost" onClick={goBack} disabled={isPending}>
              <ArrowLeft className="h-4 w-4" />
              Назад
            </Button>
          ) : (
            <span />
          )}

          {!isLastStep && (
            <Button onClick={goNext} disabled={isPending || isNextDisabled}>
              {isPending ? "Зберігаємо…" : "Далі"}
              {!isPending && <ArrowRight className="h-4 w-4" />}
            </Button>
          )}
        </div>
      </AuthCard>
    </div>
  );
}
