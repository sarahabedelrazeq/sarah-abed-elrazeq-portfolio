import { experience } from "@/data/experience";
import { achievement, education, profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { siteConfig } from "@/lib/site";

/** Schema.org Person, rendered as JSON-LD in the root layout. */
export function getPersonJsonLd() {
  const current = experience.find((item) => item.end === null);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/#person`,
    name: profile.name,
    url: siteConfig.url,
    jobTitle: profile.roles.join(" / "),
    description: siteConfig.description,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Amman",
      addressCountry: "JO",
    },
    sameAs: profile.socials.map((social) => social.href),
    ...(current
      ? { worksFor: { "@type": "Organization", name: current.company } }
      : {}),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education.institution,
    },
    award: `${achievement.result}, ${achievement.title} (${achievement.date})`,
    knowsLanguage: profile.languages,
    knowsAbout: skillGroups.flatMap((group) => group.items),
  } as const;
}
