"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { fadeUp, revealTransition, staggerContainer, viewportOnce } from "@/lib/motion";

/**
 * Thin client wrappers so Server Components can opt into viewport-triggered
 * motion without becoming client components themselves. Children stay
 * server-rendered and are passed straight through.
 */

const elements = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
  span: motion.span,
  article: motion.article,
} as const;

type RevealTag = keyof typeof elements;

interface BaseProps {
  as?: RevealTag;
  className?: string;
  children?: ReactNode;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

interface RevealProps extends BaseProps {
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  variants?: Variants;
}

/** Single element: fades in and rises slightly when it enters the viewport. */
export function Reveal({ as = "div", delay = 0, y = 22, variants, children, ...rest }: RevealProps) {
  const Component = elements[as];
  const resolved: Variants = variants ?? {
    hidden: { opacity: 0, y },
    visible: { opacity: 1, y: 0, transition: { ...revealTransition, delay } },
  };

  return (
    <Component initial="hidden" whileInView="visible" viewport={viewportOnce} variants={resolved} {...rest}>
      {children}
    </Component>
  );
}

interface RevealGroupProps extends BaseProps {
  stagger?: number;
  delay?: number;
}

/** Parent that staggers its <RevealItem> children once in view. */
export function RevealGroup({ as = "div", stagger = 0.07, delay = 0, children, ...rest }: RevealGroupProps) {
  const Component = elements[as];
  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={staggerContainer(stagger, delay)}
      {...rest}
    >
      {children}
    </Component>
  );
}

interface RevealItemProps extends BaseProps {
  variants?: Variants;
}

/** Child of <RevealGroup>; inherits its timing through variants. */
export function RevealItem({ as = "div", variants = fadeUp, children, ...rest }: RevealItemProps) {
  const Component = elements[as];
  return (
    <Component variants={variants} {...rest}>
      {children}
    </Component>
  );
}

/** Horizontal rule that draws in from the left. Purely decorative. */
export function RevealLine({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    // A span so it is valid inside phrasing content such as <p>.
    <motion.span
      aria-hidden="true"
      className={`block h-px origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1], delay }}
    />
  );
}
