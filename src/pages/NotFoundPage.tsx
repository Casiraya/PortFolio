import { useEffect } from "react";
import { Link } from "react-router-dom";

import { Badge } from "@/components/ui/badge";

export function NotFoundPage() {
  useEffect(() => {
    document.title = "404 — Page Not Found | Kevin Casiraya";
  }, []);

  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <Badge className="px-3.5 py-1">// Error 404</Badge>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B1330] sm:text-6xl">
        Route{" "}
        <span className="font-serif font-normal italic text-violet-600">
          not found.
        </span>
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[#5B5275]">
        The page you&apos;re looking for doesn&apos;t exist or may have been
        moved. Jump back to the portfolio below.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700"
        >
          Back to Home
        </Link>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-6 py-3 text-sm font-bold text-[#1B1330] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
        >
          View Projects
        </Link>
      </div>
    </section>
  );
}
