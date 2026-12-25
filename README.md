# Sarah Abed Elrazeq: Portfolio

Personal portfolio built with Next.js (App Router), strict TypeScript, Tailwind CSS v4,
Framer Motion (mobile menu only) and Lucide icons. The page is fully static.

## Scripts

```bash
npm run dev     # local development
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Configuration

Copy `.env.example` to `.env.local` (or set it in your host) and set the real domain:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

It drives the canonical URL, Open Graph URLs, `sitemap.xml`, `robots.txt` and JSON-LD.

## Editing content

All copy lives in `data/` and is typed in `types/content.ts`. Components never hard-code it.

| File | What it holds |
| --- | --- |
| `data/profile.ts` | Name, intro, About copy, contact details, socials, hero facts, education, award, nav |
| `data/experience.ts` | Timeline entries (newest first; `end: null` means current) |
| `data/projects.ts` | Project cards; optional `links` and `image` for real, approved material only |
| `data/skills.ts` | Skill groups |
| `lib/site.ts` | SEO title, description, keywords, sitemap date |

Replace the CV at `public/documents/Sarah-Abed-Elrazeq-CV.pdf` to update the download.

## Structure

```
app/            layout, page, globals.css, sitemap, robots, manifest, OG/Twitter/apple icons
components/
  layout/       SiteHeader (client), SiteFooter
  sections/     Hero, About, Experience, Projects, Skills, Education, Contact
  experience/   ExperienceItem
  projects/     ProjectCard
  ui/           Container, Section, ButtonLink, Tag, BrandIcons
data/           content
lib/            site config, formatting, structured data
types/          content model
```
