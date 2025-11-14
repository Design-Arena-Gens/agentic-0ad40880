"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Cpu, PenTool, ShieldCheck } from "lucide-react";

const playbooks = [
  {
    id: "narrative",
    label: "Narrative Systems",
    headline: "Living documentation that moves as quickly as the product surface evolves.",
    explainer:
      "Logan leads narrative orchestration sprints connecting design, engineering, policy, and marketing. Each artifact—launch briefs, live demos, code labs—remains adaptive through real-time feedback loops.",
    highlights: [
      "Composable asset libraries that update within minutes of API changes",
      "Collaborative storytelling rituals aligning multi-disciplinary teams every week",
      "Accessibility-first content frameworks with localization baked in",
    ],
    icon: PenTool,
  },
  {
    id: "responsibility",
    label: "Responsible AI",
    headline: "Operational guardrails that empower experimentation without compromising trust.",
    explainer:
      "Combines policy expertise with developer empathy to codify clear redlines, risk tiers, and escalation paths. The result: shipping fast while keeping humans at the center.",
    highlights: [
      "Risk heatmaps mapping user journeys against model capability thresholds",
      "Ethical review checkpoints woven into DevRel tutorials & sample apps",
      "Empathy interviews driving bias mitigation strategies with partners",
    ],
    icon: ShieldCheck,
  },
  {
    id: "copilots",
    label: "AI Copilot Futures",
    headline: "Co-creating assistants that amplify the best instincts of technical teams.",
    explainer:
      "Prototypes generative copilots with documented learning loops, instrumentation, and education tracks so teams can confidently move from pilot to production.",
    highlights: [
      "Reference architectures blending RAG, evaluation harnesses, and observability",
      "Community crit sessions to evaluate UX before production rollouts",
      "Multi-modal onboarding that bridges code samples, policy, and design intent",
    ],
    icon: Cpu,
  },
];

export function FuturesLabSection() {
  const [active, setActive] = useState(playbooks[0]);

  const transitions = useMemo(
    () => ({
      layout: { type: "spring" as const, stiffness: 320, damping: 32 },
      content: { duration: 0.45, ease: [0.4, 0, 0.2, 1] as const },
    }),
    [],
  );

  return (
    <section
      id="lab"
      aria-labelledby="lab-title"
      className="mx-auto mt-40 flex max-w-6xl flex-col gap-12 rounded-[3rem] border border-white/10 bg-slate-900/60 p-10 backdrop-blur-2xl"
    >
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
          Futures lab
        </p>
        <h2 id="lab-title" className="text-pretty text-4xl font-semibold text-white">
          Experiments shaping what&apos;s next
        </h2>
        <p className="max-w-3xl text-slate-300/85">
          Logan&apos;s Futures Lab prototypes the connective tissue between product innovation and
          community trust. Select a current vector to explore.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col gap-3">
          {playbooks.map((playbook) => {
            const isActive = playbook.id === active.id;
            return (
              <motion.button
                key={playbook.id}
                onClick={() => setActive(playbook)}
                type="button"
                className="group relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-slate-950/50 px-6 py-5 text-left transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                whileHover={{ y: -2 }}
                animate={isActive ? { borderColor: "rgba(165,243,252,0.8)" } : { borderColor: "rgba(255,255,255,0.08)" }}
                transition={transitions.layout}
              >
                <div className="absolute inset-0 translate-y-[110%] bg-gradient-to-r from-cyan-400/15 via-sky-400/10 to-violet-500/15 transition-transform duration-700 group-hover:translate-y-0" />
                {isActive ? (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-1 rounded-[2rem] bg-white/5"
                    transition={transitions.layout}
                  />
                ) : null}
                <div className="relative z-10 flex items-center gap-4">
                  <playbook.icon className="h-8 w-8 text-cyan-300" aria-hidden />
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-300">
                      {playbook.label}
                    </p>
                    <p className="mt-2 text-base text-white">{playbook.headline}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitions.content}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/5 via-slate-900/60 to-white/10 p-8"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(94,234,212,0.14),transparent_55%),radial-gradient(circle_at_80%_0%,rgba(168,85,247,0.18),transparent_60%)] opacity-90" />
          <div className="relative z-10 space-y-6">
            <header className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.36em] text-cyan-200/80">
                Sprint in focus
              </p>
              <h3 className="text-3xl font-semibold text-white">{active.label}</h3>
              <p className="text-sm text-slate-200/90">{active.explainer}</p>
            </header>
            <ul className="space-y-4 text-sm text-slate-100/90">
              {active.highlights.map((highlight) => (
                <motion.li
                  key={highlight}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="relative pl-6"
                >
                  <span className="absolute left-0 top-1 h-3 w-3 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 shadow-[0_0_20px_rgba(59,130,246,0.65)]" />
                  {highlight}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
