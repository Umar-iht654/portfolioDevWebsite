# Umar Ihtesham — Developer Portfolio

My personal portfolio: a fast, fully static site presenting my software
engineering projects, with a detailed case study for each one.

Built with **Next.js 16 (App Router)**, **TypeScript** and **Tailwind CSS v4**,
tested end to end with **Playwright**, and checked on every push by **GitHub Actions**.

## Highlights

- **Project-first layout.** A flagship project (StatusWatch), a featured
  dissertation project, and two compact project cards, each linking to a full
  case study.
- **Case studies** with architecture diagrams and numbered walkthroughs, built
  as accessible inline SVG from each project's source code, plus real
  screenshots, tech stacks and engineering highlights.
- **Fully static.** Every page is prerendered at build time; unknown routes get a
  real `404`.
- **Fast and accessible.** Lighthouse scores 97–100 for performance and 100 for
  accessibility, best practices and SEO on every page. Light and dark themes
  follow the visitor's system setting; motion is subtle and respects
  `prefers-reduced-motion`.
- **Tested.** About 100 Playwright tests across desktop and mobile cover
  navigation, theme, responsive layout, case studies, 404 handling and security
  headers, and fail on any browser console error.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, static generation), React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4, Geist / Geist Mono via `next/font` |
| Images | `next/image` (AVIF/WebP, responsive sizes) |
| Testing | Playwright (Chromium, desktop and Pixel 7) |
| Quality | ESLint (`eslint-config-next`), `tsc --noEmit` |
| CI | GitHub Actions |
| Hosting | Vercel |

## Getting started

Requires Node.js 20.9 or newer (CI uses Node 24).

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (all pages prerendered) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate Next.js route types, then `tsc --noEmit` |
| `npm run test:e2e` | Build, start on port 3100 and run the Playwright suite |
| `npm run test:e2e:report` | Open the last Playwright HTML report |

## Project structure

```text
src/
├── app/
│   ├── layout.tsx               # Root layout, metadata, fonts, header/footer
│   ├── page.tsx                 # Homepage
│   ├── projects/[slug]/page.tsx # Case-study pages (statically generated)
│   ├── not-found.tsx            # 404 page
│   ├── opengraph-image.tsx      # Link-preview image (LinkedIn etc.)
│   ├── sitemap.ts, robots.ts, icon.svg
│   └── globals.css              # Design tokens (light/dark) and motion
├── components/
│   ├── home/                    # Hero, featured project, project rows/cards, about, contact
│   ├── case-study/              # Renders each case-study section type
│   ├── diagrams/                # Architecture diagrams (inline SVG) + building blocks
│   ├── RevealOnScroll.tsx       # One-off fade-in for below-the-fold sections
│   └── ui.tsx, icons.tsx, ProjectPreview.tsx, SiteHeader.tsx, SiteFooter.tsx
└── content/                     # All site text and project data (see below)
public/projects/                 # Project screenshots
tests/e2e/                       # Playwright tests
.github/workflows/ci.yml         # CI pipeline
```

## Editing content

All copy lives in `src/content/`, so updating the site rarely means touching
components.

| File | Controls |
| --- | --- |
| `site.ts` | Name, email, GitHub and LinkedIn links, site URL |
| `profile.ts` | Hero text, bio, education, certifications, skills |
| `projects.ts` | Projects and their case studies (order, homepage prominence, sections) |
| `types.ts` | The shape of a project and the available case-study section types |

Each project sets `display` to control its homepage prominence: `featured`
(full width), `row` (large preview beside text) or `card` (half width).
Case studies are built from typed sections: `text`, `list`, `definitions`,
`flow`, `challenges`, `diagram` and `gallery`.

### Adding screenshots

1. Add the image to `public/projects/`, ideally 16:10 (for example 1600×1000).
2. Set the project's preview in `src/content/projects.ts`:

   ```ts
   preview: { src: "/projects/crm/dashboard.png", alt: "CRM dashboard showing customers and follow-ups" },
   ```

Until a screenshot is set, the project shows a plain placeholder.

## Testing

End-to-end tests run against the **production build** in Chromium, using a
desktop viewport (1440×900) and a mobile device (Pixel 7).

```bash
npx playwright install chromium   # first time only
npm run test:e2e
```

| Suite | Covers |
| --- | --- |
| `navigation.spec.ts` | Client-side navigation to and from every case study, back/forward, "Next project", header links, security headers, external link safety |
| `theme.spec.ts` | Light/dark system theme applied and kept across navigation, reload and the 404 page; live switching; diagram colours |
| `responsive.spec.ts` | No horizontal overflow from 375 to 1440 px, card layout, scroll-reveal visibility, reduced motion, diagram scrolling |
| `case-study.spec.ts` | Sections, metadata, links, images, architecture diagrams and walkthroughs, screenshot gallery, in-progress labelling |
| `not-found.spec.ts` | Real `404` status and not-found page for unknown routes |

A shared fixture (`tests/e2e/fixtures.ts`) also fails any test that triggers a
browser console error or warning, an uncaught exception or an unexpected
`4xx`/`5xx` response.

## Continuous integration

[`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs on every push to
`main` and on pull requests:

1. `npm ci`
2. Lint
3. Type-check
4. Production build
5. Playwright tests (Chromium, cached between runs)

The Playwright HTML report is uploaded as a workflow artifact on every run.

## Deployment

The site is designed for [Vercel](https://vercel.com):

1. Import the repository in Vercel. The framework preset (Next.js) and build
   settings are detected automatically.
2. Optional: once a custom domain is set up, add the environment variable
   `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) so canonical URLs,
   the sitemap and link previews use it. Without it, the Vercel production URL
   is used.

## Implementation notes

- **Static by design.** Cache Components is off because the site has no runtime
  data. That allows `dynamicParams = false` on `/projects/[slug]`, so unknown
  slugs return a real `404` at the routing level without middleware. Next.js
  plans to enable Cache Components by default in its next major version, so
  revisit this when upgrading.
- **Security headers.** `next.config.ts` sets `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy` and frame-blocking headers on every
  route. A script Content-Security-Policy is intentionally not used: Next.js
  needs per-request nonces for one, which would make the static pages dynamic.
- **Images.** The case-study hero is the LCP image, so it is preloaded with
  `fetchPriority="high"`. Everything else is lazy-loaded, and AVIF is served
  where supported.
- **Motion.** Sections below the fold fade in once on entering the viewport.
  Content that is already visible is never hidden, and motion is disabled
  when the visitor prefers reduced motion.

## Privacy

Personal documents such as CVs are never committed or deployed: PDFs in the
project root are ignored by both `.gitignore` and `.vercelignore`, and nothing
private is placed in `public/`.

## License

© Umar Ihtesham. All rights reserved. The code is public for review as part of
my portfolio.
