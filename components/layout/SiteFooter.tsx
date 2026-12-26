import { ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { Container } from "@/components/ui/Container";

/** Cached so the static page can prerender; the year refreshes with the cache. */
async function getCurrentYear(): Promise<number> {
  "use cache";
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-rule">
      <Container className="flex flex-col gap-6 py-10 text-sm text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. Built with Next.js, TypeScript & Tailwind CSS.
        </p>
        <a
          href="#home"
          className="inline-flex min-h-11 items-center gap-2 self-start text-ink transition-colors hover:text-accent-text sm:self-auto"
        >
          Back to top
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </Container>
    </footer>
  );
}
