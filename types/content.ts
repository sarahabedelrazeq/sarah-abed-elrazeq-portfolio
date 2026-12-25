/**
 * Content model for the portfolio.
 * All copy lives in /data and is typed against these interfaces,
 * so components never hard-code professional information.
 */

export interface SocialLink {
  readonly label: "GitHub" | "LinkedIn";
  readonly href: string;
  /** Short handle shown next to the label, e.g. in the contact section. */
  readonly handle: string;
}

export interface Profile {
  readonly name: string;
  readonly firstName: string;
  readonly title: string;
  readonly roles: readonly string[];
  readonly location: string;
  readonly intro: string;
  readonly about: readonly string[];
  readonly email: string;
  readonly phone: string;
  /** Phone formatted for display. */
  readonly phoneDisplay: string;
  readonly cvPath: string;
  readonly cvFileName: string;
  readonly languages: readonly string[];
  readonly socials: readonly SocialLink[];
  /** Short, factual highlights rendered as an index in the hero. */
  readonly facts: readonly { readonly value: string; readonly label: string }[];
}

export interface YearMonth {
  readonly year: number;
  /** 1–12 */
  readonly month: number;
}

export interface Experience {
  readonly id: string;
  readonly company: string;
  /** Optional context shown under the company name. */
  readonly companyNote?: string;
  readonly role: string;
  readonly location?: string;
  readonly start: YearMonth;
  /** `null` means the role is current. */
  readonly end: YearMonth | null;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}

/**
 * Engagement type keeps professional work clearly separated
 * from independent work, as required by the brief.
 */
export type ProjectKind = "professional" | "client" | "independent";

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly kind: ProjectKind;
  /** Where the work was done, e.g. "OpenSooq" or "via Digitinary". */
  readonly context: string;
  readonly period?: string;
  readonly category: string;
  readonly summary: string;
  readonly contributions: readonly string[];
  readonly stack: readonly string[];
  /** Optional: add only real, approved links. */
  readonly links?: readonly ProjectLink[];
  /** Optional: add only real, non-confidential screenshots. */
  readonly image?: ProjectImage;
  readonly featured?: boolean;
}

export interface SkillGroup {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface Education {
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
}

export interface Achievement {
  readonly title: string;
  readonly result: string;
  readonly rank: number;
  readonly date: string;
  readonly description: string;
}

export interface NavItem {
  readonly id: string;
  readonly label: string;
}
