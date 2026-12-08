import type { NextConfig } from "next";
import { MAIN_DOMAIN } from "./src/lib/site";

/**
 * Domains: www.riverrockcreative.com, riverrock.agency and www.riverrock.agency
 * redirect (308, path and query kept) to riverrockcreative.com. Set the same
 * redirects in Vercel → Domains too; this is the safety net if a domain is
 * attached without one. Matches by host, so *.vercel.app is unaffected.
 */
const RIVER_ROCK_HOSTS = ["riverrockcreative.com", "riverrock.agency"].flatMap((d) => [d, `www.${d}`]);
const mainHost = MAIN_DOMAIN;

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
