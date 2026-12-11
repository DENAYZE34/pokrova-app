"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ScanFace, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { uploadImageAction } from "@/server/actions/upload";
import { submitVerificationAction } from "@/server/actions/profile";

interface StepVerifyProps {
  photoUrl: string;
}

// Below this face-api.js distance, the two photos are very likely the same
// person (face-api.js's own docs suggest ~0.6 as a looser "same person"
// cutoff; we use a tighter value since this only drives a friendly status
// message, not an approval decision — the server never trusts it either way).
const LIKELY_MATCH_THRESHOLD = 0.5;

type MatchState = "idle" | "checking" | "likely-match" | "needs-review" | "no-face";

/**
 * Runs face-api.js entirely in the browser (models in /public/models) to
 * compare the selfie against the profile photo and give the user an
 * immediate, honest read on their own submission. This is real, free,
 * open-source face matching — no paid vendor — but it's a UX/triage aid
 * only: submitVerificationAction always files the result as PENDING for a
 * human to approve, because a client could report any confidence number it
 * likes. Full hands-off automation would need the same comparison run
 * server-side against the stored files, which needs native ML packages
 * (tfjs-node/canvas) this sandbox can't npm-install; that's a follow-up for
 * whoever deploys this, not something to fake trust around.
 */
export function StepVerify({ photoUrl }: StepVerifyProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [matchState, setMatchState] = useState<MatchState>("idle");
  const [matchDistance, setMatchDistance] = useState<number | null>(null);

  async function computeFaceMatch(selfieFile: File): Promise<number | null> {
    if (!photoUrl) return null;
    try {
      const faceapi = await import("face-api.js");
      if (!faceapi.nets.tinyFaceDetector.isLoaded) {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
          faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
          faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
        ]);
      }

      const loadImage = (src: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });

      const [profileImg, selfieImg] = await Promise.all([
        loadImage(photoUrl),
        loadImage(URL.createObjectURL(selfieFile)),
      ]);

      const options = new faceapi.TinyFaceDetectorOptions();
      const [profileResult, selfieResult] = await Promise.all([
        faceapi.detectSingleFace(profileImg, options).withFaceLandmarks().withFaceDescriptor(),
        faceapi.detectSingleFace(selfieImg, options).withFaceLandmarks().withFaceDescriptor(),
      ]);

      if (!profileResult || !selfieResult) return null;
      return faceapi.euclideanDistance(profileResult.descriptor, selfieResult.descriptor);
    } catch {
      return null;
    }
  }

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setMatchState("checking");
    setMatchDistance(null);

    void computeFaceMatch(selected).then((distance) => {
      setMatchDistance(distance);
      if (distance === null) {
        setMatchState("no-face");
      } else if (distance <= LIKELY_MATCH_THRESHOLD) {
        setMatchState("likely-match");
      } else {
        setMatchState("needs-review");
      }
    });
  }

  function handleSubmit() {
    if (!file) {
      setError("Спочатку додайте селфі");
      return;
    }
    setError(null);
    startTransition(async () => {
      const formData = new FormData();
      formData.set("file", file);
      const uploadResult = await uploadImageAction(formData, "selfies");
      if (!uploadResult.success || !uploadResult.url) {
        setError(uploadResult.error ?? "Не вдалося завантажити фото");
        return;
      }

      const result = await submitVerificationAction(uploadResult.url, matchDistance ?? undefined);
      if (!result.success) {
        setError(result.error ?? "Щось пішло не так");
        return;
      }
      router.push("/discover");
    });
  }

  return (
    <div className="space-y-6">
      <label className="flex h-56 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-line bg-white/60 text-center transition-colors hover:border-clay/60">
        {previewUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewUrl} alt="Попередній перегляд селфі" className="h-full w-full rounded-2xl object-cover" />
        ) : (
          <>
            <ScanFace className="h-10 w-10 text-clay-deep" strokeWidth={1.5} />
            <p className="max-w-xs text-sm text-ink-soft">
              Зробіть або додайте чітке селфі — ми звіримо його з фото профілю
            </p>
          </>
        )}
        <input type="file" accept="image/*" capture="user" className="hidden" onChange={handleFileChange} />
      </label>

      {matchState === "checking" ? (
        <p className="text-sm text-ink-soft">Звіряємо з фото профілю…</p>
      ) : matchState === "likely-match" ? (
        <p className="text-sm text-sage-deep">Схоже на одну й ту саму людину — чудово.</p>
      ) : matchState === "needs-review" ? (
        <p className="text-sm text-ink-soft">
          Не вдалося впевнено підтвердити автоматично — нічого страшного, модератор перевірить вручну.
        </p>
      ) : matchState === "no-face" ? (
        <p className="text-sm text-ink-soft">
          Не вдалося розпізнати обличчя на одному з фото — це не блокує подачу, модератор перевірить вручну.
        </p>
      ) : null}

      <Button className="w-full" size="lg" onClick={handleSubmit} disabled={isPending}>
        {isPending ? "Надсилаємо…" : "Надіслати на перевірку"}
      </Button>

      {error ? <p className="text-sm text-clay-deep">{error}</p> : null}

      <div className="flex items-start gap-2 rounded-xl bg-sage/10 p-4 text-sm text-sage-deep">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          Це обов&rsquo;язковий крок — без нього листування недоступне. Фото
          завжди підтверджує людина вручну, зазвичай протягом доби; статус
          побачите на сторінці профілю.
        </p>
      </div>
    </div>
  );
}
