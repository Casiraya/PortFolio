import { useEffect } from "react";
import { Code2, Database, GraduationCap, MapPin, Smartphone, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/ui/spotlight-card";

export function AboutPage() {
  useEffect(() => {
    document.title = "About — Kevin Casiraya";
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="animate-card-in mx-auto max-w-3xl py-8 text-center sm:py-12">
        <Badge className="px-3.5 py-1">// About Me</Badge>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1B1330] sm:text-5xl">
          Driven by{" "}
          <span className="font-serif font-normal italic text-violet-600">
            clean logic
          </span>{" "}
          &amp; thoughtful architecture.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5B5275] sm:text-lg">
          A closer look at my background, academic foundation, and technical
          directives.
        </p>
      </section>

      <section className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <SpotlightCard
          as="article"
          variant="featured"
          className="animate-card-in flex flex-col justify-center p-8 hover:-translate-y-1 lg:col-span-8"
        >
          <div className="mb-5 inline-flex w-max items-center gap-2.5 rounded-full border border-violet-200/80 bg-violet-50/70 px-3.5 py-1.5 text-xs font-semibold text-[#5B5275]">
            <span className="pulse-ring relative h-2 w-2 rounded-full bg-emerald-500" />
            <span>Available for Work</span>
            <span className="text-violet-300">&bull;</span>
            <span>Zamboanga City</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1B1330]">
            Kevin Casiraya
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5B5275]">
            I am a Full-Stack Web and Native Mobile Developer based in Zamboanga
            City. I specialize in building scalable, secure, and intuitive
            systems from the ground up. Whether I&apos;m structuring relational
            databases with precise DDL commands, writing clean Kotlin
            architecture for Android devices, or deploying Django-based machine
            learning models, my focus is always on executing clean, efficient
            logic.
          </p>
        </SpotlightCard>

        <SpotlightCard
          as="aside"
          style={{ animationDelay: "90ms" }}
          className="animate-card-in flex flex-col items-center justify-center bg-gradient-to-br from-white/95 to-violet-50/85 p-8 text-center hover:-translate-y-1 lg:col-span-4"
        >
          <div className="mb-4 h-36 w-36 rounded-full bg-gradient-to-br from-violet-300 to-violet-600 p-1 shadow-lg shadow-violet-500/25">
            <img
              src="/assets/img/profile.jpg"
              alt="Kevin Casiraya profile photo"
              className="h-full w-full rounded-full border-4 border-white bg-violet-100 object-cover object-[50%_20%]"
            />
          </div>
          <h3 className="text-xl font-extrabold tracking-tight text-[#1B1330]">
            Kevin Casiraya
          </h3>
          <p className="mt-1 text-sm font-semibold text-violet-600">
            Full-Stack &amp; Mobile Developer
          </p>
        </SpotlightCard>

        <SpotlightCard
          as="article"
          style={{ animationDelay: "140ms" }}
          className="animate-card-in p-8 hover:-translate-y-1 lg:col-span-5"
        >
          <Badge>// Educational Background</Badge>

          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-violet-200/80 bg-white p-1.5 shadow-sm ring-2 ring-violet-100">
              <img
                src="/assets/img/wmsu-logo.png"
                alt="Western Mindanao State University official seal"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <h3 className="text-lg font-extrabold leading-snug text-[#1B1330]">
                Western Mindanao State University
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-violet-600">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Undergraduate Scholar</span>
              </p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#6E648A]">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                <span>Zamboanga City</span>
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1 font-mono text-xs font-semibold text-violet-700">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              App Development
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200/80 bg-violet-50 px-3 py-1 font-mono text-xs font-semibold text-violet-700">
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
              Computer Science
            </span>
          </div>

          <div className="mt-5 border-l-2 border-violet-400 pl-4">
            <p className="text-sm leading-relaxed text-[#5B5275]">
              Advancing my technical foundation across{" "}
              <strong className="font-semibold text-[#1B1330]">
                App Development
              </strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#1B1330]">
                Computer Science
              </strong>
              —focusing on native mobile architecture, computer systems
              (ECC/SRAM), relational database management, and ethical software
              engineering.
            </p>
          </div>
        </SpotlightCard>

        <SpotlightCard
          as="article"
          style={{ animationDelay: "190ms" }}
          className="animate-card-in p-8 hover:-translate-y-1 lg:col-span-7"
        >
          <Badge>// Current Directives</Badge>
          <ul className="mt-5 flex flex-col gap-3.5">
            <SpotlightCard
              as="li"
              variant="subtle"
              spotlightSize={240}
              className="group flex items-start gap-4 rounded-2xl border-violet-200/60 bg-violet-50/70 p-4 shadow-none hover:bg-white/95"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-white text-violet-700 transition-colors duration-200 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white">
                <Database className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-sm font-bold text-[#1B1330]">
                  Advanced Relational Data
                </strong>
                <p className="mt-0.5 text-sm text-[#5B5275]">
                  Optimizing controller logic and secure DDL queries
                  (MySQL/PHP).
                </p>
              </div>
            </SpotlightCard>
            <SpotlightCard
              as="li"
              variant="subtle"
              spotlightSize={240}
              className="group flex items-start gap-4 rounded-2xl border-violet-200/60 bg-violet-50/70 p-4 shadow-none hover:bg-white/95"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-white text-violet-700 transition-colors duration-200 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-sm font-bold text-[#1B1330]">
                  Machine Learning &amp; NLP
                </strong>
                <p className="mt-0.5 text-sm text-[#5B5275]">
                  Evaluating predictive models using Python, Pandas, and Django.
                </p>
              </div>
            </SpotlightCard>
            <SpotlightCard
              as="li"
              variant="subtle"
              spotlightSize={240}
              className="group flex items-start gap-4 rounded-2xl border-violet-200/60 bg-violet-50/70 p-4 shadow-none hover:bg-white/95"
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-200 bg-white text-violet-700 transition-colors duration-200 group-hover:border-violet-500 group-hover:bg-violet-600 group-hover:text-white">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-sm font-bold text-[#1B1330]">
                  Native Mobile Architecture
                </strong>
                <p className="mt-0.5 text-sm text-[#5B5275]">
                  Building intuitive navigation in Android Studio using Kotlin
                  and XML.
                </p>
              </div>
            </SpotlightCard>
          </ul>
        </SpotlightCard>
      </section>
    </div>
  );
}
