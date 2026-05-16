import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "ghost" | "warm";
  size?: "sm" | "md" | "lg" | "xl";
}

export const GlowButton = forwardRef<HTMLButtonElement, Props>(
  ({ children, variant = "primary", size = "md", className, ...rest }, ref) => {
    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
      xl: "px-12 py-6 text-2xl",
    };
    const variants = {
      primary:
        "bg-gradient-to-br from-[color:var(--pink-soft)] to-[color:var(--lavender)] text-[color:var(--night)] hover:shadow-[0_0_60px_oklch(0.85_0.12_320/0.7)]",
      warm:
        "bg-gradient-to-br from-[color:var(--cream)] to-[color:var(--moon)] text-[color:var(--night)] hover:shadow-[0_0_60px_oklch(0.92_0.10_85/0.7)]",
      ghost:
        "glass text-[color:var(--warm-white)] hover:bg-white/15",
    };
    return (
      <button
        ref={ref}
        className={cn(
          "rounded-full font-medium tracking-wide transition-all duration-500 hover:scale-105 active:scale-95",
          "backdrop-blur-md border border-white/20",
          sizes[size],
          variants[variant],
          className,
        )}
        {...rest}
      >
        {children}
      </button>
    );
  },
);
GlowButton.displayName = "GlowButton";
