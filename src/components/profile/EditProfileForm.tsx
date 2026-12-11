"use client";

import { useState, useTransition } from "react";
import { TextAreaField, TextField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { updateProfileAction } from "@/server/actions/profile";

interface EditProfileFormProps {
  initialPromptAnswer: string;
  initialCommunity: string;
}

export function EditProfileForm({ initialPromptAnswer, initialCommunity }: EditProfileFormProps) {
  const [promptAnswer, setPromptAnswer] = useState(initialPromptAnswer);
  const [community, setCommunity] = useState(initialCommunity);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await updateProfileAction({ promptAnswer, community });
      if (!result.success) {
        setError(result.error ?? "Щось пішло не так");
        return;
      }
      setSavedAt(Date.now());
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <TextAreaField
        label="Ваша відповідь на запитання профілю"
        value={promptAnswer}
        onChange={(event) => setPromptAnswer(event.target.value)}
      />
      <TextField
        label="Спільнота / парафія (необов'язково)"
        value={community}
        onChange={(event) => setCommunity(event.target.value)}
      />
      {error ? <p className="text-sm text-clay-deep">{error}</p> : null}
      {savedAt ? <p className="text-sm text-sage-deep">Збережено</p> : null}
      <Button type="submit" disabled={isPending}>
        {isPending ? "Зберігаємо…" : "Зберегти зміни"}
      </Button>
    </form>
  );
}
