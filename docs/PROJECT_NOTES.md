# River Rock Creative website: project notes

Where the build stands, the decisions made so far, and what comes next.
Read this first when picking the project up in a new session.

## Status

| Phase | What | Status |
|---|---|---|
| 1 | Project setup (Next.js 16, TypeScript, Tailwind v4, Vercel) | Done |
| 2 | Sanity CMS: schemas, Studio at `/studio`, seed content, webhook revalidation | Done |
| 3 | All pages and routes, contact form (validation and spam protection only) | Done |
| 4 | Design system, The Current hero, cross-media morph, Human + AI toggle | Done, reviewed |
| 5 | Integrations, SEO, domains, video, final passes, after-launch hooks | Next |

Work happens on branch `claude/intelligent-galileo-h9866j`; `main` exists and is the default branch.
Vercel builds a preview for every push.

## Decisions

- **Design system** is the client's (palette, Barlow, square buttons, soft tags), in `src/styles/tokens.css`.
  Components use semantic tokens; `surface-dark` / `surface-alt` swap them per section.
- **Contrast (WCAG 2.2 AA)**, all measured and noted in `tokens.css`:
  - Orange is never used for body-size text (3.62:1 on light-1); links use `#474747`.
  - Form field borders use `#606660` (5.75:1); `#c9cfc9` is only for dividers and card borders.
  - `#929692` is only for borders on dark sections.
  - **Exception, client decision:** orange buttons use white text (3.71:1, below AA's 4.5:1).
    If AA is ever required: button background `#C9481C` (4.7:1 with white), or near-black text `#171717`.
- **No Framer Motion.** Animation is CSS and canvas, to keep JavaScript light for Lighthouse.
  Add it only if page transitions, animated filtering or drag gestures are wanted.
- **The Current (home hero):** 44 long lines that drift as one current and part around the cursor
  like a wake (`src/components/current/`). A static SVG of the same lines is the no-JS and
  reduced-motion fallback; the canvas starts after the page is idle and cross-fades from it.
- **Spacing:** Tailwind's 4px unit, with layouts on even steps (8px rhythm).
- **Work and Insights are hidden for now** (switches in Sanity → Site settings, both off).
  While a section is off, its pages return 404 with `noindex` and every link to it is hidden:
  menu, footer, home hero and featured work, Services' "Work in …" links and case studies,
  and the 404 page. Content stays in Sanity. Turning a switch on brings everything back,
  no deploy needed (`src/lib/sections.ts`). With Work off, the home hero buttons are
  "Start a project" and "Our services".

## Quality checks (end of phase 4)

- Every page passes axe WCAG 2.2 AA at 1280px and 360px, apart from the white-on-orange button exception.
- No horizontal overflow at 360px.
- Lighthouse mobile performance is about 85–92 on home, `/work` and a case study (it varies run to run).
  The target is a reliable 90+.

## Phase 5 plan

1. **Contact delivery** (`src/lib/contact/deliver.ts`): email the team and post to a CRM webhook
   (destinations in env vars), with a conversion event and no personal details logged.
   Move rate limiting to a shared store.
2. **Analytics:** privacy-friendly, no cookie banner.
3. **SEO:** sitemap, robots.txt, Organization and CreativeWork JSON-LD, share images.
   The sitemap must leave out Work and Insights while their switches are off.
4. **Domains:** riverrock.agency and riverrockcreative.com redirect to one main domain.
5. **Video:** a streaming host (Mux or similar).
6. **Final accessibility and performance pass:** reliable Lighthouse 90+ on mobile.
7. **After-launch hooks:** placeholders for Ask River Rock, Brand Pulse, Living style.

### Answers needed from the client

- Main domain
- Email address for contact enquiries
- CRM (or skip for now)
- Email service (Resend suggested; its API key goes in Vercel, never in chat)
- Analytics tool
- Video host

Anything unanswered stays a `TODO(client):` placeholder in the code.

## Setup still to confirm (Vercel and Sanity)

- Vercel env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID=7m4zvvj5`, `NEXT_PUBLIC_SANITY_DATASET=production`,
  `SANITY_REVALIDATE_SECRET`.
- Sanity CORS origins: the preview domain is confirmed (with credentials); add the main domain at launch.
- Sanity webhook to `/api/revalidate`, projection `{_type, "slug": slug.current}`, using the same secret.

## Open `TODO(client)` items in the code

Canonical domain; contact email and phone; CRM destination; the reply-time promise
("within two business days"); Approach copy (how openly to discuss AI); culture copy;
team members; industries (whether to lean into the DC market); real case studies; video host;
data-handling statement; launch date.

## Useful commands

```bash
npm run dev            # local site and Studio
npm run build
npm run typegen        # regenerate Sanity types after schema changes
npm run seed           # load seed content into Sanity (needs a write token)
npm run check:queries  # offline GROQ query checks
```
