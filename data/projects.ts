import type { Project, ProjectKind } from "@/types/content";

/**
 * Selected engineering work.
 *
 * Every entry here is professional work done for an employer or client. These
 * are not side projects. Descriptions stay at the level of the CV so no
 * confidential business details are exposed.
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
    id: "opensooq-add-post",
    title: "Add Post",
    kind: "professional",
    context: "OpenSooq.com",
    period: "2025 – Present",
    category: "Marketplace listing flow",
    summary:
      "Ground-up redevelopment of the flow for posting a listing on OpenSooq, built on a backend-driven dynamic form system.",
    contributions: [
      "Led the redevelopment with Next.js, TypeScript, and Tailwind CSS",
      "Contributed to the architecture of the dynamic form system",
      "Configurable steps, nested widgets, and dynamic routing",
      "Product features including AI-powered listing integration and voice input",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    links: [{ label: "opensooq.com", href: "https://opensooq.com" }],
    featured: true,
  },
  {
    id: "opensooq-my-os",
    title: "My OS",
    kind: "professional",
    context: "OpenSooq.com",
    period: "2025 – Present",
    category: "Application modernization",
    summary:
      "Redevelopment of My OS on OpenSooq, replacing the legacy frontend structure with a faster, more maintainable one.",
    contributions: [
      "Initiated and led the redevelopment",
      "Raised Lighthouse Performance from approximately 30 to 88–90",
      "Significant accessibility and maintainability improvements",
      "Better code quality through a new frontend structure",
    ],
    stack: [],
    featured: true,
  },
  {
    id: "booking-scheduling",
    title: "Booking & Scheduling",
    kind: "professional",
    context: "Digital Gates",
    period: "2025",
    category: "Booking application",
    summary:
      "A booking flow with a new calendar and date selection, plus a major refactor of the codebase behind it.",
    contributions: [
      "Developed and integrated a new calendar for the booking flow",
      "Improved date selection and booking UX",
      "Led a major refactor of code structure and maintainability",
      "Performance optimization for smoother scheduling",
      "Critical fixes that improved overall stability",
    ],
    stack: [],
  },
  {
    id: "qa-automator",
    title: "QA Automator",
    kind: "professional",
    context: "Quality Professionals",
    period: "2024",
    category: "Desktop application",
    summary:
      "A desktop application for QA automation, built with Tauri on a React and TypeScript frontend.",
    contributions: [
      "Built a desktop application with Tauri, React, and TypeScript",
      "Focused on seamless integration and type safety",
    ],
    stack: ["Tauri", "React", "TypeScript"],
  },
  {
    id: "warba-bank",
    title: "Warba Bank Control Panels",
    kind: "client",
    context: "via Digitinary",
    period: "2023 – 2024",
    category: "Enterprise banking",
    summary:
      "Control panels for a Kuwaiti Islamic bank, built as part of a Micro Frontend architecture.",
    contributions: [
      "Built and maintained control panels as micro frontends",
      "Optimized responsive interfaces in React and TypeScript",
      "Collaborated with backend teams on integration",
    ],
    stack: ["React", "TypeScript", "MUI", "Micro Frontends"],
  },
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
  },
];

export const projectKindLabel: Record<ProjectKind, string> = {
  professional: "Professional work",
  client: "Client work",
  independent: "Independent project",
};
