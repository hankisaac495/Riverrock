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
| `src/sanity/schemaTypes/` | Content model (phase 2) |
| `public/brand/` | Logo files |

## Caching and publishing

Pages are prerendered. CMS queries go through `sanityFetch`, which caches with
`"use cache"` and tags each query with the document types it reads. A Sanity
webhook hits `/api/revalidate` on publish, which expires those tags, so new
content shows up on the next visit. Webhook setup is documented at the top of
`src/app/api/revalidate/route.ts`.

## Deploying (Vercel)

1. Import this repo at vercel.com/new (framework: Next.js, defaults are fine).
2. Add the env vars from `.env.example` for Production and Preview.
3. Every branch gets a preview deployment.

## Open items

Search the code for `TODO(client):` to find everything waiting on client input.
