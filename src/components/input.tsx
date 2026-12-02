import * as React from "react";
import { cn } from "../lib/cn";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "flex h-9 w-full rounded-[var(--radius-md)] border bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
          error
            ? "border-[var(--status-danger)] focus-visible:ring-[var(--status-danger)]"
            : "border-[var(--border-subtle)] focus-visible:border-[var(--border-strong)] focus-visible:ring-[var(--border-subtle)]",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";