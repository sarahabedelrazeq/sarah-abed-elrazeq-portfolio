import type { ReactNode } from "react";
import type { Variants } from "framer-motion";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-rule px-2.5 py-1 font-mono text-[0.68rem] leading-none tracking-wide text-ink-muted transition-[color,border-color,background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent-soft/60 hover:text-ink">
      {children}
    </span>
  );
}

const tagVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 6 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

interface TagListProps {
  items: readonly string[];
  label: string;
  /** Stagger the tags in when the list enters the viewport. */
  animated?: boolean;
}

export function TagList({ items, label, animated = false }: TagListProps) {
  if (items.length === 0) return null;

  if (animated) {
    return (
      <RevealGroup as="ul" aria-label={label} className="flex flex-wrap gap-1.5" stagger={0.04} delay={0.1}>
        {items.map((item) => (
          <RevealItem as="li" key={item} variants={tagVariants}>
            <Tag>{item}</Tag>
          </RevealItem>
        ))}
      </RevealGroup>
    );
  }

  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
