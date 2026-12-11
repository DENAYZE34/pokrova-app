"use client";

/**
 * Primary CTA button that leans toward the cursor on a spring and carries a
 * soft spotlight, so the one action we want chosen on a screen reads as
 * deliberate instead of another flat template button.
 *
 * Adapted from Motion Brew's Magnetic button (tools/motion-brew/magnetic-button.tsx,
 * MIT, Md Eftakher) — technique kept (spring motion values, pointer-driven pull),
 * palette and sizing swapped for Pokrova's clay/cream theme.
 */

import {
  forwardRef,
  type ReactNode,
} from "react";
import {
  type HTMLMotionProps,
  motion,
  type SpringOptions,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cn } from "@/lib/utils";

const SPRING: SpringOptions = { stiffness: 400, damping: 25, mass: 0.6 };
const STRENGTH = 0.25;
const LABEL_STRENGTH = 0.12;

const SIZES = {
  default: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
} as const;

type MagneticButtonProps = Omit<
  HTMLMotionProps<"button">,
  "children" | "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
> & {
  children?: ReactNode;
  size?: keyof typeof SIZES;
};

export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  function MagneticButton({ children, className, size = "default", onPointerMove, onPointerLeave, ...props }, ref) {
    const reduceMotion = useReducedMotion();

    const dx = useMotionValue(0);
    const dy = useMotionValue(0);
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const glow = useSpring(0, { stiffness: 300, damping: 30 });

    const x = useSpring(useTransform(dx, (v) => v * STRENGTH), SPRING);
    const y = useSpring(useTransform(dy, (v) => v * STRENGTH), SPRING);
    const labelX = useSpring(useTransform(dx, (v) => v * LABEL_STRENGTH), SPRING);
    const labelY = useSpring(useTransform(dy, (v) => v * LABEL_STRENGTH), SPRING);

    const background = useMotionTemplate`radial-gradient(120px circle at ${px}px ${py}px, rgba(255,255,255,0.3), transparent 70%)`;

    function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
      onPointerMove?.(event);
      if (reduceMotion || event.pointerType !== "mouse") return;
      const rect = event.currentTarget.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      dx.set(localX - rect.width / 2);
      dy.set(localY - rect.height / 2);
      px.set(localX);
      py.set(localY);
      glow.set(1);
    }

    function handlePointerLeave(event: React.PointerEvent<HTMLButtonElement>) {
      onPointerLeave?.(event);
      dx.set(0);
      dy.set(0);
      glow.set(0);
    }

    return (
      <motion.button
        ref={ref}
        type="button"
        style={{ x, y }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
        transition={SPRING}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "relative isolate inline-flex cursor-pointer select-none items-center justify-center gap-2 overflow-hidden rounded-full font-medium",
          "bg-clay text-cream shadow-[0_8px_24px_-8px_rgba(161,78,44,0.55)] hover:bg-clay-deep",
          "outline-none focus-visible:ring-2 focus-visible:ring-clay/40",
          "disabled:pointer-events-none disabled:opacity-50",
          SIZES[size],
          className,
        )}
        {...props}
      >
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 mix-blend-soft-light"
          style={{ background, opacity: glow }}
        />
        <motion.span
          className="relative inline-flex items-center gap-2"
          style={{ x: labelX, y: labelY }}
        >
          {children}
        </motion.span>
      </motion.button>
    );
  },
);
