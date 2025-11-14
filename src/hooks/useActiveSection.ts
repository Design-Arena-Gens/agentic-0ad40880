"use client";

import { useEffect, useRef, useState } from "react";

type Config = {
  sections: string[];
  rootMargin?: string;
};

/**
 * Observes the provided section ids and returns whichever section is currently most visible.
 * The observer intentionally biases toward sections that are at least 30% visible to avoid flicker.
 */
export function useActiveSection({ sections, rootMargin = "-35% 0px -50%" }: Config) {
  const [active, setActive] = useState(sections[0] ?? "");
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const sorted = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (sorted.length === 0) return;
        const nearest = sorted[0];
        setActive((prev) => (prev === nearest.target.id ? prev : nearest.target.id));
      },
      {
        threshold: [0.1, 0.25, 0.45, 0.65, 0.85],
        rootMargin,
      },
    );

    const observer = observerRef.current;

    const elements = sections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    elements.forEach((element) => observer.observe(element));

    return () => {
      elements.forEach((element) => observer.unobserve(element));
      observer.disconnect();
    };
  }, [sections, rootMargin]);

  return active;
}
