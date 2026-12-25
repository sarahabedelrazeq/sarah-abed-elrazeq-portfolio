import type { Achievement, Education, NavItem, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Sarah Abed Elrazeq",
  firstName: "Sarah",
  title: "Software Engineer",
  roles: ["Software Engineer", "Frontend Engineer"],
  location: "Amman, Jordan",
  intro:
    "I build scalable, user-focused web applications with React, Next.js, and TypeScript. I care about clean architecture, maintainable code, performance, and creating meaningful user experiences.",
  about: [
    "I’m a frontend engineer with more than three years of professional experience building production web applications, from an online marketplace and a booking platform to enterprise banking control panels and a desktop QA tool.",
    "Much of my work has been on products that already exist and need to grow: refactoring core modules, untangling structure so features are easier to ship, and improving performance and stability without disrupting the people who use them every day.",
    "React and TypeScript are the foundation of how I work. I’m especially interested in software architecture, and in the decisions that keep a codebase maintainable as a product and its team scale.",
    "I work closely with backend engineers, QA, and product teams, and I treat user experience and engineering quality as the same goal. The details that make an interface feel effortless are usually the result of careful engineering underneath.",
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
    { value: "3+", label: "Years building production frontends" },
    { value: "6", label: "Roles since 2021, from internship to production platforms" },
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
