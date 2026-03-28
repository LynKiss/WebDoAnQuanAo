import type { InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  helperText?: string;
};

export function Checkbox({
  className,
  label,
  helperText,
  ...props
}: CheckboxProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-2xl px-3 py-2 transition hover:bg-muted">
      <input
        type="checkbox"
        className={cn("mt-1 h-4 w-4 rounded border-border", className)}
        {...props}
      />
      <span className="space-y-1">
        <span className="block text-sm font-medium text-foreground">{label}</span>
        {helperText ? (
          <span className="block text-xs text-muted-foreground">{helperText}</span>
        ) : null}
      </span>
    </label>
  );
}
