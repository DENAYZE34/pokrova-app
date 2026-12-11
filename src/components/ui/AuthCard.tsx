import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AuthCardProps {
  children: ReactNode;
  className?: string;
}

export function AuthCard({ children, className }: AuthCardProps) {
  return (
    <div
      className={cn(
        "rounded-[28px] border border-white/60 bg-white/80 p-8 shadow-[0_40px_90px_-40px_rgba(43,36,32,0.35)] backdrop-blur-xl sm:p-10",
        className,
      )}
    >
      {children}
    </div>
  );
}
