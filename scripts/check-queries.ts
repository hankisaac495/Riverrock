/* eslint-disable @typescript-eslint/no-explicit-any -- test script: query results are checked at runtime below */
/**
 * Runs every GROQ query against the seed content, locally (no Sanity project
 * needed), and checks the results the templates depend on.
 *
 *   npm run check:queries
 */
import assert from "node:assert/strict";
import { parse, evaluate } from "groq-js";
import { allDocuments } from "../seed/content.ts";
import * as q from "../src/sanity/lib/queries.ts";

// Stand-in image assets, the way Sanity stores them.
const assets = new Map<string, Record<string, unknown>>();
function swapAssets(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(swapAssets);
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if (typeof obj._sanityAsset === "string") {
      const id = `image-${obj._sanityAsset.replace(/\W/g, "")}-1600x1000-jpg`;
      assets.set(id, {
        _id: id,
        _type: "sanity.imageAsset",
        url: `https://cdn.sanity.io/images/test/production/${id}.jpg`,
        originalFilename: obj._sanityAsset,
        metadata: { lqip: "data:image/jpeg;base64,AAAA", dimensions: { width: 1600, height: 1000, aspectRatio: 1.6 } },
      });
      return { _type: "reference", _ref: id };
    }
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, swapAssets(v)]));
  }
  return value;
}

const dataset = [...allDocuments.map(swapAssets), ...assets.values()] as Record<string, unknown>[];
// A scheduled (future) case study, which must stay hidden everywhere.
dataset.push({
  _id: "test-scheduled",
  _type: "caseStudy",
  title: "Scheduled",
  slug: { current: "scheduled" },
  oneLineResult: "x",
  featured: true,
  pillar: { _type: "reference", _ref: "pillar-craft" },
  publishedAt: "2999-01-01T00:00:00Z",
});

async function run<T = any>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  return (await (await evaluate(parse(query, { params }), { dataset, params })).get()) as T;
}

const noFilters = { pillar: null, service: null, industry: null, medium: null };
let checks = 0;
const ok = (cond: unknown, msg: string) => {
  assert.ok(cond, msg);
  checks++;
};

// Settings
const settings = await run(q.settingsQuery);
ok(settings.tagline === "Shaped by the current. Positioned to endure.", "settings: tagline");
ok(settings.nav.length === 4, "settings: 4 nav items");
ok(settings.showWork === false && settings.showInsights === false, "settings: Work and Insights hidden");

// Home
const home = await run(q.homeQuery);
ok(home.pillars.map((p: any) => p.name).join() === "Coherence,Craft,Systems,Momentum", "home: pillars in order");
ok(home.featured.length === 2, "home: 2 featured (scheduled one hidden)");
ok(home.featured.every((c: any) => c.heroImage?.asset?.url), "home: cards have hero image URLs");

// Work index + filters
const all = await run(q.caseStudiesQuery, noFilters);
ok(all.length === 3, "work: 3 visible case studies");
ok(all[0].slug === "harbor-lane", "work: newest first");
const bySystems = await run(q.caseStudiesQuery, { ...noFilters, pillar: "systems" });
ok(bySystems.length === 1 && bySystems[0].slug === "northfield-analytics", "work: pillar filter");
const byService = await run(q.caseStudiesQuery, { ...noFilters, service: "omni-channel-campaigns" });
ok(byService.length === 2, "work: service filter");
const byMedium = await run(q.caseStudiesQuery, { ...noFilters, medium: "print" });
ok(byMedium.length === 2, "work: media filter");
const byIndustry = await run(q.caseStudiesQuery, { ...noFilters, industry: "technology" });
ok(byIndustry.length === 1, "work: industry filter");

const filters = await run(q.workFiltersQuery);
ok(filters.pillars.length === 3, "filters: only pillars with work (Momentum has none)");
ok(filters.services.length === 7, "filters: services in use");
ok(filters.industries.length === 3, "filters: only industries with work");
ok(filters.media.includes("conversational") && filters.media.length === 8, "filters: unique media");

// Case study
const harbor = await run(q.caseStudyQuery, { slug: "harbor-lane" });
ok(harbor.title.startsWith("Harbor Lane"), "case study: by slug");
ok(harbor.execution.length === 4, "case study: 4 execution blocks in editor order");
ok(harbor.execution[0]._type === "imageGrid" && harbor.execution[0].images.length === 2, "case study: image grid");
const morph = harbor.execution.find((b: any) => b._type === "crossMediaMorph");
ok(morph.moments.length === 5 && morph.moments[0].image.asset.url, "case study: morph moments with images");
ok(harbor.testimonial?.quote, "case study: approved testimonial shown");
ok(harbor.humanAiNotes?.length === 2, "case study: human + AI notes");
ok(harbor.related.length === 2, "case study: auto related work fills with other work");
ok(harbor.related[0].slug === "national-association-one-voice", "related: shared service ranks first");
ok(!harbor.related.some((r: any) => r.slug === "harbor-lane" || r.slug === "scheduled"), "related: excludes self and scheduled");

const northfield = await run(q.caseStudyQuery, { slug: "northfield-analytics" });
ok(northfield.testimonial === null, "case study: unapproved testimonial hidden");
ok(northfield.execution[0].before.asset.url && northfield.execution[0].after.asset.url, "case study: before/after");

const meridian = await run(q.caseStudyQuery, { slug: "national-association-one-voice" });
ok(meridian.client == null, "case study: NDA work has no client");
ok(meridian.humanAiNotes == null, "case study: no human + AI notes");
ok(meridian.related[0].slug === "harbor-lane", "related: ranked by shared tags");

ok((await run(q.caseStudyQuery, { slug: "scheduled" })) === null, "case study: scheduled one is 404");
ok((await run(q.caseStudySlugsQuery)).length === 3, "case study slugs");

// Services
const servicesPage = await run(q.servicesPageQuery);
ok(servicesPage.length === 4, "services: 4 pillars");
ok(servicesPage.reduce((n: number, p: any) => n + p.services.length, 0) === 7, "services: 7 services");
ok(servicesPage.find((p: any) => p.slug === "craft").work[0].slug === "harbor-lane", "services: linked work");
const options = await run(q.serviceOptionsQuery);
ok(options.length === 7 && options[0].name === "Brand Strategy & Positioning", "contact: service options in pillar order");

// About + insights + sitemap
ok((await run(q.teamQuery)).length === 2, "team");
const articles = await run(q.articlesQuery);
ok(articles.length === 1 && articles[0].author.name, "articles");
const article = await run(q.articleQuery, { slug: articles[0].slug });
ok(article.body.length === 3, "article body");
const sitemap = await run(q.sitemapQuery);
ok(sitemap.caseStudies.length === 3 && sitemap.articles.length === 1, "sitemap");

console.log(`All ${checks} query checks passed.`);
