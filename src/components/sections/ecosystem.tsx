"use client";

import { motion } from "framer-motion";

const ecosystems = [
  {
    name: "OpenAI",
    theme: "from-[#10a37f]/20 via-[#1f2937]/40 to-[#0f172a]/60",
    focus: "Brought frontier AI capabilities to millions of developers via responsible launch programs.",
  },
  {
    name: "Julia Computing",
    theme: "from-[#9553e9]/20 via-[#312e81]/35 to-[#1e1b4b]/70",
    focus: "Scaled the open-source community with education pillars and contributor mentorship networks.",
  },
  {
    name: "NASA Frontier Devs",
    theme: "from-[#f97316]/25 via-[#7c3aed]/25 to-[#0f172a]/70",
    focus: "Enabled researchers to prototype mission-critical AI assisted tooling with cross-org collaboration.",
  },
  {
    name: "UN x AI Impact",
    theme: "from-[#22d3ee]/25 via-[#2563eb]/25 to-[#0f172a]/70",
    focus: "Advised policy and humanitarian working groups on accessible AI literacy for global citizens.",
  },
];

export function EcosystemSection() {
  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-title"
      className="mx-auto mt-40 flex max-w-6xl flex-col gap-10"
    >
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
          Ecosystem constellations
        </p>
        <h2 id="ecosystem-title" className="text-pretty text-4xl font-semibold text-white">
          Partnerships where Logan&apos;s imprint is permanent
        </h2>
        <p className="max-w-3xl text-slate-300/85">
          Logan collaborates with teams solving generational problems—bridging research, policy, and
          audience building. Here are a few impact zones.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-4">
        {ecosystems.map((eco, index) => (
          <motion.article
            key={eco.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ delay: index * 0.05, duration: 0.55 }}
            className="group relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-slate-950/50 p-6 text-left"
          >
            <div
              className={`absolute inset-0 translate-y-[90%] bg-gradient-to-br ${eco.theme} transition-transform duration-700 group-hover:translate-y-0`}
            />
            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl font-semibold text-white">{eco.name}</h3>
              <p className="text-sm text-slate-300/90">{eco.focus}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
