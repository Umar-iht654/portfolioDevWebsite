"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One-off fade-in for `.reveal` elements as they enter the viewport.
 *
 * Content is always server-rendered fully visible. After hydration, only
 * elements that start *below* the fold are hidden (they're off-screen, so
 * nothing visibly changes) and fade in once when scrolled into view. Anything
 * already on screen is left alone, so above-the-fold content, including the
 * LCP image, is never hidden or delayed. Re-runs on every client navigation.
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

    const pending = new Set<Element>();
    const seen = new WeakSet<Element>();

    // The observer's first callback reports where each element starts, so no
    // layout is read synchronously (avoids a forced reflow after hydration).
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          const firstReport = !seen.has(el);
          seen.add(el);

          if (entry.isIntersecting) {
            el.classList.remove("reveal-pending");
            pending.delete(el);
            observer.unobserve(el);
          } else if (firstReport && entry.boundingClientRect.top >= window.innerHeight) {
            // Starts entirely below the fold: hide it (off-screen, so nothing
            // visibly changes) and fade it in when it scrolls into view.
            el.classList.add("reveal-pending");
            pending.add(el);
          } else if (firstReport) {
            // Already on screen or scrolled past: leave it fully visible.
            observer.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    for (const el of document.querySelectorAll(".reveal")) observer.observe(el);

    return () => {
      observer.disconnect();
      // Never leave anything hidden if the effect is torn down early.
      for (const el of pending) el.classList.remove("reveal-pending");
    };
  }, [pathname]);

  return null;
}
