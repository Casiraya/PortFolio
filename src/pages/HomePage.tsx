import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Copy,
  Database,
  FileCode2,
  GraduationCap,
  Mail,
  MapPin,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { usePortfolio } from "@/context/PortfolioContext";
import { PREVIEW_GRADIENTS, safeUrl } from "@/data/portfolioData";

const CORE_STACK = [
  { name: "PHP 8", sub: "MVC & SMTP", icon: ServerIcon },
  { name: "Python", sub: "Django & NLP", icon: Terminal },
  { name: "Kotlin", sub: "Native Android", icon: Smartphone },
  { name: "JavaScript", sub: "ES6+ & Node.js", icon: FileCode2 },
  { name: "MySQL & SQL", sub: "DDL / Architecture", icon: Database },
  { name: "HTML5 & CSS3", sub: "Responsive UI", icon: Code2 },
];

function ServerIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="12" rx="10" ry="6" />
      <path d="M7.5 14l1-4.5h1.8a1.2 1.2 0 0 1 0 2.4H8.2" />
      <path d="M13.5 14l1-4.5h1.8a1.2 1.2 0 0 1 0 2.4h-2.1" />
    </svg>
  );
}

export function HomePage() {
  const { projects, copyEmail } = usePortfolio();
  const featuredProjects = projects.slice(0, 3);

  useEffect(() => {
    document.title = "Kevin Casiraya — Full-Stack & Mobile Developer";
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="animate-card-in lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-violet-200/80 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#5B5275] shadow-sm shadow-violet-900/5 backdrop-blur-sm">
                <span className="pulse-ring relative h-2 w-2 rounded-full bg-emerald-500" />
                <span>Available for Work</span>
                <span className="text-violet-300">&bull;</span>
                <span>Zamboanga City</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-[#1B1330] sm:text-6xl lg:text-[4.25rem]">
                Crafting{" "}
                <span className="font-serif font-normal italic text-violet-600">
                  scalable
                </span>{" "}
                web &amp; mobile experiences.
              </h1>

              <p className="mt-5 flex flex-wrap items-center gap-2 text-lg font-bold text-violet-600">
                <span>Kevin Casiraya</span>
                <span className="text-violet-300">&mdash;</span>
                <span>Full-Stack &amp; Mobile Developer</span>
              </p>

              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#5B5275] sm:text-lg">
                Building scalable, secure, and native digital products &mdash;
                from relational databases and PHP/Django backends to crisp
                Kotlin Android experiences.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700 hover:shadow-xl hover:shadow-violet-500/35"
                >
                  Explore Projects
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/90 px-6 py-3.5 text-sm font-bold text-[#1B1330] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
                >
                  Let&apos;s Talk
                </a>
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-violet-200/70 pt-6">
                <div>
                  <strong className="block text-2xl font-extrabold tracking-tight text-[#1B1330]">
                    {projects.length}+
                  </strong>
                  <span className="text-xs font-medium text-[#6E648A]">
                    Deployed Builds
                  </span>
                </div>
                <div>
                  <strong className="block text-2xl font-extrabold tracking-tight text-[#1B1330]">
                    6+
                  </strong>
                  <span className="text-xs font-medium text-[#6E648A]">
                    Core Languages
                  </span>
                </div>
                <div>
                  <strong className="block pt-1 text-base font-extrabold tracking-tight text-violet-700">
                    Executing Logic.
                  </strong>
                  <span className="text-xs font-medium text-[#6E648A]">
                    Engineering Motto
                  </span>
                </div>
              </div>
            </div>

            {/* PROFILE SHOWCASE CARD */}
            <div
              className="animate-card-in mx-auto w-full max-w-md lg:col-span-5"
              style={{ animationDelay: "110ms" }}
            >
              <SpotlightCard
                variant="featured"
                className="rounded-[2rem] border-violet-200/85 bg-white/95 p-6 shadow-xl shadow-violet-900/10 duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-violet-500/15"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-br from-violet-100/85 via-purple-200/65 to-violet-50/80" />

                <div className="relative z-10 flex flex-col items-center pt-5 text-center">
                  <div className="mb-4 h-36 w-36 rounded-full bg-gradient-to-br from-violet-300 to-violet-600 p-1 shadow-lg shadow-violet-500/25">
                    <img
                      src="/assets/img/profile.jpg"
                      alt="Kevin Casiraya profile photo"
                      className="h-full w-full rounded-full border-4 border-white bg-violet-100 object-cover object-[50%_20%]"
                    />
                  </div>

                  <h2 className="text-2xl font-extrabold tracking-tight text-[#1B1330]">
                    Kevin Casiraya
                  </h2>
                  <p className="mt-0.5 text-sm font-semibold text-violet-600">
                    Full-Stack &amp; Mobile Developer
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#6E648A]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zamboanga City</span>
                  </p>

                  <div className="my-5 flex flex-wrap justify-center gap-1.5">
                    <Badge variant="outline">PHP / MySQL</Badge>
                    <Badge variant="outline">Python / Django</Badge>
                    <Badge variant="outline">Kotlin / Android</Badge>
                  </div>

                  <div className="flex w-full items-center justify-center gap-2.5 border-t border-violet-100 pt-4">
                    <a
                      href="https://github.com/Casiraya"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      title="GitHub"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-200/80 bg-violet-50 text-[#5B5275] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        />
                      </svg>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/ralph-kevin-casiraya-9ba5773a7"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      title="LinkedIn"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-200/80 bg-violet-50 text-[#5B5275] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                      </svg>
                    </a>
                    <a
                      href="mailto:ralph123kevin@gmail.com?subject=Reaching%20out%20from%20your%20Portfolio"
                      aria-label="Send email"
                      title="Email"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-violet-200/80 bg-violet-50 text-[#5B5275] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>

              <div className="animate-bob mx-auto mt-4 flex w-max items-center gap-3 rounded-2xl border border-violet-200/80 bg-white/95 px-4 py-2.5 shadow-md shadow-violet-900/5 backdrop-blur-sm">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-violet-200 font-mono text-xs font-extrabold text-violet-700">
                  &lt;/&gt;
                </div>
                <div>
                  <strong className="block text-xs font-extrabold text-[#1B1330]">
                    Full-Stack Ready
                  </strong>
                  <span className="text-[11px] font-medium text-[#6E648A]">
                    Web &bull; Mobile &bull; AI/NLP
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLED LANGUAGES CARD CONTAINER */}
      <section className="py-8 sm:py-12" aria-label="Skilled languages and technologies">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SpotlightCard
            spotlightSize={520}
            className="animate-card-in rounded-[2rem] border-violet-200/80 bg-white/90 p-6 shadow-lg shadow-violet-900/5 sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-violet-100 pb-5">
              <div>
                <Badge>// Core Stack</Badge>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#1B1330]">
                  Languages &amp; Technologies
                </h2>
              </div>
              <Badge variant="outline" className="px-3.5 py-1.5">
                6 Core Languages
              </Badge>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CORE_STACK.map((tech) => {
                const Icon = tech.icon;
                return (
                  <SpotlightCard
                    key={tech.name}
                    variant="subtle"
                    spotlightSize={230}
                    className="group flex items-center gap-3.5 rounded-2xl border-violet-200/70 bg-violet-50/70 p-4 shadow-none hover:-translate-y-1 hover:bg-white/95 hover:shadow-lg hover:shadow-violet-500/10"
                  >
                    <span
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-violet-200 text-violet-700 transition-all duration-300 group-hover:scale-105 group-hover:from-violet-500 group-hover:to-violet-600 group-hover:text-white"
                      aria-hidden="true"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <strong className="block text-sm font-bold text-[#1B1330]">
                        {tech.name}
                      </strong>
                      <span className="font-mono text-xs font-medium text-violet-600">
                        {tech.sub}
                      </span>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* SELECTED WORKS / ACTIVE BUILDS */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge className="px-3.5 py-1">// Active Builds</Badge>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B1330] sm:text-4xl">
                Selected{" "}
                <span className="font-serif font-normal italic text-violet-600">
                  works
                </span>{" "}
                &amp; systems
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/90 px-5 py-2.5 text-sm font-bold text-[#1B1330] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => {
              const grad = PREVIEW_GRADIENTS[(project.variant ?? idx) % PREVIEW_GRADIENTS.length];
              const url = safeUrl(project.url);
              return (
                <SpotlightCard
                  as="article"
                  key={project.id}
                  style={{ animationDelay: `${idx * 75}ms` }}
                  className="animate-card-in group flex flex-col hover:-translate-y-1.5"
                >
                  <div
                    className={`flex h-44 flex-col justify-between bg-gradient-to-br ${grad} p-6`}
                  >
                    <Badge variant="glass" className="self-start">
                      {project.badge}
                    </Badge>
                    <div className="text-4xl font-extrabold tracking-tighter text-violet-900/20 transition-all duration-500 group-hover:translate-x-2 group-hover:text-violet-900/35">
                      {project.mockup}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-2.5 flex items-center justify-between gap-3">
                      <h3 className="text-xl font-extrabold tracking-tight text-[#1B1330]">
                        {project.title}
                      </h3>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} source code`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-200/70 bg-violet-50 text-violet-600 transition-all duration-300 group-hover:rotate-45 group-hover:border-violet-600 group-hover:bg-violet-600 group-hover:text-white"
                      >
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="mb-5 text-sm leading-relaxed text-[#5B5275]">
                      {project.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge className="px-3.5 py-1">// Core Capabilities</Badge>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B1330] sm:text-4xl">
                How I{" "}
                <span className="font-serif font-normal italic text-violet-600">
                  architect
                </span>{" "}
                solutions
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/90 px-5 py-2.5 text-sm font-bold text-[#1B1330] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              More About Me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <SpotlightCard className="group p-7 hover:-translate-y-1.5">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-violet-200 text-violet-700 transition-all duration-300 group-hover:scale-105 group-hover:from-violet-500 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-violet-500/25">
                <Database className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[#1B1330]">
                Full-Stack &amp; Databases
              </h3>
              <p className="text-sm leading-relaxed text-[#5B5275]">
                Engineering secure PHP MVC backends, relational MySQL schemas,
                optimized queries, and live SMTP/OTP authentication pipelines.
              </p>
            </SpotlightCard>

            <SpotlightCard className="group p-7 hover:-translate-y-1.5">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-violet-200 text-violet-700 transition-all duration-300 group-hover:scale-105 group-hover:from-violet-500 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-violet-500/25">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[#1B1330]">
                Native Android Apps
              </h3>
              <p className="text-sm leading-relaxed text-[#5B5275]">
                Designing responsive, intuitive mobile experiences in Android
                Studio with Kotlin, structured navigation, and crisp XML
                layouts.
              </p>
            </SpotlightCard>

            <SpotlightCard className="group p-7 hover:-translate-y-1.5">
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-violet-200 text-violet-700 transition-all duration-300 group-hover:scale-105 group-hover:from-violet-500 group-hover:to-violet-600 group-hover:text-white group-hover:shadow-md group-hover:shadow-violet-500/25">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-lg font-extrabold tracking-tight text-[#1B1330]">
                Python, Django &amp; NLP
              </h3>
              <p className="text-sm leading-relaxed text-[#5B5275]">
                Integrating machine learning pipelines, Pandas data
                preprocessing, and predictive NLP models into production-ready
                web apps.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL BACKGROUND */}
      <section className="py-12" aria-label="Educational background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge className="px-3.5 py-1">// Educational Background</Badge>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1B1330] sm:text-4xl">
                Academic{" "}
                <span className="font-serif font-normal italic text-violet-600">
                  foundation
                </span>{" "}
                &amp; coursework
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/90 px-5 py-2.5 text-sm font-bold text-[#1B1330] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              Full Academic Profile
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <SpotlightCard
            variant="featured"
            spotlightSize={520}
            className="rounded-[2rem] border-violet-200/80 bg-white/92 p-6 shadow-lg shadow-violet-900/5 sm:p-9"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* University Identity & Official Seal */}
              <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-center sm:text-left lg:col-span-6">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-violet-200/80 bg-white p-2 shadow-md shadow-violet-900/10 ring-4 ring-violet-100/70 sm:h-28 sm:w-28">
                  <img
                    src="/assets/img/wmsu-logo.png"
                    alt="Western Mindanao State University official seal"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1 font-mono text-[11px] font-semibold text-violet-700">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Undergraduate Scholar</span>
                  </div>
                  <h3 className="mt-2.5 text-xl font-extrabold tracking-tight text-[#1B1330] sm:text-2xl">
                    Western Mindanao State University
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#6E648A] sm:text-sm">
                    <MapPin className="h-3.5 w-3.5 text-violet-500" aria-hidden="true" />
                    <span>Zamboanga City &bull; Est. 1904</span>
                  </p>
                </div>
              </div>

              {/* Courses Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                <SpotlightCard
                  variant="subtle"
                  spotlightSize={220}
                  className="group rounded-2xl border-violet-200/70 bg-violet-50/70 p-5 shadow-none hover:-translate-y-0.5 hover:bg-white/95"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-violet-200 text-violet-700 transition-all duration-300 group-hover:from-violet-500 group-hover:to-violet-600 group-hover:text-white">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600">
                    Course 01
                  </span>
                  <h4 className="mt-1 text-base font-extrabold text-[#1B1330]">
                    App Development
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5B5275]">
                    Native Android development with Kotlin, Android Studio, XML
                    UI architecture, and mobile user experience.
                  </p>
                </SpotlightCard>

                <SpotlightCard
                  variant="subtle"
                  spotlightSize={220}
                  className="group rounded-2xl border-violet-200/70 bg-violet-50/70 p-5 shadow-none hover:-translate-y-0.5 hover:bg-white/95"
                >
                  <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-100 to-violet-200 text-violet-700 transition-all duration-300 group-hover:from-violet-500 group-hover:to-violet-600 group-hover:text-white">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-600">
                    Course 02
                  </span>
                  <h4 className="mt-1 text-base font-extrabold text-[#1B1330]">
                    Computer Science
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5B5275]">
                    Computer architecture, relational database management
                    systems, algorithms, and software engineering principles.
                  </p>
                </SpotlightCard>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* CONTACT CTA SECTION */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <SpotlightCard
          variant="featured"
          spotlightSize={560}
          spotlightColor="rgba(255, 255, 255, 0.58)"
          spotlightSecondaryColor="rgba(168, 85, 247, 0.14)"
          className="rounded-[2rem] border-violet-200/90 bg-gradient-to-br from-violet-100/85 via-purple-200/65 to-fuchsia-100/85 px-6 py-14 text-center shadow-lg shadow-violet-900/5 sm:px-12"
        >
          <Badge variant="glass" className="px-3.5 py-1 uppercase tracking-wider">
            // Initiate Contact
          </Badge>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-[#1B1330] sm:text-5xl">
            Have a project in mind? Let&apos;s build something{" "}
            <span className="font-serif font-normal italic text-violet-700">
              remarkable.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-[#5B5275]">
            Open for collaborations, internships, and full-stack or mobile
            engineering opportunities.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:ralph123kevin@gmail.com?subject=Reaching%20out%20from%20your%20Portfolio"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:from-violet-600 hover:to-violet-700"
            >
              Send an Email
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={() => copyEmail("ralph123kevin@gmail.com")}
              className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-5 py-3.5 text-sm font-bold text-[#1B1330] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              <Copy className="h-4 w-4 text-violet-600" aria-hidden="true" />
              Copy Email
            </button>
            <a
              href="https://github.com/Casiraya"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-violet-200 bg-white px-6 py-3.5 text-sm font-bold text-[#1B1330] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ralph-kevin-casiraya-9ba5773a7"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-violet-200 bg-white px-6 py-3.5 text-sm font-bold text-[#1B1330] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-50 hover:text-violet-700"
            >
              LinkedIn
            </a>
          </div>
        </SpotlightCard>
      </section>
    </>
  );
}
