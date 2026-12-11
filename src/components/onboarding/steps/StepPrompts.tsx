import { cn } from "@/lib/utils";
import { TextAreaField } from "@/components/ui/Field";
import type { OnboardingData } from "@/components/onboarding/types";

const PROMPTS = [
  "Недільний ранок виглядає так…",
  "Важливе про мою віру, що варто знати одразу…",
  "У стосунках я найбільше ціную…",
];

interface StepProps {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
}

export function StepPrompts({ data, onChange }: StepProps) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onChange({ promptQuestion: prompt })}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
              prompt === data.promptQuestion
                ? "border-clay bg-clay/10 text-clay-deep"
                : "border-line text-ink-soft hover:border-ink-soft",
            )}
          >
            {prompt}
          </button>
        ))}
      </div>

      <TextAreaField
        label={data.promptQuestion}
        rows={4}
        placeholder="Пишіть щиро — коротка й конкретна відповідь працює краще за довге біо"
        value={data.promptAnswer}
        onChange={(event) => onChange({ promptAnswer: event.target.value })}
      />
    </div>
  );
}
