/**
 * Runs the main queries against the live Sanity dataset and prints a summary.
 *   node --env-file=.env.local scripts/check-live.ts
 */
import { createClient } from "@sanity/client";
import * as q from "../src/sanity/lib/queries.ts";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-12-01",
  useCdn: false,
});
const none = { pillar: null, service: null, industry: null, medium: null };

const settings = await client.fetch(q.settingsQuery);
const home = await client.fetch(q.homeQuery);
const work = await client.fetch(q.caseStudiesQuery, none);
const filters = await client.fetch(q.workFiltersQuery);
const harbor = await client.fetch(q.caseStudyQuery, { slug: "harbor-lane" });
const northfield = await client.fetch(q.caseStudyQuery, { slug: "northfield-analytics" });
const services = await client.fetch(q.servicesPageQuery);
const team = await client.fetch(q.teamQuery);

console.log({
  tagline: settings?.tagline,
  featured: home.featured.map((c: { slug: string }) => c.slug),
  pillars: home.pillars.map((p: { name: string }) => p.name),
  work: work.map((c: { slug: string }) => c.slug),
  filterMedia: filters.media,
  harborBlocks: harbor?.execution?.map((b: { _type: string }) => b._type),
  harborHeroUrl: harbor?.heroImage?.asset?.url,
  harborRelated: harbor?.related?.map((c: { slug: string }) => c.slug),
  northfieldTestimonial: northfield?.testimonial,
  servicesPerPillar: services.map((p: { name: string; services: unknown[] }) => `${p.name}: ${p.services.length}`),
  team: team.length,
});
