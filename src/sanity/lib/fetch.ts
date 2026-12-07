import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { QueryParams } from "next-sanity";
import { client } from "./client";
import { isSanityConfigured } from "../env";

/**
 * Cached GROQ fetch.
 *
 * Content is cached and tagged with the document types the query reads. When
 * an editor publishes, the Sanity webhook hits /api/revalidate, which expires
 * those tags, so the change shows on the next visit.
 *
 * `scheduled: true` is for queries that hide content with a future publish
 * date. Those re-check hourly so scheduled items appear on time even if
 * nothing else is published.
 */
export async function sanityFetch<T>({
  query,
  params = {},
  tags,
  scheduled = false,
}: {
  query: string;
  params?: QueryParams;
  tags: string[];
  scheduled?: boolean;
}): Promise<T | null> {
  "use cache";
  if (scheduled) cacheLife("hours");
  else cacheLife("max");
  cacheTag("sanity", ...tags);

  if (!isSanityConfigured) return null;
  return client.fetch<T>(query, params);
}
