"use client";

import { ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface VerifiedBadgeProps {
  className?: string;
  label?: string;
}

export function VerifiedBadge({ className, label = "Підтверджено" }: VerifiedBadgeProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 22, delay: 0.15 }}
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-sage/15 px-2.5 py-1 text-xs font-medium text-sage-deep",
        className,
      )}
    >
      <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.25} />
      {label}
    </motion.span>
  );
}
