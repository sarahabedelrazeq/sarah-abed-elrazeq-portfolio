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
    id: "opensooq",
    title: "OpenSooq",
    kind: "professional",
    context: "OpenSooq.com",
    period: "2025 – Present",
    category: "Production marketplace platform",
    summary:
      "Frontend work on a production online marketplace, centred on posting listings and managing your account.",
    contributions: [
      "Refactored the Add Post and My OS modules for better performance and scalability",
      "Voice input for listing titles and descriptions",
      "Device management for account security",
      "New user verification entry points",
      "Add Post UX improvements, including a car plate preview",
    ],
    stack: [],
    links: [{ label: "opensooq.com", href: "https://opensooq.com" }],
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
