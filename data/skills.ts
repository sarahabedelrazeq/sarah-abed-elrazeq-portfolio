import type { SkillGroup } from "@/types/content";

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend",
    description: "The tools I use every day to build interfaces.",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux.js",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "MUI",
      "Bootstrap",
      "SASS",
      "PostCSS",
    ],
  },
  {
    id: "engineering",
    title: "Engineering",
    description: "The fundamentals behind how I design and reason about code.",
    items: [
      "Object-Oriented Programming",
      "Data Structures",
      "Algorithms",
      "Problem Solving",
      "SEO",
      "Web Accessibility",
    ],
  },
  {
    id: "workflow",
    title: "Tools & Workflow",
    description: "How I collaborate and ship with a team.",
    items: ["Git", "GitHub", "Azure", "Jira", "Confluence", "Agile Methodologies"],
  },
];
