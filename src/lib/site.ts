/**
 * Where the site lives, and whether search engines may index it.
 *
 * The main domain is riverrockcreative.com. On Vercel (production and
 * previews) share links, the sitemap and structured data point there;
 * locally, to localhost. NEXT_PUBLIC_SITE_URL overrides both.
 *
 * Indexing is off unless ALLOW_INDEXING=true (set it in Vercel's Production
 * environment at launch). Previews and the pre-launch site stay out of search
 * results: robots.txt disallows everything and pages carry noindex.
 */
export const MAIN_DOMAIN = "riverrockcreative.com";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL ? `https://${MAIN_DOMAIN}` : "http://localhost:3000")
).replace(/\/$/, "");

export const allowIndexing = process.env.ALLOW_INDEXING === "true" && process.env.VERCEL_ENV !== "preview";

export const SITE_NAME = "River Rock Creative";

export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();
