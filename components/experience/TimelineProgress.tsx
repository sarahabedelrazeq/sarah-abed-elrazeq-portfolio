"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Wraps the experience list and draws an accent line that fills as the
 * reader scrolls through it. Scroll-linked via motion values: no re-renders.
 *
 * Mobile/tablet: the line overlays each row's left rule.
 * Desktop: a slim track sits just outside the list's left edge.
 */
export function TimelineProgress({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 55%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 hidden w-px bg-rule lg:-left-6 lg:block"
      />
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 z-10 block w-px origin-top bg-accent lg:-left-6"
        style={{ scaleY }}
      />
      {children}
    </div>
  );
}
