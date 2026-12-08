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
| 5 | Integrations, SEO, domains, video, final passes, after-launch hooks | Done in code; launch needs client answers and Vercel settings (below) |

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
- **Contact delivery** (`src/lib/contact/`): email via **Brevo's HTTP API** (not an SMTP
  connection, which serverless handles poorly) plus an optional signed CRM webhook; both run at
  once and the request counts as delivered if either accepts it. In production with neither
  configured, the form asks people to email directly. Logs never contain personal details.
  Rate limit: 5 per 10 minutes per visitor, shared via Upstash Redis when configured.
- **Analytics:** cookieless only (Plausible, Vercel Web Analytics or Fathom, picked with
  `NEXT_PUBLIC_ANALYTICS`; no package). Contact sends a "Contact request" event with only the
  engagement type.
- **Indexing is off until launch.** `ALLOW_INDEXING=true` (Production only) opens robots.txt and
  removes `noindex`; previews are never indexed.
- **Share images:** a generated brand card (Barlow, bundled under its OFL licence in
  `src/app/_og/`) using the Sanity tagline; a Site settings share image replaces it, and pages
  with their own image override both.
- **Main domain: riverrockcreative.com** (`MAIN_DOMAIN` in `src/lib/site.ts`). `next.config.ts`
  308-redirects the other River Rock hosts to it (a safety net; set the same redirects in Vercel →
  Domains). On Vercel, share links, the sitemap and structured data use it; `NEXT_PUBLIC_SITE_URL`
  overrides.
- **Video:** host-agnostic. Any HLS (`.m3u8`) or MP4 URL; hls.js (light) loads on demand only
  where the browser can't play HLS itself.
- **After-launch features** (`src/lib/features.ts`): Ask River Rock (`/api/ask`), Brand Pulse
  (`/brand-pulse`), Living style (`/style`). Off by default via `FEATURE_*` env vars; routes 404
  while off. Only the switches and reserved routes exist; each needs scoping before it's built.

## Quality checks (end of phase 5)

- Every public page (home, Services, Approach, About, Contact, 404) passes axe WCAG 2.2 AA at
  1280px and 360px (mobile menu open), apart from the white-on-orange button exception.
- No horizontal overflow at 360px.
- Lighthouse mobile, local production build: home 88–92, Services/Contact/Approach/About 89–96;
  accessibility 96 (the button exception); best practices 100. SEO reads 63 only because of the
  pre-launch `noindex`. Scores swing ±5 between identical runs in the build container, so confirm
  the 90+ target with PageSpeed Insights on the Vercel deployment.
- Real-browser timings are fast (first and largest paint about 0.2s locally); the simulated mobile
  score is held back by framework JavaScript (~65KB gzipped React/Next runtime), not by content.
- Tried and reverted: `experimental.inlineCss` (CSS ended up twice in the HTML, 37KB → 61KB gzipped,
  and scores dropped).
- If PageSpeed is below 90: start the hero canvas later (it runs inside Lighthouse's measuring
  window), and keep client components off the home page.

## Launch checklist

**Answers needed from the client** (each is a `TODO(client):` in the code until then):

- Enquiries go to and from hank@riverrockcreative.com (set in code;
  `CONTACT_NOTIFY_EMAIL` / `CONTACT_FROM_EMAIL` override them). The sender must be verified
  in Brevo.
- CRM, or none for now.
- Analytics tool: Plausible, Vercel Web Analytics or Fathom.
- Video host (Mux suggested).

**Vercel environment variables** (Production; see `.env.example`):

- `EMAIL_API_KEY` (Brevo API v3 key, `xkeysib-…`,
  not the SMTP key). Add keys in Vercel only, never in chat or the repo.
  `CONTACT_NOTIFY_EMAIL` / `CONTACT_FROM_EMAIL` only to change the addresses above.
- Optional: `CRM_WEBHOOK_URL`, `CRM_WEBHOOK_SECRET`; Upstash for Redis from the Vercel
  Marketplace (sets `KV_REST_API_URL` / `KV_REST_API_TOKEN`).
- `NEXT_PUBLIC_ANALYTICS` (+ `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` or `NEXT_PUBLIC_FATHOM_SITE_ID`).
- At launch only: `ALLOW_INDEXING=true`.

**Domains and services:**

- Vercel → Domains: add both domains and their `www` hosts; set the non-main ones to redirect (308)
  to `riverrockcreative.com` (`www.riverrockcreative.com`, `riverrock.agency`, `www.riverrock.agency`).
- Sanity CORS: add `https://riverrockcreative.com` (with credentials).
- Brevo: verify the sending domain (SPF/DKIM DNS records on riverrockcreative.com).
- After launch: submit `https://riverrockcreative.com/sitemap.xml` in Google Search Console.

## Setup still to confirm (Vercel and Sanity)

- Vercel env vars: `NEXT_PUBLIC_SANITY_PROJECT_ID=7m4zvvj5`, `NEXT_PUBLIC_SANITY_DATASET=production`,
  `SANITY_REVALIDATE_SECRET`.
- Sanity CORS origins: the preview domain is confirmed (with credentials); add `https://riverrockcreative.com` at launch.
- Sanity webhook to `/api/revalidate`, projection `{_type, "slug": slug.current}`, using the same secret.
  Not yet confirmed: an unsigned POST to the preview's `/api/revalidate` should answer
  `Invalid signature`, and the webhook's attempts log should show 200s after a publish.

## Contact email: where we left off (2026-12-08)

- Brevo: hank@riverrockcreative.com is the verified sender and the recipient (both set in code).
  The API v3 key is saved in Vercel as `EMAIL_API_KEY`; Brevo's authorised IPs look fine.
- `main` now matches `claude/intelligent-galileo-h9866j` (fast-forwarded, then kept in step).
- The form still fails on the **preview** link. Vercel's log: `No contact destination is configured`,
  so the running deployment does not see `EMAIL_API_KEY`. Next checks: the exact name; Preview
  ticked for all preview branches; testing a deployment built after the change; or test on
  Production, where the key was set from the start. Then confirm a test email arrives.
- If Brevo then refuses, the log line now includes Brevo's reason (key, IP, sender, or an
  account not yet activated for transactional email).

## Open `TODO(client)` items in the code

CRM destination; analytics tool;
scope of the after-launch features; Approach copy (how openly to discuss AI); culture copy;
team members; industries (whether to lean into the DC market); real case studies (Work stays
hidden until then); video host;
data-handling statement; launch date.

## Useful commands

```bash
npm run dev            # local site and Studio
npm run build
npm run typegen        # regenerate Sanity types after schema changes
npm run seed           # load seed content into Sanity (needs a write token)
npm run check:queries  # offline GROQ query checks
```
