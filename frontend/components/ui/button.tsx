import React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "ghost" | "outline";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-blush-500 text-white shadow-lg shadow-blush-500/30 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blush-500/40",
  ghost:
    "bg-transparent border border-black/10 dark:border-white/10 text-ink-700 dark:text-ink-50 hover:border-blush-500 hover:-translate-y-0.5",
  outline:
    "bg-transparent border border-white/50 text-white hover:bg-white/10 hover:-translate-y-0.5",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-250",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";
