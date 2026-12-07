import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "../env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Next.js caches with "use cache" + tags (see ./fetch.ts), so the API CDN is
  // skipped: a webhook revalidation must never be answered by a stale CDN copy.
  useCdn: false,
  perspective: "published",
});
