# River Rock Creative — website

Next.js (App Router) + Sanity (embedded Studio at `/studio`) + Tailwind CSS v4, hosted on Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the Sanity values
npm run dev                  # http://localhost:3000, Studio at /studio
```

When you open `/studio` locally for the first time, Sanity asks you to add
`http://localhost:3000` as a CORS origin (allow credentials). Do the same for
the Vercel preview and production URLs.

## Project layout

| Path | What it is |
| --- | --- |
| `src/styles/tokens.css` | **Design tokens.** Colors, type scale, spacing, radius, motion. The brand system lives here. |
| `src/app/layout.tsx` | Root html/body, Barlow font, default metadata |
| `src/app/(site)/` | Public site pages and their header/footer |
| `src/app/studio/[[...tool]]/` | Embedded Sanity Studio |
| `src/app/api/revalidate/` | Sanity webhook → on-demand revalidation |
| `sanity.config.ts` | Studio config (plugins, schema, structure) |
| `src/sanity/env.ts` | Sanity env vars |
| `src/sanity/lib/fetch.ts` | `sanityFetch`: cached, tagged GROQ fetch |
| `src/sanity/schemaTypes/` | Content model (documents, objects, case study blocks) |
| `src/sanity/lib/queries.ts` | All GROQ queries |
| `src/sanity/lib/data.ts` | Typed, cached data functions pages call (`getCaseStudy`, `getHome`, …) |
| `src/sanity/types.ts` | Generated types (`npm run typegen`, don't edit) |
| `seed/` | Starter content and placeholder images |
| `scripts/` | `seed.ts` (load starter content), `check-queries.ts` (test queries offline) |
| `public/brand/` | Logo files |

## Content model

| Type | What it is |
| --- | --- |
| `caseStudy` | The center of the site. Tabs: Overview, Story, Execution, Results, Publishing & SEO |
| `pillar` | Coherence, Craft, Systems, Momentum. Also the main work filter |
| `service` | The 7 services, each under a pillar |
| `industry` | For filtering work |
| `teamMember` | About page |
| `article` | Insights (hidden from nav until Site settings → Show Insights) |
| `siteSettings` | One document: tagline, nav, footer, contact details |

Case study execution blocks: image grid, video, before/after, pull quote,
"One idea, every medium" (cross-media morph), and text. Every image requires
alt text (or a "decorative" tick). Testimonials only show once "Approved by the
client" is ticked. A future publish date schedules a case study or article.

## Starter content

```bash
npm run seed
```

Loads the 4 pillars, 7 services, 4 industries, 3 placeholder case studies
(fictional clients), 2 placeholder team members, 1 placeholder article and site
settings. Needs `SANITY_API_WRITE_TOKEN` in `.env.local` (sanity.io/manage → API
→ Tokens → add an **Editor** token). Running it again resets those documents.

## Scripts

| Command | Does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typegen` | Regenerate `src/sanity/types.ts` after changing schemas or queries |
| `npm run check:queries` | Run every query against the seed content, offline |
| `npm run seed` | Load starter content into Sanity |
| `npm run check:live` | Run the main queries against the live dataset |

## Caching and publishing

Pages are prerendered. CMS queries go through `sanityFetch`, which caches with
`"use cache"` and tags each query with the document types it reads. A Sanity
webhook hits `/api/revalidate` on publish, which expires those tags, so new
content shows up on the next visit. Queries that hide future-dated content
also re-check hourly, so scheduled items appear on time. Webhook setup is documented at the top of
`src/app/api/revalidate/route.ts`.

## Deploying (Vercel)

1. Import this repo at vercel.com/new (framework: Next.js, defaults are fine).
2. Add the env vars from `.env.example` for Production and Preview.
3. Every branch gets a preview deployment.

## Open items

Search the code for `TODO(client):` to find everything waiting on client input.
