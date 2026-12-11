import { TextField } from "@/components/ui/Field";
import { SelectField } from "@/components/ui/Select";
import type { OnboardingData } from "@/components/onboarding/types";

const DENOMINATIONS = [
  "Православ'я (ПЦУ)",
  "Православ'я (інша юрисдикція)",
  "Греко-католицька церква",
  "Римо-католицька церква",
  "Протестантизм — баптисти",
  "Протестантизм — п'ятидесятники",
  "Протестантизм — інше",
  "Просто християнин(-ка), без конкретної конфесії",
];

const FREQUENCIES = [
  "Щонеділі",
  "Кілька разів на місяць",
  "На великі свята",
  "Рідко, але віра важлива",
  "Не ходжу до церкви",
];

interface StepProps {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
}

export function StepFaith({ data, onChange }: StepProps) {
  return (
    <div className="space-y-5">
      <SelectField
        label="Конфесія"
        value={data.denomination}
        onChange={(event) => onChange({ denomination: event.target.value })}
      >
        <option value="" disabled>
          Оберіть зі списку
        </option>
        {DENOMINATIONS.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </SelectField>

      <SelectField
        label="Як часто відвідуєте церкву"
        value={data.churchFrequency}
        onChange={(event) => onChange({ churchFrequency: event.target.value })}
      >
        <option value="" disabled>
          Оберіть зі списку
        </option>
        {FREQUENCIES.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </SelectField>

      <TextField
        label="Парафія чи громада (необов'язково)"
        placeholder="Наприклад, парафія св. Миколая"
        value={data.community}
        onChange={(event) => onChange({ community: event.target.value })}
        hint="Це не публічна інформація — показуємо лише для довіри, якщо ви самі вирішите поділитися."
      />
    </div>
  );
}
