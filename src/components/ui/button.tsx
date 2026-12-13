import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-bold transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-violet-500 to-violet-600 text-white shadow-lg shadow-violet-500/25 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700 hover:shadow-xl hover:shadow-violet-500/35",
        dark:
          "bg-[#1B1330] text-white hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/30",
        outline:
          "border border-violet-200 bg-white text-[#1B1330] shadow-sm hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700",
        secondary:
          "border border-violet-200/80 bg-violet-50 text-violet-700 hover:border-violet-400 hover:bg-violet-100",
        destructive:
          "border border-violet-200/80 bg-violet-50 text-[#5B5275] hover:border-red-300 hover:bg-red-50 hover:text-red-600",
        ghost:
          "text-[#5B5275] hover:bg-white/70 hover:text-violet-700",
      },
      size: {
        default: "px-6 py-3",
        sm: "px-4 py-1.5 text-xs",
        lg: "px-7 py-3.5 text-base",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
