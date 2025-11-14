"use client";

import * as ScrollArea from "@radix-ui/react-scroll-area";
import { motion } from "framer-motion";
import { Braces, Globe, Users } from "lucide-react";

const signals = [
  {
    quote:
      "Logan makes every launch feel like a co-created story—bridging product, education, and community insight in real time.",
    author: "DevRel Lead, Fortune 50 Cloud",
    tag: "Enterprise Advocacy",
  },
  {
    quote:
      "No one synthesizes feedback loops faster. Logan translated our developer telemetry into roadmap pivots inside a single sprint.",
    author: "Head of Product, AI Startup",
    tag: "Roadmap Strategy",
  },
  {
    quote:
      "From student hackathons to policy roundtables, Logan keeps accessibility at the center while pushing technical ambition.",
    author: "Director, Global Innovation Network",
    tag: "Inclusive Communities",
  },
  {
    quote:
      "The combination of empathy, urgency, and clarity Logan brings to cross-functional teams is rare—and catalytic.",
    author: "Engineering Manager, Open Source Foundation",
    tag: "Team Velocity",
  },
];

const reach = [
  {
    icon: Users,
    metric: "245k+",
    label: "Developers activated through live and on-demand formats",
  },
  {
    icon: Globe,
    metric: "57",
    label: "Countries supported with localized resources & partnerships",
  },
  {
    icon: Braces,
    metric: "18",
    label: "Open-source projects mentored into sustainability",
  },
];

export function CommunityPulseSection() {
  return (
    <section
      id="pulse"
      aria-labelledby="pulse-title"
      className="mx-auto mt-40 grid max-w-6xl gap-8 lg:grid-cols-[1.15fr_0.85fr]"
    >
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10 opacity-80" />
        <div className="relative z-10 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
            Community signal boost
          </p>
          <h2 id="pulse-title" className="text-pretty text-3xl font-semibold text-white">
            What the ecosystem says
          </h2>
          <p className="max-w-xl text-slate-300/85">
            Real-time resonance matters. This rotating stream is curated from qualitative feedback
            across cohorts, partner councils, and global community checkpoints.
          </p>
        </div>
        <ScrollArea.Root className="relative mt-10 h-[28rem] overflow-hidden">
          <ScrollArea.Viewport className="h-full w-full">
            <div className="flex flex-col gap-5 pr-4">
              {signals.map((signal, index) => (
                <motion.figure
                  key={signal.quote}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.05 + 0.1, duration: 0.5 }}
                  className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 text-slate-100 shadow-[0_20px_60px_-40px_rgba(59,130,246,0.75)]"
                >
                  <div className="absolute inset-0 translate-y-[120%] bg-gradient-to-r from-cyan-400/15 via-sky-400/10 to-purple-400/15 transition-transform duration-700 group-hover:translate-y-0" />
                  <blockquote className="relative z-10 text-balance text-base leading-relaxed text-slate-100">
                    “{signal.quote}”
                  </blockquote>
                  <figcaption className="relative z-10 mt-4 flex flex-col text-sm text-slate-300/80">
                    <span className="font-medium text-slate-100">{signal.author}</span>
                    <span className="uppercase tracking-[0.28em] text-xs">{signal.tag}</span>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar
            orientation="vertical"
            className="group flex h-full w-2.5 touch-none select-none rounded-full bg-white/10 transition-colors duration-300 hover:bg-white/20"
          >
            <ScrollArea.Thumb className="relative flex-1 rounded-full bg-gradient-to-b from-cyan-400/80 to-violet-500/80" />
          </ScrollArea.Scrollbar>
        </ScrollArea.Root>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex flex-col justify-between gap-6 rounded-[2.25rem] border border-white/10 bg-slate-900/60 p-8 backdrop-blur-xl"
      >
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
            Reach & resonance
          </p>
          <h3 className="text-pretty text-3xl font-semibold text-white">Touchpoints at scale</h3>
          <p className="text-sm text-slate-300/85">
            Data-informed storytelling ensures every interaction is inclusive, actionable, and
            energizing for builders at every level.
          </p>
        </div>

        <div className="grid gap-4">
          {reach.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: idx * 0.05, duration: 0.45 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-5"
            >
              <div className="absolute inset-0 translate-y-[100%] bg-gradient-to-r from-cyan-400/15 via-sky-400/15 to-violet-400/20 transition-transform duration-700 group-hover:translate-y-0" />
              <div className="relative z-10 flex items-center gap-4">
                <metric.icon className="h-10 w-10 text-cyan-300" aria-hidden />
                <div>
                  <p className="text-2xl font-semibold text-white">{metric.metric}</p>
                  <p className="text-sm text-slate-300/80">{metric.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
