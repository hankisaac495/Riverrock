/**
 * On-demand revalidation, called by a Sanity webhook on publish/unpublish/delete.
 *
 * Sanity webhook setup (sanity.io/manage → API → Webhooks):
 *   URL:        https://<site>/api/revalidate
 *   Trigger on: Create, Update, Delete
 *   Filter:     (leave empty)
 *   Projection: {_type, "slug": slug.current}
 *   Secret:     same value as SANITY_REVALIDATE_SECRET
 *
 * Each cached query is tagged with the document types it reads (see
 * src/sanity/lib/fetch.ts), so publishing a caseStudy refreshes every page
 * that lists or shows case studies. Expiry is immediate ({ expire: 0 }):
 * the next visitor gets the new content, never the old.
 */
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";

type WebhookPayload = { _type?: string; slug?: string };

export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ message: "SANITY_REVALIDATE_SECRET is not set" }, { status: 500 });
  }

  try {
    // `true`: wait briefly so the Content Lake has the new version before we refetch.
    const { isValidSignature, body } = await parseBody<WebhookPayload>(req, secret, true);

    if (!isValidSignature) {
      return Response.json({ message: "Invalid signature" }, { status: 401 });
    }
    if (!body?._type) {
      return Response.json({ message: "Missing _type in payload" }, { status: 400 });
    }

    const tags = [body._type];
    if (body.slug) tags.push(`${body._type}:${body.slug}`);
    for (const tag of tags) revalidateTag(tag, { expire: 0 });

    return Response.json({ revalidated: tags, now: Date.now() });
  } catch (err) {
    console.error("[revalidate]", err);
    return Response.json({ message: "Error revalidating" }, { status: 500 });
  }
}
