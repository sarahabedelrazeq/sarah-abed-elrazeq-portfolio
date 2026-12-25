"use client";

import { motion } from "framer-motion";

/** Timeline dot that pops in on reveal; the current role gets a soft pulse. */
export function TimelineNode({ current }: { current: boolean }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`absolute top-11 -left-1.25 z-20 size-2.25 rounded-full border transition-colors duration-500 lg:hidden ${
        current ? "border-accent bg-accent" : "border-rule-strong bg-paper group-hover/row:border-accent"
      }`}
      initial={{ scale: 0 }}
      whileInView={{ scale: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.15 }}
    >
      {current ? (
        <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-40 motion-reduce:hidden" />
      ) : null}
    </motion.span>
  );
}
