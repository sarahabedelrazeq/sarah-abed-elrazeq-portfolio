import { experience } from "@/data/experience";
import { ExperienceItem } from "@/components/experience/ExperienceItem";
import { TimelineProgress } from "@/components/experience/TimelineProgress";
import { Section } from "@/components/ui/Section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      label="Experience"
      title={
        <>
          Production work across marketplace, booking, banking, and{" "}
          <em className="text-accent">tooling</em>.
        </>
      }
      intro="Six roles since 2021, from responsive interfaces to leading refactors and shipping security and verification features on a live marketplace."
    >
      <TimelineProgress>
        <ol className="lg:border-b lg:border-rule">
          {experience.map((item) => (
            <ExperienceItem key={item.id} item={item} />
          ))}
        </ol>
      </TimelineProgress>
    </Section>
  );
}
