import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markOnly?: boolean;
}

/**
 * The mark is the client-supplied logo image (public/logo-mark.webp): an arc
 * sheltering a small flame, reading "Покрова" (Pokrova, the feast of the
 * Protective Veil) literally. Rendered as-is, undistorted — no redraw.
 */
export function Logo({ className, markOnly = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Image
        src="/pokrova-app/logo-mark-transparent.png"
        alt=""
        width={30}
        height={30}
        className="h-[30px] w-[30px] object-contain"
        aria-hidden="true"
      />
      {markOnly ? null : (
        <span className="font-display text-xl leading-none text-ink">Pokrova</span>
      )}
    </span>
  );
}
