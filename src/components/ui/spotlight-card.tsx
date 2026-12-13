import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";

export type SpotlightCardElement = "div" | "article" | "aside" | "section" | "li";

export interface SpotlightCardProps extends HTMLAttributes<HTMLElement> {
  as?: SpotlightCardElement;
  children?: ReactNode;
  /** Inner radial glow color following the pointer */
  spotlightColor?: string;
  /** Secondary outer halo color for smoother lavender-orchid falloff */
  spotlightSecondaryColor?: string;
  /** Illuminated 1.5px border beam color */
  borderGlowColor?: string;
  /** Radius in pixels of the spotlight circle */
  spotlightSize?: number;
  /** Preset visual intensity tuned to the portfolio palette */
  variant?: "default" | "subtle" | "featured";
}

/**
 * SpotlightCard — Inspired by 21st.dev / @infiniterraetincelle (PrequelUI Animate),
 * adapted for the portfolio's light-violet glassmorphic design system.
 * Uses requestAnimationFrame lerp smoothing + CSS custom properties for 60fps
 * zero-rerender pointer tracking, dual inner/border radial illumination, and
 * reduced-motion accessibility support.
 */
const SpotlightCard = forwardRef<HTMLElement, SpotlightCardProps>(
  (
    {
      as: Component = "div",
      children,
      className,
      style,
      spotlightColor,
      spotlightSecondaryColor,
      borderGlowColor,
      spotlightSize,
      variant = "default",
      onMouseMove,
      onMouseEnter,
      onMouseLeave,
      ...props
    },
    forwardedRef
  ) => {
    const localRef = useRef<HTMLElement | null>(null);
    const rafRef = useRef<number | null>(null);
    const targetPos = useRef({ x: 0, y: 0 });
    const currentPos = useRef({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const setRefs = useCallback(
      (node: HTMLElement | null) => {
        localRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          (forwardedRef as { current: HTMLElement | null }).current = node;
        }
      },
      [forwardedRef]
    );

    const resolvedSize =
      spotlightSize ??
      (variant === "featured" ? 480 : variant === "subtle" ? 260 : 380);

    const resolvedPrimary =
      spotlightColor ??
      (variant === "featured"
        ? "rgba(139, 92, 246, 0.18)"
        : variant === "subtle"
          ? "rgba(139, 92, 246, 0.12)"
          : "rgba(139, 92, 246, 0.15)");

    const resolvedSecondary =
      spotlightSecondaryColor ??
      (variant === "featured"
        ? "rgba(217, 70, 239, 0.08)"
        : "rgba(192, 132, 252, 0.06)");

    const resolvedBorder =
      borderGlowColor ??
      (variant === "featured"
        ? "rgba(124, 58, 237, 0.72)"
        : variant === "subtle"
          ? "rgba(139, 92, 246, 0.55)"
          : "rgba(124, 58, 237, 0.65)");

    const tick = useCallback(() => {
      const el = localRef.current;
      if (!el) return;

      const dx = targetPos.current.x - currentPos.current.x;
      const dy = targetPos.current.y - currentPos.current.y;

      currentPos.current.x += dx * 0.24;
      currentPos.current.y += dy * 0.24;

      el.style.setProperty("--spotlight-x", `${currentPos.current.x.toFixed(1)}px`);
      el.style.setProperty("--spotlight-y", `${currentPos.current.y.toFixed(1)}px`);

      if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    }, []);

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) {
          window.cancelAnimationFrame(rafRef.current);
        }
      };
    }, []);

    const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
      const el = localRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        targetPos.current = { x, y };

        const prefersReduced =
          typeof window !== "undefined" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReduced) {
          currentPos.current = { x, y };
          el.style.setProperty("--spotlight-x", `${x.toFixed(1)}px`);
          el.style.setProperty("--spotlight-y", `${y.toFixed(1)}px`);
        } else if (rafRef.current === null) {
          rafRef.current = window.requestAnimationFrame(tick);
        }
      }
      onMouseMove?.(e);
    };

    const handleMouseEnter = (e: MouseEvent<HTMLElement>) => {
      const el = localRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        targetPos.current = { x, y };
        currentPos.current = { x, y };
        el.style.setProperty("--spotlight-x", `${x.toFixed(1)}px`);
        el.style.setProperty("--spotlight-y", `${y.toFixed(1)}px`);
      }
      setIsHovered(true);
      onMouseEnter?.(e);
    };

    const handleMouseLeave = (e: MouseEvent<HTMLElement>) => {
      setIsHovered(false);
      onMouseLeave?.(e);
    };

    return (
      <Component
        ref={setRefs as never}
        data-slot="spotlight-card"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={
          {
            "--spotlight-size": `${resolvedSize}px`,
            ...style,
          } as CSSProperties
        }
        className={cn(
          "relative isolate overflow-hidden rounded-3xl border border-violet-200/75 bg-white/92 shadow-sm shadow-violet-900/5 backdrop-blur-md transition-all duration-300 ease-out hover:border-violet-300/90 hover:shadow-xl hover:shadow-violet-500/12",
          className
        )}
        {...props}
      >
        {/* Top Specular Glass Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
        />

        {/* Ambient Inner Surface Spotlight (-z-10 paints above card bg, below children) */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500 ease-out",
            isHovered ? "opacity-100" : "opacity-0"
          )}
          style={{
            background: `radial-gradient(var(--spotlight-size) circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${resolvedPrimary}, ${resolvedSecondary} 45%, transparent 78%)`,
          }}
        />

        {/* Pointer-Tracking Illuminated 1.5px Border Ring */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-[1.5px] transition-opacity duration-300 ease-out",
            isHovered ? "opacity-100" : "opacity-0"
          )}
          style={{
            background: `radial-gradient(calc(var(--spotlight-size) * 0.72) circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), ${resolvedBorder}, rgba(217, 70, 239, 0.25) 45%, transparent 75%)`,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {children}
      </Component>
    );
  }
);

SpotlightCard.displayName = "SpotlightCard";

export default SpotlightCard;
export { SpotlightCard };
