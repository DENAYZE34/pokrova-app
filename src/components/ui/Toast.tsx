"use client";

/**
 * A single inline toast: slides in, sits for a moment, slides out. Used next
 * to the control it reports on (e.g. a message composer) rather than as a
 * fixed corner stack — Pokrova has no screen yet with enough concurrent
 * events to need a real stack (see tools/motion-brew/toast-stack.tsx for that
 * pattern if one is needed later).
 */

import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface ToastProps {
  message: string | null;
  tone?: "error" | "success";
}

export function Toast({ message, tone = "error" }: ToastProps) {
  return (
    <AnimatePresence mode="wait">
      {message ? (
        <motion.div
          key={message}
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "flex items-center gap-2 rounded-xl px-3 py-2 text-sm",
            tone === "error" ? "bg-clay/10 text-clay-deep" : "bg-sage/15 text-sage-deep",
          )}
        >
          {tone === "error" ? (
            <CircleAlert className="h-4 w-4 shrink-0" />
          ) : (
            <CheckCircle2 className="h-4 w-4 shrink-0" />
          )}
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
