import type { Achievement, Education, NavItem, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Sarah Abed Elrazeq",
  firstName: "Sarah",
  title: "Software Engineer",
  roles: ["Software Engineer", "Frontend Architecture", "AI-Assisted Development"],
  location: "Amman, Jordan",
  intro:
    "I build, modernize, and optimize scalable web applications with React, Next.js, and TypeScript, from frontend architecture and technical leadership to performance and complex product features.",
  about: [
    "Software Engineer with 5 years of experience building, modernizing, and optimizing scalable web applications, specializing in React, Next.js, and TypeScript.",
    "Experienced in frontend architecture, technical leadership, performance engineering, and developing complex product features.",
    "Proven ability to identify architectural challenges, lead application modernization initiatives, and deliver measurable improvements in performance, accessibility, and code quality.",
    "Actively exploring AI-assisted software development and AI agent development, with a focus on integrating AI capabilities into modern engineering workflows.",
  ],
  email: "Sarah.abed.elrazeq@gmail.com",
  phone: "+962785584039",
  phoneDisplay: "+962 78 558 4039",
  cvPath: "/documents/Sarah-Abed-Elrazeq-CV.pdf",
  cvFileName: "Sarah-Abed-Elrazeq-CV.pdf",
  languages: ["Arabic", "English"],
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/sarahabedelrazeq",
      handle: "sarahabedelrazeq",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/sarah-abed-el-razeq-34835b387/",
      handle: "sarah-abed-el-razeq",
    },
  ],
  facts: [
    { value: "5", label: "Years building, modernizing, and optimizing web applications" },
    { value: "88+", label: "Lighthouse Performance across My OS pages, up from around 30" },
    { value: "12th", label: "Africa & Arab Collegiate Programming Championship" },
  ],
};

export const education: Education = {
  degree: "Bachelor’s Degree in Computer Science",
  institution: "Al al-Bayt University",
  period: "2017 – 2021",
};

export const achievement: Achievement = {
  title: "Africa & Arab Collegiate Programming Championship",
  result: "Twelfth Place",
  rank: 12,
  date: "December 2020",
  description:
    "A collegiate programming contest where university teams solve algorithmic problems against the clock, testing data structures, algorithms, and disciplined problem solving.",
};

export const navItems: readonly NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
