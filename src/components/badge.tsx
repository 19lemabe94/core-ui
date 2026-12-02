import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-[var(--radius-sm)] px-2 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]",
        outline:
          "border border-[var(--border-subtle)] text-[var(--text-secondary)]",
        success:
          "bg-[var(--status-success-bg)] text-[var(--status-success)]",
        warning:
          "bg-[var(--status-warning-bg)] text-[var(--status-warning)]",
        danger:
          "bg-[var(--status-danger-bg)] text-[var(--status-danger)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}