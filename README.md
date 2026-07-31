# Sixian Chen — UX Portfolio

A UX / design-research portfolio built with Next.js (App Router), TypeScript,
Tailwind CSS, and MDX. Content for the four featured case studies lives in
`content/work/*.mdx`, extracted from the original Notion portfolio.

## Project structure

```
app/
  page.tsx              Home page (hero, featured work grid, about)
  work/[slug]/page.tsx   Case study route, statically generated per project
components/              Nav, Footer, ProjectCard, CaseStudyLayout, Callout, Gallery
content/work/*.mdx        Case study copy + inline images (metadata + body)
lib/projects.ts           Project metadata / slug registry
public/images/work/       Case study images, grouped by project slug
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

- `npm run build` — production build
- `npm run lint` — ESLint
- `npm run images:dims` — regenerate `lib/image-dimensions.json` after
  adding/replacing images in `public/images/work` (keeps MDX `<img>` tags
  sized correctly so pages don't shift while images load)

## Editing content

Each case study is one file in `content/work/`. The top of the file exports
a `metadata` object (title, category, dates, role, accent colors, etc.) used
by both the homepage card and the case study header; everything below is the
MDX body. Two custom components are available inside the MDX:

- `<Callout icon="💡" title="...">...</Callout>` — the highlighted "takeaway"
  boxes.
- `<Gallery images={[{ src, alt, caption }]} />` — a responsive 2-column
  image grid, used for grouping related screenshots.

To add a fifth project: drop a new `content/work/<slug>.mdx` file, add its
images to `public/images/work/<slug>/`, run `npm run images:dims`, and add
the slug to `projectSlugs` in `lib/projects.ts`.

## Deploying to Vercel

There are two ways to wire this repo up to Vercel — pick one (don't do both,
or you'll get duplicate deployments).

### Option A — Vercel's native Git integration (recommended, no secrets needed)

1. Go to [vercel.com/new](https://vercel.com/new) and import
   `sixianchen17/portfolio`.
2. Vercel auto-detects Next.js — no config needed. Click **Deploy**.
3. From then on, every push to `main` deploys to production, and every pull
   request gets its own preview deployment with a status check on GitHub
   automatically. This *is* the CI/CD pipeline; no GitHub Actions required.

### Option B — GitHub Actions workflow (already included in this repo)

`.github/workflows/deploy.yml` builds and deploys via the Vercel CLI on
every push to `main` (production) and every PR (preview). It's inert until
you add three repository secrets (**Settings → Secrets and variables →
Actions**):

| Secret | Where to find it |
| --- | --- |
| `VERCEL_TOKEN` | [vercel.com/account/tokens](https://vercel.com/account/tokens) — create a new token |
| `VERCEL_ORG_ID` | Run `npx vercel link` in this repo locally, then read `.vercel/project.json` |
| `VERCEL_PROJECT_ID` | Same file, `.vercel/project.json` |

Use this option if you want deploys to run from GitHub Actions specifically
(e.g. to gate them behind the `npm run lint` / `npm run build` CI job).

`.github/workflows/ci.yml` runs lint + build on every push/PR regardless of
which deploy option you pick, so broken code is caught before it merges.
