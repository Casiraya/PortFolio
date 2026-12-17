import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, type Location } from "react-router-dom";

const ROUTE_ORDER: Record<string, number> = {
  "/": 0,
  "/projects": 1,
  "/about": 2,
  "/blog": 3,
  "/admin/login": 4,
  "/admin": 5,
};

function getRouteIndex(pathname: string): number {
  return pathname in ROUTE_ORDER ? ROUTE_ORDER[pathname] : 4;
}

type SlideDirection = "forward" | "backward" | "initial";

export interface PageTransitionProps {
  renderRoute: (location: Location) => ReactNode;
}

/**
 * PageTransition — Directional Push / Slide Navigation.
 * Moving right along the navbar pushes the incoming page in from the right
 * while sliding the outgoing page out to the left; moving left reverses the
 * direction. Automatically respects prefers-reduced-motion.
 */
export function PageTransition({ renderRoute }: PageTransitionProps) {
  const location = useLocation();
  const [activeLocation, setActiveLocation] = useState<Location>(location);
  const [exitingLocation, setExitingLocation] = useState<Location | null>(null);
  const [direction, setDirection] = useState<SlideDirection>("initial");
  const [transitionId, setTransitionId] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Only animate when the actual page pathname changes (ignore #hash jumps)
    if (location.pathname === activeLocation.pathname) {
      setActiveLocation(location);
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setExitingLocation(null);
      setActiveLocation(location);
      setDirection("initial");
      return;
    }

    const prevIndex = getRouteIndex(activeLocation.pathname);
    const nextIndex = getRouteIndex(location.pathname);
    const nextDir: SlideDirection = nextIndex >= prevIndex ? "forward" : "backward";

    setExitingLocation(activeLocation);
    setActiveLocation(location);
    setDirection(nextDir);
    setTransitionId((id) => id + 1);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setExitingLocation(null);
      timerRef.current = null;
    }, 480);
  }, [location, activeLocation]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const enterClass =
    direction === "forward"
      ? "push-enter-forward"
      : direction === "backward"
        ? "push-enter-backward"
        : "push-enter-initial";

  const exitClass =
    direction === "forward" ? "push-exit-forward" : "push-exit-backward";

  return (
    <div className="relative w-full overflow-x-clip">
      {/* Subtle Directional Top Edge Beam During Push Transition */}
      {exitingLocation && (
        <div
          key={`beam-${transitionId}`}
          aria-hidden="true"
          className="push-edge-beam pointer-events-none fixed inset-x-0 top-0 z-[1400] h-[3px] bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500"
          style={{
            transformOrigin: direction === "forward" ? "left center" : "right center",
          }}
        />
      )}

      {/* Outgoing Page Layer (slides out simultaneously) */}
      {exitingLocation && (
        <div
          key={`exit-${exitingLocation.pathname}-${transitionId}`}
          aria-hidden="true"
          className={`${exitClass} pointer-events-none absolute inset-x-0 top-0 z-0`}
        >
          {renderRoute(exitingLocation)}
        </div>
      )}

      {/* Incoming Active Page Layer (pushes in smoothly) */}
      <div
        key={`enter-${activeLocation.pathname}-${transitionId}`}
        className={`${enterClass} relative z-10 w-full`}
      >
        {renderRoute(activeLocation)}
      </div>
    </div>
  );
}
