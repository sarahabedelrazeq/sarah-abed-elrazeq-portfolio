import type { Experience } from "@/types/content";
import { formatYearMonth, toDateTime } from "@/lib/format";
import { Reveal, RevealGroup, RevealItem, RevealLine } from "@/components/motion/Reveal";
import { TagList } from "@/components/ui/Tag";
import { TimelineNode } from "./TimelineNode";

interface ExperienceItemProps {
  item: Experience;
}

const highlightVariants = {
  hidden: { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

/**
 * One row of the editorial timeline.
 * Mobile: a single column hanging off a vertical rule.
 * Desktop: period · company · contributions across a 12-column grid.
 */
export function ExperienceItem({ item }: ExperienceItemProps) {
  const isCurrent = item.end === null;

  return (
    <Reveal
      as="li"
      className="group/row relative grid gap-4 border-l border-rule py-10 pl-6 sm:pl-8 lg:grid-cols-12 lg:gap-10 lg:border-l-0 lg:pl-0"
    >
      {/* Desktop row divider draws in as the row reveals */}
      <RevealLine className="absolute inset-x-0 top-0 hidden bg-rule lg:block" />
      <TimelineNode current={isCurrent} />

      <div className="lg:col-span-3">
        <p className="font-mono text-xs tracking-wide text-ink-subtle transition-colors duration-300 group-hover/row:text-accent">
          <time dateTime={toDateTime(item.start)}>{formatYearMonth(item.start)}</time>
          {" – "}
          {item.end ? (
            <time dateTime={toDateTime(item.end)}>{formatYearMonth(item.end)}</time>
          ) : (
            "Present"
          )}
        </p>
        {isCurrent ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-accent-soft px-2.5 py-1 font-mono text-[0.68rem] tracking-wide text-accent uppercase">
            <span aria-hidden="true" className="relative size-1.5 rounded-full bg-accent">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            </span>
            Current role
          </p>
        ) : null}
      </div>

      <div className="lg:col-span-4">
        <h3 className="font-serif text-2xl leading-tight font-normal tracking-tight transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:translate-x-1 sm:text-3xl">
          {item.company}
        </h3>
        <p className="mt-2 text-sm text-ink">{item.role}</p>
        <p className="mt-1 text-sm text-ink-subtle">
          {[item.companyNote, item.location].filter(Boolean).join(" · ")}
        </p>
      </div>

      <div className="lg:col-span-5">
        <RevealGroup as="ul" className="space-y-2.5" stagger={0.06} delay={0.15}>
          {item.highlights.map((highlight) => (
            <RevealItem
              as="li"
              key={highlight}
              variants={highlightVariants}
              className="relative pl-5 text-[0.95rem] leading-relaxed text-ink-muted transition-colors duration-300 group-hover/row:text-ink"
            >
              <span
                aria-hidden="true"
                className="absolute top-[0.7em] left-0 h-px w-2.5 origin-left bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/row:scale-x-150"
              />
              {highlight}
            </RevealItem>
          ))}
        </RevealGroup>
        {item.stack.length > 0 ? (
          <div className="mt-5">
            <TagList items={item.stack} label={`Technologies used at ${item.company}`} animated />
          </div>
        ) : null}
      </div>
    </Reveal>
  );
}
