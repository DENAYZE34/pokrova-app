"use client";

import { type ButtonHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart" | "onAnimationEnd" | "onAnimationIteration"
>;

// Premium = restraint: one garnet fill with a soft inner top highlight and a
// warm drop shadow, a hairline-bordered secondary, and two variants for the
// dark espresso sections. No glow, no gradients.
export const buttonVariants = cva(
  "group/button relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[0.01em] transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-clay text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_10px_28px_-12px_rgba(94,22,38,0.65)] hover:bg-clay-deep",
        secondary: "border border-ink/15 bg-white/60 text-ink backdrop-blur-sm hover:border-ink/35 hover:bg-white",
        ghost: "bg-transparent text-ink-soft hover:text-ink",
        light:
          "bg-cream text-espresso shadow-[0_10px_28px_-12px_rgba(0,0,0,0.6)] hover:bg-white",
        "outline-light": "border border-cream/35 bg-transparent text-cream hover:border-cream/70 hover:bg-cream/10",
      },
      size: {
        default: "h-12 px-7 text-[0.95rem]",
        sm: "h-10 px-5 text-sm",
        lg: "h-14 px-9 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

const SPRING = { type: "spring", stiffness: 420, damping: 28 } as const;

interface ButtonProps extends NativeButtonProps, VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, disabled, ...props }: ButtonProps) {
  return (
    <motion.button
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.97, y: 0 }}
      transition={SPRING}
      {...props}
    />
  );
}

const MotionLink = motion.create(Link);

interface ButtonLinkProps extends VariantProps<typeof buttonVariants> {
  href: string;
  children: ReactNode;
  className?: string;
}

/** A link styled as a button — never wrap <Button> in <Link> (button inside anchor is invalid). */
export function ButtonLink({ href, variant, size, className, children }: ButtonLinkProps) {
  return (
    <MotionLink
      href={href}
      className={cn(buttonVariants({ variant, size }), className)}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97, y: 0 }}
      transition={SPRING}
    >
      {children}
    </MotionLink>
  );
}
