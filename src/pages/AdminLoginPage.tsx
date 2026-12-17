import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useAuth } from "@/context/AuthContext";
import { usePortfolio } from "@/context/PortfolioContext";

const INPUT_CLS =
  "w-full rounded-xl border border-violet-200/80 bg-[#FAF8FF] px-3.5 py-2.5 text-sm text-[#1B1330] placeholder-[#6E648A] transition-all duration-200 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-violet-400/20";

export function AdminLoginPage() {
  const { isAdmin, isReady, login } = useAuth();
  const { showToast } = usePortfolio();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.title = "Admin Login — Kevin Casiraya";
  }, []);

  if (isReady && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const res = await login(email, password, rememberMe);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || "Authentication failed.");
      return;
    }

    showToast("Signed in as Admin.");
    navigate("/admin", { replace: true });
  };

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-16">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B5275] transition-colors hover:text-violet-700"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>

        <SpotlightCard
          variant="featured"
          className="animate-card-in rounded-[2rem] border-violet-200/85 bg-white/95 p-7 shadow-xl shadow-violet-900/10 sm:p-9"
        >
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-violet-600 text-white shadow-lg shadow-violet-500/25">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <Badge className="px-3 py-1">// Owner Access</Badge>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#1B1330] sm:text-3xl">
              Admin{" "}
              <span className="font-serif font-normal italic text-violet-600">
                Sign In
              </span>
            </h1>
            <p className="mt-2 text-sm text-[#5B5275]">
              Authenticate to manage projects, weekly reports, and portfolio
              settings.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-2xl border border-red-200 bg-red-50/90 px-4 py-3 text-xs font-semibold text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-email"
                className="text-xs font-bold text-[#5B5275]"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={INPUT_CLS}
                placeholder="you@example.com"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="admin-password"
                className="text-xs font-bold text-[#5B5275]"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${INPUT_CLS} pr-10`}
                  placeholder="Enter admin password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#6E648A] transition-colors hover:bg-violet-100 hover:text-violet-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <label className="mt-1 inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#5B5275]">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded accent-violet-600"
              />
              Keep me signed in for 24 hours
            </label>

            <Button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full py-3"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              {submitting ? "Verifying..." : "Sign In to Admin Console"}
            </Button>
          </form>
        </SpotlightCard>
      </div>
    </div>
  );
}
