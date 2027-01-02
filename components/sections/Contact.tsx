import { ArrowDownToLine, ArrowUpRight, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { Reveal, RevealGroup, RevealItem, RevealLine } from "@/components/motion/Reveal";

interface ContactRow {
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  external: boolean;
}

export function Contact() {
  const rows: ContactRow[] = [
    {
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <Mail size={18} aria-hidden="true" />,
      external: false,
    },
    {
      label: "Phone",
      value: profile.phoneDisplay,
      href: `tel:${profile.phone}`,
      icon: <Phone size={18} aria-hidden="true" />,
      external: false,
    },
    ...profile.socials.map((social) => ({
      label: social.label,
      value: social.handle,
      href: social.href,
      icon: <SocialIcon label={social.label} size={18} />,
      external: true,
    })),
  ];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-10 py-14 sm:scroll-mt-4 sm:py-20">
      <Container>
        <div className="relative pt-6">
          <RevealLine className="absolute inset-x-0 top-0 bg-rule-strong" />
          <Reveal as="p" className="eyebrow flex items-center gap-3" y={10} delay={0.1}>
            <span className="text-accent-text">06</span>
            <RevealLine className="w-8 bg-rule-strong" delay={0.3} />
            <span>Contact</span>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-14 *:min-w-0 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2
              id="contact-heading"
              className="text-[clamp(2.6rem,8vw,5.5rem)] leading-[1.12] font-bold tracking-[-0.01em]"
            >
              <Reveal as="span" className="block" y={36} delay={0.1}>
                Let’s build something <em className="whitespace-nowrap text-accent">well-made</em>.
              </Reveal>
            </h2>
            <Reveal as="p" delay={0.25} className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
              I’m open to Software and Frontend Engineer roles where React, Next.js, and TypeScript are central,
              and to conversations about the products you’re building.
            </Reveal>
            <Reveal delay={0.4} className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={`mailto:${profile.email}`} icon={<ArrowUpRight size={16} />}>
                Get in touch
              </ButtonLink>
              <ButtonLink
                href={profile.cvPath}
                download={profile.cvFileName}
                variant="secondary"
                icon={<ArrowDownToLine size={16} />}
              >
                Download CV
              </ButtonLink>
            </Reveal>
          </div>

          <RevealGroup
            as="ul"
            className="self-end border-t border-rule lg:col-span-5 lg:col-start-8"
            stagger={0.08}
            delay={0.2}
          >
            {rows.map((row) => (
              <RevealItem as="li" key={row.label} className="group/contact relative border-b border-rule">
                {/* Accent underline sweeps across the row on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/contact:scale-x-100 group-focus-within/contact:scale-x-100"
                />
                <a
                  href={row.href}
                  {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex min-h-16 items-center gap-4 py-4 transition-colors hover:text-accent-text"
                >
                  <span className="text-ink-subtle transition-colors group-hover:text-accent-text">
                    {row.icon}
                  </span>
                  <span className="flex min-w-0 flex-1 flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                    <span className="eyebrow">{row.label}</span>
                    <span className="mt-1 truncate text-base sm:text-lg">{row.value}</span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="shrink-0 text-ink-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
                  />
                  {row.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                </a>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
