import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Download, Menu, ShieldCheck, X } from "lucide-react";

import { HoneyEmberBackground } from "@/components/ui/honey-ember-background";
import { useAuth } from "@/context/AuthContext";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Reports" },
];

export function Layout({ children }: { children: ReactNode }) {
  const { isAdmin } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Hidden Admin shortcut: Ctrl + Shift + V (Cmd + Shift + V on macOS)
  useEffect(() => {
    const handleAdminShortcut = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || !e.shiftKey) return;
      if (e.key.toLowerCase() !== "v") return;

      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if (isEditable) return;

      e.preventDefault();
      navigate(isAdmin ? "/admin" : "/admin/login");
    };

    window.addEventListener("keydown", handleAdminShortcut);
    return () => window.removeEventListener("keydown", handleAdminShortcut);
  }, [isAdmin, navigate]);

  useEffect(() => {
    setMobileOpen(false);
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      setScrollPct(pct);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("keydown", handleKeyDown);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [location.pathname]);

  return (
    <HoneyEmberBackground className="flex min-h-screen flex-col font-sans text-[#1B1330] antialiased selection:bg-violet-200 selection:text-violet-900">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        aria-hidden="true"
        className="scroll-progress"
        style={{ width: `${scrollPct.toFixed(1)}%` }}
      />

      {/* Floating Glassmorphic Navbar */}
      <header className="sticky top-4 z-50 mb-8 px-4 sm:px-6">
        <div
          className={`navbar-shell mx-auto max-w-6xl rounded-full border border-violet-200/70 bg-white/80 px-4 py-2.5 shadow-sm shadow-violet-900/5 backdrop-blur-xl transition-all duration-300 ${
            scrolled ? "scrolled" : ""
          }`}
        >
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 pl-2 text-base font-extrabold tracking-tight text-[#1B1330] transition-colors hover:text-violet-700"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 shadow-[0_0_12px_rgba(139,92,246,0.6)]" />
              <span>KEVIN.DEV</span>
            </Link>

            <nav
              className="hidden items-center gap-1 rounded-full border border-violet-200/60 bg-violet-50/90 p-1 md:flex"
              aria-label="Primary"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    isActive
                      ? "rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-violet-600 shadow-sm shadow-violet-900/5 transition-all"
                      : "rounded-full px-4 py-1.5 text-sm font-semibold text-[#5B5275] transition-all hover:bg-white/70 hover:text-violet-700"
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {isAdmin && (
                <Link
                  to="/admin"
                  className="hidden items-center gap-1.5 rounded-full border border-violet-300 bg-violet-100/90 px-3.5 py-2 text-xs font-bold text-violet-700 transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-600 hover:text-white sm:inline-flex"
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Admin
                </Link>
              )}
              <a
                href="/assets/docs/resume.pdf"
                download="Kevin_Casiraya_Resume.pdf"
                className="hidden items-center gap-1.5 rounded-full bg-[#1B1330] px-4 py-2 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-500/30 sm:inline-flex"
              >
                Resume
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                aria-label="Toggle navigation"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((prev) => !prev)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-violet-200/80 bg-violet-50 text-[#1B1330] transition-colors hover:bg-violet-100 md:hidden"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Menu className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Nav Dropdown */}
          {mobileOpen && (
            <div className="mt-3 flex flex-col gap-2 border-t border-violet-100 pt-3 md:hidden">
              <div className="flex flex-wrap justify-center gap-1.5">
                {NAV_ITEMS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      isActive
                        ? "rounded-full bg-violet-600 px-4 py-1.5 text-xs font-bold text-white"
                        : "rounded-full bg-violet-50 px-4 py-1.5 text-xs font-semibold text-[#5B5275]"
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="mx-auto mt-1 flex flex-wrap items-center justify-center gap-2">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-4 py-2 text-xs font-bold text-violet-700"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    Admin Console
                  </Link>
                )}
                <a
                  href="/assets/docs/resume.pdf"
                  download="Kevin_Casiraya_Resume.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1B1330] px-4 py-2 text-xs font-bold text-white"
                >
                  Download Resume
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      <main id="main-content" className="relative flex-1 overflow-x-clip">
        {children}
      </main>

      <footer className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-violet-200/70 py-8 text-sm text-[#6E648A]">
          <div>&copy; 2026 Kevin Casiraya. Crafted with clean logic.</div>
          <div className="flex flex-wrap gap-6 font-semibold text-[#5B5275]">
            <Link to="/" className="transition-colors hover:text-violet-600">
              Home
            </Link>
            <Link to="/projects" className="transition-colors hover:text-violet-600">
              Projects
            </Link>
            <Link to="/about" className="transition-colors hover:text-violet-600">
              About
            </Link>
            <Link to="/blog" className="transition-colors hover:text-violet-600">
              Reports
            </Link>
            <a
              href="/assets/docs/resume.pdf"
              download="Kevin_Casiraya_Resume.pdf"
              className="transition-colors hover:text-violet-600"
            >
              Resume
            </a>
          </div>
        </div>
      </footer>
    </HoneyEmberBackground>
  );
}
