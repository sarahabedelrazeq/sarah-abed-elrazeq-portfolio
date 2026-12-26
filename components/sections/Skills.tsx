import type { Variants } from "framer-motion";
import { skillGroups } from "@/data/skills";
import { Reveal, RevealGroup, RevealItem, RevealLine } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const skillVariants: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      label="Skills"
      title={
        <>
          A modern frontend toolkit, grounded in{" "}
          <em className="text-accent">computer science</em>.
        </>
      }
    >
      <div className="grid gap-12 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-10 lg:gap-y-16">
        {skillGroups.map((group, index) => (
          <Reveal
            as="section"
            key={group.id}
            aria-labelledby={`skills-${group.id}`}
            className="group/skills"
            delay={(index % 4) * 0.12}
          >
            <div className="relative pt-4">
              {/* Ink rule draws in; an accent rule sweeps over it on hover */}
              <RevealLine className="absolute inset-x-0 top-0 bg-ink" delay={0.1 + (index % 4) * 0.12} />
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ${EASE} group-hover/skills:scale-x-100`}
              />
              <p
                className="float-soft font-mono text-xs text-accent"
                style={{ animationDelay: `${index * 0.6}s` }}
                aria-hidden="true"
              >
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 id={`skills-${group.id}`} className="mt-3 font-serif text-2xl font-normal tracking-tight">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-subtle">{group.description}</p>
            </div>

            <RevealGroup as="ul" className="mt-6 border-t border-rule" stagger={0.045} delay={0.2 + (index % 4) * 0.1}>
              {group.items.map((skill) => (
                <RevealItem
                  as="li"
                  key={skill}
                  variants={skillVariants}
                  className="group/skill relative isolate flex items-center justify-between overflow-hidden border-b border-rule py-3 text-[0.95rem]"
                >
                  {/* Soft wash slides in behind the row on hover */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 origin-left scale-x-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--accent)_8%,transparent),transparent)] transition-transform duration-500 ${EASE} group-hover/skill:scale-x-100`}
                  />
                  <span
                    className={`transition-[transform,color] duration-300 ${EASE} group-hover/skill:translate-x-2 group-hover/skill:text-accent`}
                  >
                    {skill}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mr-1 size-1.5 scale-0 rounded-full bg-accent opacity-0 shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent),0_0_14px_2px_color-mix(in_oklab,var(--accent)_45%,transparent)] transition-[transform,opacity] duration-300 ${EASE} group-hover/skill:scale-100 group-hover/skill:opacity-100`}
                  />
                </RevealItem>
              ))}
            </RevealGroup>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
