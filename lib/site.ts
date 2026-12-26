import { profile } from "@/data/profile";

/**
 * Canonical site URL.
 * PLACEHOLDER: set NEXT_PUBLIC_SITE_URL in your hosting environment
 * (e.g. https://your-domain.com) so canonical, Open Graph, sitemap and
 * robots URLs point at the real domain.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const siteConfig = {
  url: siteUrl,
  title: `${profile.name} | Software Engineer · React, Next.js & TypeScript`,
  shortTitle: profile.name,
  description:
    "Sarah Abed Elrazeq is a Software Engineer in Amman, Jordan, with 5 years of experience building, modernizing, and optimizing scalable web applications in React, Next.js, and TypeScript.",
  keywords: [
    "Sarah Abed Elrazeq",
    "Frontend Engineer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Frontend Developer Jordan",
    "React Engineer Amman",
    "Frontend Architecture",
    "AI-Assisted Development",
    "Micro Frontends",
    "Web Performance",
  ],
  locale: "en_US",
  /** Update when the content changes; used as the sitemap lastModified date. */
  contentUpdatedAt: "2026-12-26",
} as const;
