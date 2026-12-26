import { Award, GraduationCap } from "lucide-react";
import { achievement, education } from "@/data/profile";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section
      id="education"
      index="05"
      label="Education & Achievements"
      title={
        <>
          Foundations in algorithms, tested under <em className="text-accent">pressure</em>.
        </>
      }
    >
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Achievement: given the visual weight */}
        <Reveal
          as="article"
          aria-labelledby="achievement-heading"
          className="group relative isolate overflow-hidden rounded-2xl border border-rule bg-accent p-6 text-on-accent transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-30px_var(--accent)] motion-reduce:hover:translate-y-0 sm:p-10 lg:col-span-8"
        >
          <div className="flex items-center gap-2 text-xs tracking-[0.14em] text-black uppercase">
            <Award size={14} aria-hidden="true" />
            Achievement · <time dateTime="2020-12">{achievement.date}</time>
          </div>

          <div className="mt-8 grid items-end gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
            <Reveal
              as="p"
              y={40}
              delay={0.2}
              className="origin-bottom-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] text-[clamp(5.5rem,22vw,11rem)] leading-[0.8] font-bold tracking-[-0.01em]"
              aria-hidden="true"
            >
              {achievement.rank}
              <span className="align-top text-[0.35em] tracking-normal">th</span>
            </Reveal>
            <Reveal className="pb-2" delay={0.35}>
              <h3 id="achievement-heading" className="text-2xl leading-snug font-bold sm:text-3xl">
                {achievement.result}
              </h3>
              <p className="mt-2 text-lg text-black">{achievement.title}</p>
            </Reveal>
          </div>

          <p className="mt-8 max-w-xl border-t border-black/30 pt-6 text-sm leading-relaxed text-black">
            {achievement.description}
          </p>
        </Reveal>

        {/* Education */}
        <Reveal
          as="article"
          delay={0.15}
          aria-labelledby="education-degree"
          className="group flex flex-col rounded-2xl border border-rule bg-paper-raised p-6 transition-[transform,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-rule-strong hover:shadow-[0_28px_56px_-32px_rgba(0,0,0,0.3)] motion-reduce:hover:translate-y-0 sm:p-10 lg:col-span-4"
        >
          <div className="eyebrow flex items-center gap-2">
            <GraduationCap
              size={14}
              aria-hidden="true"
              className="text-accent-text transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:-rotate-12"
            />
            Education
          </div>
          <h3 id="education-degree" className="mt-8 text-2xl leading-snug font-bold">
            {education.degree}
          </h3>
          <p className="mt-3 text-ink-muted">{education.institution}</p>
          <p className="mt-auto pt-10 text-xs text-ink-subtle">{education.period}</p>
        </Reveal>
      </div>
    </Section>
  );
}
