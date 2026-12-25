import { profile } from "@/data/profile";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Section";

const principles = [
  {
    title: "Maintainable by design",
    body: "Structure that makes the next feature easier to build, not harder.",
  },
  {
    title: "Performance as a feature",
    body: "Fast, stable interfaces are part of the user experience.",
  },
  {
    title: "Product-minded",
    body: "Close collaboration with backend, QA, and product to ship the right thing.",
  },
] as const;

export function About() {
  const [lead, ...paragraphs] = profile.about;

  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          Engineering interfaces that stay <em className="text-accent">fast</em>,{" "}
          <em className="text-accent">clear</em>, and easy to change.
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <Reveal as="p" className="font-serif text-2xl leading-snug font-light text-pretty sm:text-[1.75rem]">
            {lead}
          </Reveal>
          <RevealGroup className="mt-8 space-y-5 text-base leading-relaxed text-ink-muted sm:text-lg" stagger={0.1}>
            {paragraphs.map((paragraph) => (
              <RevealItem as="p" key={paragraph.slice(0, 24)}>
                {paragraph}
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <h3 className="eyebrow">How I work</h3>
          <RevealGroup as="ol" className="mt-4 border-t border-rule" stagger={0.1} delay={0.15}>
            {principles.map((principle, index) => (
              <RevealItem
                as="li"
                key={principle.title}
                className="group/principle grid grid-cols-[2rem_1fr] border-b border-rule py-5"
              >
                <span
                  className="font-mono text-xs text-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/principle:translate-x-1"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/principle:translate-x-1">
                  <p className="font-medium">{principle.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{principle.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <p className="mt-6 text-sm text-ink-subtle">
            Languages: {profile.languages.join(" & ")}
          </p>
        </div>
      </div>
    </Section>
  );
}
