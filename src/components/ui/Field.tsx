import { type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  label: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}

function FieldShell({ label, hint, className, children }: FieldShellProps) {
  return (
    <label className={cn("block", className)}>
      <span className="text-sm font-medium text-ink">{label}</span>
      {children}
      {hint ? <span className="mt-1.5 block text-xs text-ink-soft/70">{hint}</span> : null}
    </label>
  );
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  wrapperClassName?: string;
};

export function TextField({ label, hint, wrapperClassName, className, ...props }: TextFieldProps) {
  return (
    <FieldShell label={label} hint={hint} className={wrapperClassName}>
      <input
        className={cn(
          "mt-2 h-12 w-full rounded-xl border border-line bg-white/80 px-4 text-[0.95rem] text-ink placeholder:text-ink-soft/50 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/20",
          className,
        )}
        {...props}
      />
    </FieldShell>
  );
}

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  wrapperClassName?: string;
};

export function TextAreaField({
  label,
  hint,
  wrapperClassName,
  className,
  ...props
}: TextAreaFieldProps) {
  return (
    <FieldShell label={label} hint={hint} className={wrapperClassName}>
      <textarea
        className={cn(
          "mt-2 w-full resize-none rounded-xl border border-line bg-white/80 px-4 py-3 text-[0.95rem] text-ink placeholder:text-ink-soft/50 focus:border-clay focus:outline-none focus:ring-2 focus:ring-clay/20",
          className,
        )}
        {...props}
      />
    </FieldShell>
  );
}
