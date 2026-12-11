"use client";

import { useState, useTransition } from "react";
import { ImagePlus } from "lucide-react";
import { uploadImageAction } from "@/server/actions/upload";
import type { OnboardingData } from "@/components/onboarding/types";

interface StepPhotoProps {
  data: OnboardingData;
  onChange: (patch: Partial<OnboardingData>) => void;
}

export function StepPhoto({ data, onChange }: StepPhotoProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    setError(null);

    startTransition(async () => {
      const formData = new FormData();
      formData.set("file", file);
      const result = await uploadImageAction(formData, "photos");
      if (!result.success || !result.url) {
        setError(result.error ?? "Не вдалося завантажити фото");
        return;
      }
      onChange({ photoUrl: result.url });
    });
  }

  return (
    <div className="space-y-4">
      <label
        className="flex h-64 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-line bg-white/60 text-center transition-colors hover:border-clay/60"
      >
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={previewUrl}
            alt="Попередній перегляд фото профілю"
            className="h-full w-full rounded-2xl object-cover"
          />
        ) : (
          <>
            <ImagePlus className="h-8 w-8 text-ink-soft/60" strokeWidth={1.5} />
            <span className="text-sm font-medium text-ink">Додати фото</span>
            <span className="max-w-xs text-xs text-ink-soft/70">
              Достатньо одного — чітке фото обличчя, без фільтрів
            </span>
          </>
        )}
        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
      </label>

      {isPending ? <p className="text-sm text-ink-soft">Завантажуємо…</p> : null}
      {error ? <p className="text-sm text-clay-deep">{error}</p> : null}
      {!data.photoUrl && !isPending && !error ? (
        <p className="text-xs text-ink-soft/70">
          Це фото також порівнюється із селфі на кроці верифікації.
        </p>
      ) : null}
    </div>
  );
}
