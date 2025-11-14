"use client";

import { MotionConfig } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/sections/hero";
import { StorySection } from "@/components/sections/story";
import { InitiativesSection } from "@/components/sections/initiatives";
import { CommunityPulseSection } from "@/components/sections/community-pulse";
import { FuturesLabSection } from "@/components/sections/futures-lab";
import { ContactSection } from "@/components/sections/contact";
import { EcosystemSection } from "@/components/sections/ecosystem";
import { useActiveSection } from "@/hooks/useActiveSection";

const SECTION_DEFS = [
  { id: "hero", label: "Mission" },
  { id: "story", label: "Story" },
  { id: "initiatives", label: "Initiatives" },
  { id: "ecosystem", label: "Partners" },
  { id: "pulse", label: "Pulse" },
  { id: "lab", label: "Futures Lab" },
  { id: "contact", label: "Collaborate" },
];

export default function Home() {
  const sectionIds = useMemo(() => SECTION_DEFS.map((section) => section.id), []);
  const activeSection = useActiveSection({ sections: sectionIds });
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listener = () => setReducedMotion(media.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
      <div className="relative">
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(56,189,248,0.12),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(147,51,234,0.18),transparent_55%),radial-gradient(circle_at_50%_90%,rgba(248,113,113,0.15),transparent_45%)]" />
        </div>

        <Navigation sections={SECTION_DEFS} activeSection={activeSection} />

        <main id="content" className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-32 sm:px-10">
          <HeroSection />
          <StorySection />
          <InitiativesSection />
          <EcosystemSection />
          <CommunityPulseSection />
          <FuturesLabSection />
          <ContactSection />
        </main>

        <footer className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-t-[3rem] border border-white/10 border-b-0 bg-slate-900/60 px-6 py-10 text-sm text-slate-300 sm:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-base font-semibold text-white">
              Logan Kilpatrick • Developer Relations Architect & AI Strategy Partner
            </p>
            <p className="text-xs uppercase tracking-[0.32em] text-slate-400">
              Crafted for a frictionless, joyful scroll
            </p>
          </div>
          <div className="flex flex-col gap-2 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Logan Kilpatrick. All rights reserved.</p>
            <p className="flex gap-4">
              <a
                href="https://openai.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-300 hover:text-slate-200"
              >
                OpenAI Alumni
              </a>
              <a
                href="https://logan.engineering"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-300 hover:text-slate-200"
              >
                Writing Hub
              </a>
              <a
                href="https://www.youtube.com/@LoganKilpatrick"
                target="_blank"
                rel="noreferrer"
                className="transition-colors duration-300 hover:text-slate-200"
              >
                Broadcasts
              </a>
            </p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
