import type { SelectHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "focus-ring h-11 w-full rounded-full border border-border bg-surface px-4 text-sm text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
