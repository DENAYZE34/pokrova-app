"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { TextField } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { signInAction } from "@/server/actions/auth";

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    startTransition(async () => {
      const result = await signInAction({ email, password });
      if (!result.success) {
        setError(result.error ?? "Щось пішло не так");
        return;
      }
      router.push("/discover");
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <TextField
        label="Електронна пошта"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        autoComplete="email"
      />
      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        autoComplete="current-password"
      />
      {error ? <p className="text-sm text-clay-deep">{error}</p> : null}
      <Button type="submit" className="w-full" size="lg" disabled={isPending}>
        {isPending ? "Входимо…" : "Увійти"}
      </Button>
    </form>
  );
}
