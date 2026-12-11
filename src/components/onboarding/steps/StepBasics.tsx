import { TextField } from "@/components/ui/Field";
import type { OnboardingData } from "@/components/onboarding/types";

interface StepProps {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
}

export function StepBasics({ data, onChange }: StepProps) {
  return (
    <div className="space-y-5">
      <TextField
        label="Ім'я"
        placeholder="Як до вас звертатися"
        value={data.name}
        onChange={(event) => onChange({ name: event.target.value })}
      />
      <div className="grid grid-cols-2 gap-4">
        <TextField
          label="Вік"
          type="number"
          min={18}
          max={99}
          placeholder="29"
          value={data.age}
          onChange={(event) => onChange({ age: event.target.value })}
        />
        <TextField
          label="Місто"
          placeholder="Львів"
          value={data.city}
          onChange={(event) => onChange({ city: event.target.value })}
        />
      </div>
    </div>
  );
}
