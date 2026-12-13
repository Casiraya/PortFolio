import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-violet-100 text-violet-700 uppercase tracking-wider",
        outline: "border border-violet-200/70 bg-violet-50 font-medium text-violet-700",
        glass: "bg-white/85 text-violet-700 backdrop-blur-sm",
        active: "bg-violet-600 text-white",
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

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
