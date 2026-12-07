/**
 * Where the site lives, and whether search engines may index it.
 *
 * NEXT_PUBLIC_SITE_URL is the main domain, no trailing slash.
 * TODO(client): main domain. Until it's set, Vercel's production URL is used.
 *
 * Indexing is off unless ALLOW_INDEXING=true (set it in Vercel's Production
 * environment at launch). Previews and the pre-launch site stay out of search
 * results: robots.txt disallows everything and pages carry noindex.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/$/, "");

export const allowIndexing = process.env.ALLOW_INDEXING === "true" && process.env.VERCEL_ENV !== "preview";

export const SITE_NAME = "River Rock Creative";

export const absoluteUrl = (path = "/") => new URL(path, `${siteUrl}/`).toString();
