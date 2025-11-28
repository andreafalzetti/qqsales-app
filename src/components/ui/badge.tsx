import * as React from "react";

import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "glow";
}

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.1em]",
        variant === "default" && "bg-white/10 text-foreground",
        variant === "outline" && "border border-border/60 text-foreground",
        variant === "glow" &&
          "border border-transparent bg-gradient-to-r from-[#4f46e5]/30 via-[#22d3ee]/25 to-[#14b8a6]/30 text-foreground shadow-[0_0_24px_-12px_rgba(34,211,238,0.8)]",
        className,
      )}
      {...props}
    />
  );
}

Badge.displayName = "Badge";
