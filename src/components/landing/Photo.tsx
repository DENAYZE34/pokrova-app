import Image from "next/image";
import { cn } from "@/lib/utils";
import { LANDING_PHOTOS, type LandingPhotoKey } from "@/components/landing/media";

interface PhotoProps {
  name: LandingPhotoKey;
  className?: string;
  sizes: string;
  priority?: boolean;
}

/** Fills its (relatively positioned) parent. Linen placeholder until generated. */
export function Photo({ name, className, sizes, priority }: PhotoProps) {
  const photo = LANDING_PHOTOS[name];

  if (!photo.src) {
    return (
      <div
        role="img"
        aria-label={photo.alt}
        className={cn(
          "absolute inset-0 bg-cream-deep bg-[repeating-linear-gradient(0deg,rgba(176,141,87,0.08)_0_1px,transparent_1px_4px),repeating-linear-gradient(90deg,rgba(176,141,87,0.06)_0_1px,transparent_1px_4px)]",
          className,
        )}
      />
    );
  }

  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      priority={priority}
      // Portraits are cropped into wider/square slots: keep the face (upper third) in frame.
      className={cn("object-cover object-[50%_25%]", className)}
    />
  );
}
