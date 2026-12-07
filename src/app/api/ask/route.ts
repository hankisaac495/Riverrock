import { FEATURES } from "@/lib/features";

/**
 * Ask River Rock (after launch; see lib/features.ts). Reserved endpoint:
 * 404 while the feature is off, 501 once switched on until it's built.
 *
 * TODO(after launch): answer from the site's content (Sanity), with the
 * model's API key in Vercel env vars and rate limiting like the contact form.
 */
export async function POST() {
  if (!FEATURES.askRiverRock) return new Response(null, { status: 404 });
  return Response.json({ message: "Ask River Rock isn't available yet." }, { status: 501 });
}
