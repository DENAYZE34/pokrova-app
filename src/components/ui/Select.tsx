import { type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hint?: string;
};

export function SelectField({ label, hint, className, children, ...props }: SelectFieldProps) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink">{label}</span>
      <select
        className={cn(
          "mt-2 h-12 w-full rounded-xl border border-line bg-white/80 px-4 text-[0.95rem] text-ink focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/20",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {hint ? <span className="mt-1.5 block text-xs text-ink-soft/70">{hint}</span> : null}
    </label>
  );
}
