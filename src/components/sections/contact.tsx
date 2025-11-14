"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const contactChannels = [
  {
    label: "Email",
    value: "logan@kilpatrick.dev",
    href: "mailto:logan@kilpatrick.dev",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/logankilpatrick",
    href: "https://www.linkedin.com/in/logankilpatrick",
  },
  {
    label: "GitHub",
    value: "github.com/LoganKilpatrick",
    href: "https://github.com/LoganKilpatrick",
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto mt-40 flex max-w-5xl flex-col gap-8 rounded-[3rem] border border-white/15 bg-gradient-to-br from-slate-900/70 via-slate-900/50 to-slate-900/60 p-12 text-center backdrop-blur-2xl shadow-[0_20px_120px_-60px_rgba(59,130,246,0.8)]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="space-y-4"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-300">
          Collaborate with Logan
        </p>
        <h2 id="contact-title" className="text-pretty text-4xl font-semibold text-white">
          Let&apos;s architect the next developer milestone
        </h2>
        <p className="mx-auto max-w-2xl text-slate-300/85">
          Whether you&apos;re launching a new AI product, scaling developer education, or
          cultivating a global community, Logan is ready to help design the systems, stories, and
          metrics that unlock momentum.
        </p>
      </motion.div>

      <div className="mx-auto flex flex-wrap justify-center gap-3">
        <Link
          href="https://cal.com/logan-kilpatrick/strategy-session"
          className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 px-7 py-3 text-sm font-semibold text-slate-950 shadow-[0_15px_60px_-25px_rgba(56,189,248,0.85)] transition-transform duration-300 group-hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200/80"
        >
          Schedule a strategy session
        </Link>
        <Link
          href="https://logan.engineering"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 hover:border-white/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-200/60"
        >
          Explore Logan&apos;s writing
        </Link>
      </div>

      <motion.dl
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="grid gap-4 text-left text-sm text-slate-200 sm:grid-cols-3"
      >
        {contactChannels.map((channel) => (
          <div
            key={channel.label}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-4 text-center"
          >
            <dt className="text-xs font-semibold uppercase tracking-[0.32em] text-slate-300">
              {channel.label}
            </dt>
            <dd className="mt-2 text-sm">
              <Link
                target="_blank"
                rel="noreferrer"
                href={channel.href}
                className="text-slate-100 transition-colors duration-300 hover:text-white"
              >
                {channel.value}
              </Link>
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
