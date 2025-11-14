"use client";

import { motion } from "framer-motion";
import { RouteIcon, Satellite, Share2 } from "lucide-react";

const phases = [
  {
    title: "Systems Thinking",
    description:
      "Rooted in applied mathematics and community organizing, Logan maps complex ecosystems into actionable blueprints that teams can move on today.",
    impact: "Created scaffolds that enabled open-source contributors to scale Julia globally.",
    icon: RouteIcon,
  },
  {
    title: "Developer Relations Leadership",
    description:
      "From leading global community programs to architecting Product-Led DevRel motions, Logan embeds storytelling across every lifecycle touchpoint.",
    impact: "Designed education engines that moved dev activation metrics by 3x quarter-over-quarter.",
    icon: Share2,
  },
  {
    title: "AI Platform Advocacy",
    description:
      "Connects researchers, builders, and enterprises to the frontier of AI tooling—grounded in responsible adoption and ethical guardrails.",
    impact:
      "Guided Fortune 500 teams through foundational model strategy while uplifting independent builders.",
    icon: Satellite,
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="relative mx-auto mt-32 max-w-6xl space-y-12 overflow-hidden rounded-[3rem] border border-white/10 bg-slate-900/50 p-10 shadow-[0_40px_160px_-80px_rgba(59,130,246,0.55)] backdrop-blur-2xl"
    >
      <div className="absolute inset-0">
        <div className="grid h-full w-full grid-cols-12 opacity-10">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className="border-l border-white/10" />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5" />
      </div>

      <div className="relative z-10 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
          Journey in three movements
        </p>
        <h2 id="story-title" className="text-pretty text-3xl font-semibold text-white sm:text-4xl">
          A portfolio designed as a living system
        </h2>
        <p className="max-w-2xl text-slate-300/80">
          Logan blends human-centered research, technical rigor, and narrative craft to build
          ecosystems where developers thrive. Each phase informs the next, creating compounding
          momentum across organizations.
        </p>
      </div>

      <div className="relative z-10 grid gap-6 lg:grid-cols-3">
        {phases.map((phase, index) => (
          <motion.article
            key={phase.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/40 to-slate-900/70 p-8"
          >
            <div className="absolute inset-0 translate-y-[110%] bg-gradient-to-br from-cyan-400/15 via-emerald-400/10 to-violet-500/20 transition-transform duration-700 group-hover:translate-y-0" />
            <phase.icon className="relative z-10 h-10 w-10 text-cyan-300" aria-hidden />
            <h3 className="relative z-10 mt-6 text-xl font-semibold text-white">{phase.title}</h3>
            <p className="relative z-10 mt-4 text-sm text-slate-300/90">{phase.description}</p>
            <p className="relative z-10 mt-6 text-sm font-semibold uppercase tracking-[0.24em] text-slate-200/60">
              Impact signal
            </p>
            <p className="relative z-10 mt-2 text-sm text-slate-100/90">{phase.impact}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
