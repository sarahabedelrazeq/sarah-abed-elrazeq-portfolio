import { Fragment, type CSSProperties } from "react";
import { ArrowDownRight, ArrowDownToLine, MapPin } from "lucide-react";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { BinaryGrid } from "./BinaryGrid";

/** Typed helper for the CSS custom properties that drive hero delays. */
function delay(seconds: number): CSSProperties {
  return { "--d": seconds } as CSSProperties;
}


/*
 * The hero is animated with CSS only (see the hero-* utilities in globals.css).
 * It stays a Server Component and the LCP headline paints without waiting for JS.
 */
export function Hero() {
  const current = experience.find((item) => item.end === null);
  const [firstName, ...lastNames] = profile.name.split(" ");
  const introWords = profile.intro.split(" ");

  return (
    <section id="home" aria-labelledby="home-heading" className="relative isolate overflow-hidden">
      {/* Animated field of 0s and 1s: an engineering cue that reacts to the cursor */}
      <BinaryGrid />

      <Container className="pt-14 pb-20 sm:pt-24 sm:pb-28">
        <p className="eyebrow hero-fade flex flex-wrap items-center gap-x-3 gap-y-1" style={delay(0.05)}>
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.roles.join(" · ")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin size={12} aria-hidden="true" />
            {profile.location}
          </span>
        </p>

        <h1
          id="home-heading"
          className="mt-8 font-serif text-[clamp(2.9rem,11vw,8.5rem)] leading-[0.92] font-light tracking-[-0.035em]"
        >
          <span className="hero-line">
            <span className="hero-line-inner" style={delay(0.12)}>
              {firstName}
            </span>
          </span>
          <span className="hero-line italic text-ink-muted">
            <span className="hero-line-inner" style={delay(0.24)}>
              {lastNames.join(" ")}
              <span className="float-soft inline-block text-accent not-italic [animation-delay:1.4s]">
                .
              </span>
            </span>
          </span>
        </h1>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-xl leading-relaxed text-balance text-ink sm:text-2xl sm:leading-snug">
              {introWords.map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <span className="hero-word" style={{ "--i": index } as CSSProperties}>
                    {word}
                  </span>
                  {index < introWords.length - 1 ? " " : null}
                </Fragment>
              ))}
            </p>

            <div className="hero-fade mt-10 flex flex-col gap-3 sm:flex-row sm:items-center" style={delay(1.05)}>
              <ButtonLink href="#projects" icon={<ArrowDownRight size={16} />}>
                Explore My Work
              </ButtonLink>
              <ButtonLink
                href={profile.cvPath}
                download={profile.cvFileName}
                variant="secondary"
                icon={<ArrowDownToLine size={16} />}
              >
                Download My CV
              </ButtonLink>
            </div>

            <ul className="hero-fade mt-8 flex items-center gap-5" style={delay(1.2)} aria-label="Social profiles">
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/social inline-flex min-h-11 items-center gap-2 text-sm text-ink-muted transition-colors duration-300 hover:text-ink"
                  >
                    <span className="transition-transform duration-300 ease-out group-hover/social:-translate-y-0.5 group-hover/social:-rotate-6">
                      <SocialIcon label={social.label} size={16} />
                    </span>
                    <span className="link-underline">{social.label}</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* At-a-glance index */}
          <aside aria-label="At a glance" className="self-end lg:col-span-4 lg:col-start-9">
            {current ? (
              <div className="relative pt-4">
                <span
                  aria-hidden="true"
                  className="rule-draw absolute inset-x-0 top-0 h-px bg-ink"
                  style={delay(0.7)}
                />
                <div className="hero-fade" style={delay(0.85)}>
                  <p className="eyebrow">Currently</p>
                  <p className="mt-2 text-base">
                    {current.role} at <span className="font-medium">{current.company}</span>
                  </p>
                </div>
              </div>
            ) : null}

            <dl className="mt-8 divide-y divide-rule border-y border-rule">
              {profile.facts.map((fact, index) => (
                <div
                  key={fact.label}
                  className="group/fact hero-fade flex items-baseline gap-5 py-4"
                  style={delay(1 + index * 0.12)}
                >
                  <dt className="order-2 text-sm leading-snug text-ink-muted transition-colors duration-300 group-hover/fact:text-ink">
                    {fact.label}
                  </dt>
                  <dd className="order-1 w-16 shrink-0 font-serif text-4xl font-light tracking-tight text-accent transition-transform duration-500 ease-out group-hover/fact:translate-x-1">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
