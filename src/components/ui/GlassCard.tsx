import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface Props extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  warm?: boolean;
}

export function GlassCard({ children, warm, className, ...rest }: Props) {
  return (
    <div
      className={cn(
        warm ? "glass-warm" : "glass",
        "rounded-3xl p-6 transition-all duration-500",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
