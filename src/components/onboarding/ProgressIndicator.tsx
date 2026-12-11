"use client";

import { motion } from "motion/react";
import { ONBOARDING_STEPS } from "@/components/onboarding/types";

interface ProgressIndicatorProps {
  currentIndex: number;
}

export function ProgressIndicator({ currentIndex }: ProgressIndicatorProps) {
  return (
    <div className="flex items-center gap-2">
      {ONBOARDING_STEPS.map((step, index) => (
        <div key={step.id} className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
          <motion.div
            className="h-full rounded-full bg-clay"
            initial={false}
            animate={{ scaleX: index <= currentIndex ? 1 : 0 }}
            style={{ originX: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
      ))}
    </div>
  );
}
