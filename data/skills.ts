import type { SkillGroup } from "@/types/content";

/** Source of truth: CV. */
export const skillGroups: readonly SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "The core of every interface I build.",
    items: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    id: "styling",
    title: "Styling",
    description: "Turning designs into responsive interfaces.",
    items: ["Tailwind CSS", "PostCSS", "MUI", "SASS", "Bootstrap"],
  },
  {
    id: "state-management",
    title: "State Management",
    description: "Keeping shared state predictable.",
    items: ["Redux", "Recoil"],
  },
  {
    id: "architecture",
    title: "Architecture",
    description: "Structure that scales with product and team.",
    items: ["Frontend Architecture", "Component Design", "Micro-frontends"],
  },
  {
    id: "performance",
    title: "Performance",
    description: "Fast, findable, and usable by everyone.",
    items: ["Lighthouse", "Performance Optimization", "SEO", "Accessibility"],
  },
  {
    id: "ai-development",
    title: "AI Development",
    description: "Bringing AI into engineering workflows.",
    items: ["AI-assisted Development", "AI Agents", "Prompt Engineering"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "How I collaborate and ship with a team.",
    items: ["Git", "GitHub", "Azure", "Jira", "Confluence"],
  },
  {
    id: "fundamentals",
    title: "Fundamentals",
    description: "The basis for how I reason about code.",
    items: ["Data Structures", "Algorithms", "OOP"],
  },
];
