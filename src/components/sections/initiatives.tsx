"use client";

import { motion } from "framer-motion";
import { Compass, MicVocal, Network, Rocket } from "lucide-react";

const initiatives = [
  {
    title: "AI Adoption Playbooks",
    description:
      "Architected enterprise-ready enablement programs translating frontier model updates into actionable developer workflows within days of release.",
    signal: "Cut experimentation-to-production time by 60% for strategic partners.",
    icon: Rocket,
    palette: "from-cyan-400/20 via-sky-500/20 to-blue-500/10",
  },
  {
    title: "Developer Velocity Lab",
    description:
      "Rapid prototyping studio pairing feedback loops, storytelling, and product instrumentation—shipping narratives and features in lockstep.",
    signal: "Shaped roadmap prioritization through qualitative + telemetry loops across 3k builders.",
    icon: Network,
    palette: "from-violet-400/20 via-purple-500/20 to-fuchsia-500/10",
  },
  {
    title: "Global Community Broadcasts",
    description:
      "Produced immersive cross-platform broadcasts that made complex AI research legible through live coding, breakdown docs, and interactive sandboxes.",
    signal: "Accumulated 1.9M live impressions with 35% sustained engagement beyond 15 minutes.",
    icon: MicVocal,
    palette: "from-amber-400/20 via-rose-500/20 to-violet-500/10",
  },
  {
    title: "Mentor Constellation",
    description:
      "Built a distributed mentorship network connecting founders, researchers, and student leaders through structured cohorts and async labs.",
    signal: "Enabled 400+ projects to launch, generating 70+ full-time placements across AI startups.",
    icon: Compass,
    palette: "from-emerald-400/20 via-teal-500/20 to-cyan-500/10",
  },
];

export function InitiativesSection() {
  return (
    <section
      id="initiatives"
      aria-labelledby="initiatives-title"
      className="mx-auto mt-40 flex max-w-6xl flex-col gap-10"
    >
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
          Signature platforms
        </p>
        <h2 id="initiatives-title" className="text-pretty text-4xl font-semibold text-white">
          Initiatives engineered for compounding influence
        </h2>
        <p className="max-w-3xl text-slate-300/85">
          Each initiative is a modular system—composable and ready to plug into the next wave of AI
          and developer momentum. These aren&rsquo;t campaigns; they&apos;re enduring ecosystems.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {initiatives.map((initiative, index) => (
          <motion.article
            key={initiative.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.06, duration: 0.6, ease: "easeOut" }}
            className="group relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-950/40 p-8"
          >
            <div
              className={`absolute inset-0 translate-y-[80%] bg-gradient-to-br ${initiative.palette} transition-transform duration-700 group-hover:translate-y-0`}
            />
            <div className="absolute -top-36 right-12 h-72 w-72 rounded-full bg-white/5 blur-[120px]" />
            <div className="relative z-10">
              <initiative.icon className="h-9 w-9 text-cyan-300" aria-hidden />
              <div className="mt-6 space-y-4">
                <h3 className="text-2xl font-semibold text-white">{initiative.title}</h3>
                <p className="text-sm text-slate-300/90">{initiative.description}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-200/65">
                  Signal
                </p>
                <p className="text-sm text-slate-200">{initiative.signal}</p>
              </div>
            </div>
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 0.9, scale: 1 }}
              transition={{ delay: index * 0.04 + 0.2, duration: 0.6 }}
              className="pointer-events-none absolute inset-0 rounded-[2.5rem] border border-white/5"
            />
          </motion.article>
        ))}
      </div>
    </section>
  );
}
