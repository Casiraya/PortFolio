import { useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

const ROUTE_META: Record<string, { code: string; label: string; accent: string }> = {
  "/": {
    code: "// 01",
    label: "Welcome",
    accent: "Kevin.Dev",
  },
  "/projects": {
    code: "// 02",
    label: "Deployed",
    accent: "Projects",
  },
  "/about": {
    code: "// 03",
    label: "About",
    accent: "Architecture",
  },
  "/blog": {
    code: "// 04",
    label: "Weekly",
    accent: "Reports",
  },
};

export interface PageTransitionProps {
  children: ReactNode;
}

/**
 * PageTransition — Renders a fast, glassmorphic lavender intro curtain
 * and smooth content entrance whenever a portfolio page opens or changes.
 * Automatically disabled when the user prefers reduced motion.
 */
export function PageTransition({ children }: PageTransitionProps) {
  const { pathname } = useLocation();
  const [transitionKey, setTransitionKey] = useState(0);
  const [showCurtain, setShowCurtain] = useState(false);

  const meta = ROUTE_META[pathname] ?? {
    code: "// 404",
    label: "Route",
    accent: "Not Found",
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setShowCurtain(false);
      return;
    }

    setTransitionKey((k) => k + 1);
    setShowCurtain(true);

    const timer = window.setTimeout(() => {
      setShowCurtain(false);
    }, 700);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      {showCurtain && (
        <div
          key={`curtain-${transitionKey}`}
          aria-hidden="true"
          className="page-curtain pointer-events-none fixed inset-0 z-[1400] flex flex-col items-center justify-center bg-[#FAF8FF]/94 backdrop-blur-xl"
        >
          {/* Soft Ambient Glow Behind Intro Title */}
          <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-br from-violet-300/50 via-purple-200/45 to-fuchsia-200/45 blur-3xl" />

          <div className="page-curtain-label relative flex flex-col items-center text-center">
            <span className="rounded-full border border-violet-200/80 bg-white/90 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-violet-700 shadow-sm shadow-violet-900/5">
              {meta.code} &bull; KEVIN.DEV
            </span>
            <div className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B1330] sm:text-5xl">
              {meta.label}{" "}
              <span className="font-serif font-normal italic text-violet-600">
                {meta.accent}
              </span>
            </div>
            <div className="mt-5 h-[2.5px] w-36 overflow-hidden rounded-full bg-violet-200/70">
              <div className="page-curtain-beam h-full w-full bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500" />
            </div>
          </div>

          {/* Crisp bottom edge highlight as curtain lifts */}
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-400/50 to-transparent" />
        </div>
      )}

      <div key={`page-${pathname}`} className="page-enter">
        {children}
      </div>
    </>
  );
}
