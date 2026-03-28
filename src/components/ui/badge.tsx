import type { PropsWithChildren } from "react";

import { cn } from "@/utils/cn";

type BadgeProps = PropsWithChildren<{
  variant?: "default" | "accent" | "success" | "danger";
}>;

export function Badge({ children, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]",
        variant === "accent" && "bg-accent text-accent-foreground",
        variant === "success" && "bg-emerald-100 text-emerald-800",
        variant === "danger" && "bg-rose-100 text-rose-700",
        variant === "default" && "bg-muted text-muted-foreground"
      )}
    >
      {children}
    </span>
  );
}
