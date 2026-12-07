import type { NextConfig } from "next";

/**
 * Domains: every River Rock domain redirects (308, path kept) to the main one
 * in NEXT_PUBLIC_SITE_URL. Set the same redirects in Vercel → Domains too;
 * this is the safety net if a domain is attached without one.
 * Inactive until the main domain is one of these (Vercel previews unaffected).
 * TODO(client): main domain.
 */
const RIVER_ROCK_HOSTS = ["riverrockcreative.com", "riverrock.agency"].flatMap((d) => [d, `www.${d}`]);
const mainHost = (() => {
  try {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "").host;
  } catch {
    return "";
  }
})();

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    if (!RIVER_ROCK_HOSTS.includes(mainHost)) return [];
    return RIVER_ROCK_HOSTS.filter((h) => h !== mainHost).map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: `https://${mainHost}/:path*`,
      permanent: true,
    }));
  },
};

export default nextConfig;
