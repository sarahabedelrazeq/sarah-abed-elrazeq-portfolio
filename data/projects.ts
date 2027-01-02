import type { Project, ProjectKind } from "@/types/content";

/**
 * Selected engineering work.
 *
 * Every entry here is work done for an employer or client.
 * Descriptions stay at a public level so no confidential business details are
 * exposed.
 *
 * To extend a card, add (only real, approved material):
 *   links: [{ label: "Live site", href: "https://…" }]
 *   image: { src: "/images/…", alt: "…", width: 1600, height: 1000 }
 *
 * Independent projects can be added with `kind: "independent"`; they are
 * labelled separately in the UI automatically.
 */
export const projects: readonly Project[] = [
  {
    id: "tanfeeth",
    title: "Tanfeeth",
    kind: "client",
    context: "Government services provider",
    category: "Public-facing web platform",
    summary:
      "Frontend development and UI optimization for Tanfeeth, a leading local provider of government services.",
    contributions: ["Optimized user interfaces using modern JavaScript and Next.js"],
    stack: ["Next.js", "React", "SASS", "HTML5", "CSS3"],
    links: [{ label: "tanfeth.sa", href: "https://tanfeth.sa/" }],
  },
  {
    id: "yozzi",
    title: "Yozzi Portfolio",
    kind: "client",
    context: "Graphic designer and game trailer editor",
    category: "Portfolio website and admin",
    summary:
      "A bilingual portfolio for Yozzi, who makes game trailers for indie studios, with an admin area for managing everything on the site.",
    contributions: [
      "English and Arabic versions, with full right-to-left support",
      "Admin area for projects, page text, messages, and settings",
      "Contact form with saved messages and email notifications",
      "Built-in page view and visitor tracking",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Drizzle ORM", "libSQL"],
    links: [{ label: "yozzidesign.com", href: "https://yozzidesign.com" }],
  },
];

export const projectKindLabel: Record<ProjectKind, string> = {
  professional: "Professional work",
  client: "Client work",
  independent: "Independent project",
};
