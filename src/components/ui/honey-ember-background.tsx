import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface HoneyEmberBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
}

/**
 * HoneyEmberBackground — Retuned from warm honey/amber to the portfolio's
 * signature luminous lavender, violet, and soft orchid color palette.
 */
const HoneyEmberBackground = forwardRef<
  HTMLDivElement,
  HoneyEmberBackgroundProps
>(({ children, className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-slot="honey-ember-background"
      className={cn("relative isolate overflow-x-hidden bg-[#FAF8FF]", className)}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -inset-6 -z-10 blur-xl"
      >
        <div className="absolute inset-0 bg-[#FAF8FF]" />

        <div className="absolute -top-[14%] -left-[6%] h-[70%] w-[70%] rounded-full bg-[#DDD6FE] opacity-75 blur-3xl" />

        <div className="absolute top-[8%] right-[-8%] h-[62%] w-[62%] rounded-full bg-[#C4B5FD] opacity-60 blur-3xl" />

        <div className="absolute bottom-[-22%] left-[12%] h-[66%] w-[66%] rounded-full bg-[#E9D5FF] opacity-58 blur-3xl" />

        <div className="absolute right-[20%] bottom-[-10%] h-[56%] w-[56%] rounded-full bg-[#F5D0FE] opacity-55 blur-3xl" />
      </div>

      {/* Architectural dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#7C3AED_1px,transparent_1px)] [background-size:26px_26px] opacity-[0.09] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_25%,#000_35%,transparent_100%)]"
      />

      {/* Fine micro-grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 [background-image:radial-gradient(circle_at_center,#1B1330_1px,transparent_1px)] [background-size:4px_4px] opacity-[0.022]"
      />

      {children}
    </div>
  );
});

HoneyEmberBackground.displayName = "HoneyEmberBackground";

export default HoneyEmberBackground;
export { HoneyEmberBackground };
