import type { ReactNode } from "react";
import { Reveal, RevealLine } from "@/components/motion/Reveal";
import { Container } from "./Container";

interface SectionProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Editorial section shell: a numbered label column and a content column.
 * Every section gets a single h2 for a correct heading hierarchy.
 *
 * Spacing: the scroll margin offsets the top padding, so a nav link lands with
 * the section's rule 2rem below the 4rem sticky header. Change them together.
 *
 * Motion: the top rule draws in, then the label, heading and intro reveal in
 * sequence, so nothing in a section arrives all at once.
 */
export function Section({ id, index, label, title, intro, children, className = "" }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className={`scroll-mt-10 py-14 sm:scroll-mt-4 sm:py-20 ${className}`}>
      <Container>
        <div className="relative pt-6">
          <RevealLine className="absolute inset-x-0 top-0 bg-rule-strong" />

          <Reveal as="p" className="eyebrow flex items-center gap-3" y={10} delay={0.1}>
            <span className="text-accent-text">{index}</span>
            <RevealLine className="w-8 bg-rule-strong" delay={0.3} />
            <span>{label}</span>
          </Reveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:gap-10">
            <h2
              id={headingId}
              className="text-[2.1rem] leading-[1.18] font-bold tracking-[-0.01em] text-balance sm:text-5xl lg:col-span-7 lg:text-[3.5rem]"
            >
              <Reveal as="span" className="block" y={28} delay={0.15}>
                {title}
              </Reveal>
            </h2>
            {intro ? (
              <Reveal
                className="max-w-md self-end text-base leading-relaxed text-ink-muted lg:col-span-4 lg:col-start-9"
                delay={0.3}
              >
                {intro}
              </Reveal>
            ) : null}
          </div>
        </div>

        <div className="mt-14 sm:mt-16">{children}</div>
      </Container>
    </section>
  );
}
