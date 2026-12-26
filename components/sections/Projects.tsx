import { Info } from "lucide-react";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/ui/Section";

export function Projects() {
  const hasIndependent = projects.some((project) => project.kind === "independent");

  return (
    <Section
      id="projects"
      index="03"
      label="Selected Work"
      title={
        <>
          Engineering work on <em className="text-accent">real products</em>, for real users.
        </>
      }
      intro={
        <p className="flex gap-3 text-sm">
          <Info size={16} className="mt-0.5 shrink-0 text-accent-text" aria-hidden="true" />
          <span>
            Everything below was built during employment or client engagements
            {hasIndependent ? ", except items marked as independent projects" : ""}. Details stay
            at a public level to respect confidentiality.
          </span>
        </p>
      }
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {projects.map((project, index) => (
          <Reveal
            as="li"
            key={project.id}
            className={project.featured ? "md:col-span-2" : ""}
            // Cards in the same row arrive one after another, not all at once.
            delay={project.featured ? 0 : ((index + 1) % 2) * 0.12}
            y={32}
          >
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
