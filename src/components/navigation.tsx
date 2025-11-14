"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";

type SectionLink = {
  id: string;
  label: string;
};

interface NavigationProps {
  sections: SectionLink[];
  activeSection: string;
}

export function Navigation({ sections, activeSection }: NavigationProps) {
  const [isPinned, setPinned] = useState(false);

  return (
    <header
      onMouseEnter={() => setPinned(true)}
      onMouseLeave={() => setPinned(false)}
      className={cn(
        "pointer-events-auto sticky top-6 z-40 mx-auto flex max-w-4xl justify-center transition-all duration-500",
        isPinned ? "drop-shadow-xl" : "drop-shadow-md",
      )}
    >
      <nav className="relative flex w-full items-center justify-between gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-2 backdrop-blur-xl">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <Link
              key={section.id}
              href={`#${section.id}`}
              scroll={false}
              className={cn(
                "relative inline-flex flex-1 items-center justify-center rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-300 transition-colors duration-300 sm:text-sm",
                isActive && "text-slate-50",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400/80 to-violet-500/80 mix-blend-screen"
                  transition={{ type: "spring", stiffness: 440, damping: 35 }}
                />
              ) : null}
              <span className="relative z-10">{section.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
