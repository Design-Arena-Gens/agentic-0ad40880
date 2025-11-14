"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const heroHighlights = [
  { label: "AI Advocacy", stat: "Global voice for responsible innovation" },
  { label: "Developer Relations", stat: "Scaled communities across 190+ countries" },
  { label: "Platform Strategy", stat: "Shipped ecosystems partners rely on daily" },
];

const orbitStats = [
  { label: "Talks", value: "120+", description: "Keynotes, AMAs, and community deep dives" },
  { label: "Launches", value: "45", description: "Guided teams from beta to flagship releases" },
  { label: "Mentored", value: "3k", description: "Builders leveled-up through Logan-led programs" },
];

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-[110svh] flex-col justify-between gap-16 overflow-hidden pt-32"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 flex justify-center">
        <div className="h-[56rem] w-[56rem] rounded-full bg-white/5 blur-[180px]" />
      </div>

      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 space-y-9"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2">
            <Sparkles className="h-4 w-4 text-cyan-300" />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-200">
              Logan Kilpatrick • Developer Relations Architect
            </p>
          </div>
          <h1
            id="hero-title"
            className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Building the connective tissue between people, products, and possibility.
          </h1>
          <p className="max-w-2xl text-pretty text-lg text-slate-200/90 sm:text-xl">
            I orchestrate developer experiences that feel inevitable: narrative-driven launches,
            scalable education systems, and community flywheels that transform emerging tech into
            daily practice. My work spans AI, open source, and technical storytelling—all optimized
            for the builders of tomorrow.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="#initiatives"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_20px_60px_-25px_rgba(59,130,246,0.85)] transition-transform duration-300 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Explore signature work
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-slate-100/80 transition-all duration-300 hover:border-white/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200/60"
            >
              Collaborate with Logan
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="absolute -left-6 top-8 h-32 w-32 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2.75rem] border border-white/10 bg-slate-900/40 p-8 shadow-[0_40px_120px_-40px_rgba(56,189,248,0.35)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-70 mix-blend-soft-light" />
            <div className="relative z-10 space-y-6">
              <Image
                src="/logan-profile.svg"
                alt="Portrait of Logan Kilpatrick"
                width={400}
                height={400}
                priority
                className="h-48 w-48 rounded-3xl border border-white/30 object-cover object-top shadow-lg"
              />
              <div className="space-y-5 text-sm text-slate-300">
                {heroHighlights.map((highlight) => (
                  <div
                    key={highlight.label}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/40 p-4 transition-all duration-500 hover:border-cyan-400/40 hover:shadow-[0_30px_80px_-35px_rgba(6,182,212,0.7)]"
                  >
                    <div className="absolute inset-0 translate-y-[110%] bg-gradient-to-r from-cyan-500/10 via-sky-500/10 to-violet-500/10 transition-transform duration-700 group-hover:translate-y-0" />
                    <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
                      {highlight.label}
                    </p>
                    <p className="relative z-10 mt-2 text-base text-slate-100">{highlight.stat}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 rounded-[2.5rem] border border-white/10 bg-slate-900/60 p-6 text-sm backdrop-blur-xl sm:grid-cols-3">
          {orbitStats.map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="group relative overflow-hidden rounded-3xl p-4"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="relative z-10 text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                {item.label}
              </p>
              <p className="relative z-10 mt-3 text-4xl font-semibold text-white">{item.value}</p>
              <p className="relative z-10 mt-2 text-slate-300/80">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
