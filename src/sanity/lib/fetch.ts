import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { QueryParams } from "next-sanity";
import { client } from "./client";
import { isSanityConfigured } from "../env";

/**
 * Cached GROQ fetch.
 *
 * CMS content is cached for as long as possible ("max") and tagged. When an
 * editor publishes, Sanity calls /api/revalidate, which expires the matching
 * tags, so new content appears right away without time-based polling.
 *
 * Tags: always "sanity", plus whatever the caller passes (usually the
 * document types the query reads, e.g. ["caseStudy", "pillar"]).
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
}): Promise<T | null> {
  "use cache";
  cacheLife("max");
  cacheTag("sanity", ...tags);

  if (!isSanityConfigured) return null;
  return client.fetch<T>(query, params);
}
