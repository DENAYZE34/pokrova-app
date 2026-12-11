import Link from "next/link";
import { TextField } from "@/components/ui/Field";
import type { OnboardingData } from "@/components/onboarding/types";

interface StepProps {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
}

export function StepAccount({ data, onChange }: StepProps) {
  return (
    <div className="space-y-5">
      <TextField
        label="Електронна пошта"
        type="email"
        placeholder="name@example.com"
        value={data.email}
        onChange={(event) => onChange({ email: event.target.value })}
        autoComplete="email"
      />
      <TextField
        label="Пароль"
        type="password"
        placeholder="Мінімум 8 символів"
        value={data.password}
        onChange={(event) => onChange({ password: event.target.value })}
        autoComplete="new-password"
        hint="Умови підписки та її ціну ми покажемо до того, як ви заповните анкету — не після."
      />
      <label className="flex items-start gap-2.5 text-sm text-ink-soft">
        <input
          type="checkbox"
          checked={data.consent}
          onChange={(event) => onChange({ consent: event.target.checked })}
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-clay focus-visible:ring-2 focus-visible:ring-clay/40"
        />
        <span>
          Я погоджуюсь з{" "}
          <Link href="/terms" target="_blank" className="text-clay-deep underline">
            умовами використання
          </Link>{" "}
          та{" "}
          <Link href="/privacy" target="_blank" className="text-clay-deep underline">
            політикою приватності
          </Link>
          , зокрема з обробкою даних про мою віру для підбору пар.
        </span>
      </label>
    </div>
  );
}
