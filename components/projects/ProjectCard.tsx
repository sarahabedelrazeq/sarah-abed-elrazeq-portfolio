import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Variants } from "framer-motion";
import type { Project } from "@/types/content";
import { projectKindLabel } from "@/data/projects";
import { pad } from "@/lib/format";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { TagList } from "@/components/ui/Tag";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const contributionVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

/**
 * Typographic project card. No invented screenshots: a cover image is only
 * rendered when a real one is supplied in /data/projects.ts.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const featured = project.featured === true;
  const headingId = `project-${project.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-paper-raised transition-[border-color,box-shadow,transform] duration-500 ${EASE} hover:-translate-y-1 hover:border-rule-strong hover:shadow-[0_28px_56px_-32px_rgba(0,0,0,0.38)] motion-reduce:hover:translate-y-0 ${
        featured ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      <Spotlight />

      {/* Cover */}
      <div
        className={`relative flex flex-col justify-between overflow-hidden border-b border-rule bg-paper-sunken p-6 sm:p-8 ${
          featured
            ? "min-h-56 lg:col-span-5 lg:min-h-full lg:border-r lg:border-b-0"
            : "min-h-44"
        }`}
      >
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes={featured ? "(min-width: 1024px) 480px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className={`absolute inset-0 size-full object-cover transition-transform duration-700 ${EASE} group-hover:scale-[1.05] motion-reduce:group-hover:scale-100`}
          />
        ) : (
          <>
            {/* Cover backdrop zooms gently on hover, like an image would */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 bg-[radial-gradient(circle_at_80%_120%,color-mix(in_oklab,var(--accent)_10%,transparent),transparent_60%)] opacity-0 transition-[opacity,transform] duration-700 ${EASE} group-hover:scale-110 group-hover:opacity-100`}
            />
            <div className="relative flex items-start justify-between gap-4">
              <span className="font-mono text-xs text-ink-subtle">P/{pad(index + 1)}</span>
              <span
                className={`rounded-full border border-rule-strong px-2.5 py-1 font-mono text-[0.65rem] tracking-wider text-ink-muted uppercase transition-colors duration-300 group-hover:border-accent/50 group-hover:text-ink`}
              >
                {projectKindLabel[project.kind]}
              </span>
            </div>
            <p
              aria-hidden="true"
              className={`relative mt-10 origin-bottom-left font-serif leading-[0.9] font-light tracking-[-0.03em] text-ink/15 transition-[color,transform] duration-700 ${EASE} group-hover:scale-[1.06] group-hover:text-accent/80 motion-reduce:group-hover:scale-100 ${
                featured ? "text-7xl sm:text-8xl" : "text-6xl"
              }`}
            >
              {pad(index + 1)}
            </p>
          </>
        )}
      </div>

      {/* Body */}
      <div className={`relative flex flex-1 flex-col p-6 sm:p-8 ${featured ? "lg:col-span-7 lg:p-10" : ""}`}>
        <p className="eyebrow">
          {project.category}
          {project.period ? <span className="text-ink-subtle"> · {project.period}</span> : null}
        </p>

        <h3
          id={headingId}
          className={`mt-3 font-serif leading-tight font-normal tracking-tight transition-colors duration-300 group-hover:text-accent ${
            featured ? "text-3xl sm:text-4xl" : "text-2xl sm:text-[1.75rem]"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-ink-subtle">{project.context}</p>

        <p className="mt-5 leading-relaxed text-ink-muted">{project.summary}</p>

        <RevealGroup
          as="ul"
          className={`mt-6 space-y-2 border-t border-rule pt-5 ${featured ? "sm:columns-2 sm:gap-8" : ""}`}
          aria-label="Key contributions"
          stagger={0.06}
          delay={0.2}
        >
          {project.contributions.map((contribution) => (
            <RevealItem
              as="li"
              key={contribution}
              variants={contributionVariants}
              className="relative break-inside-avoid pl-5 text-sm leading-relaxed"
            >
              <span
                aria-hidden="true"
                className={`absolute top-[0.7em] left-0 h-px w-2.5 origin-left bg-accent transition-transform duration-500 ${EASE} group-hover:scale-x-150`}
              />
              {contribution}
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
          <TagList items={project.stack} label={`Technologies used in ${project.title}`} animated />

          {project.links && project.links.length > 0 ? (
            <ul className="flex flex-wrap gap-4">
              {project.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex min-h-11 items-center gap-1 text-sm font-medium transition-colors hover:text-accent"
                  >
                    <span className="link-underline">{link.label}</span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${EASE} group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5`}
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </article>
  );
}
