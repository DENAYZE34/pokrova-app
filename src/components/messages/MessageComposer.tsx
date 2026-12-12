"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { sendMessageAction } from "@/server/actions/messages";
import { Button } from "@/components/ui/Button";
import { Toast } from "@/components/ui/Toast";

interface MessageComposerProps {
  recipientId: string;
  canSend: boolean;
}

export function MessageComposer({ recipientId, canSend }: MessageComposerProps) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!canSend) {
    return (
      <p className="rounded-xl border border-line bg-cream-deep/60 p-4 text-sm text-ink-soft">
        Спілкування доступне лише після верифікації профілю. Пройдіть верифікацію на сторінці
        онбордингу.
      </p>
    );
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSent(false);
    setNotice(null);
    startTransition(async () => {
      const result = await sendMessageAction({ recipientId, body });
      if (!result.success) {
        setError(result.error ?? "Щось пішло не так");
        return;
      }
      setBody("");
      router.refresh();
      if (result.notice) {
        setNotice(result.notice);
        return;
      }
      setSent(true);
      setTimeout(() => setSent(false), 2000);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <Toast message={error ?? notice ?? (sent ? "Надіслано" : null)} tone={error ? "error" : "success"} />
      <div className="flex items-end gap-3">
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="Напишіть повідомлення…"
          rows={2}
          className="flex-1 resize-none rounded-xl border border-line bg-white/80 px-4 py-3 text-sm text-ink placeholder:text-ink-soft/50 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/20"
        />
        <Button type="submit" disabled={isPending || body.trim().length === 0}>
          {isPending ? "…" : "Надіслати"}
        </Button>
      </div>
    </form>
  );
}
