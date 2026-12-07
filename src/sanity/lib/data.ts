import "server-only";
/**
 * Typed data access for pages. Each function names the document types it
 * reads as cache tags, so a publish refreshes exactly the pages it affects.
 *
 * Every function returns null / [] when Sanity isn't configured yet, so the
 * site still builds and renders empty states.
 */
import { sanityFetch } from "./fetch";
import {
  articleQuery,
  articleSlugsQuery,
  articlesQuery,
  caseStudiesQuery,
  caseStudyQuery,
  caseStudySlugsQuery,
  homeQuery,
  serviceOptionsQuery,
  servicesPageQuery,
  settingsQuery,
  sitemapQuery,
  teamQuery,
  workFiltersQuery,
} from "./queries";
import type {
  ArticleQueryResult,
  ArticleSlugsQueryResult,
  ArticlesQueryResult,
  CaseStudiesQueryResult,
  CaseStudyQueryResult,
  CaseStudySlugsQueryResult,
  HomeQueryResult,
  ServiceOptionsQueryResult,
  ServicesPageQueryResult,
  SettingsQueryResult,
  SitemapQueryResult,
  TeamQueryResult,
  WorkFiltersQueryResult,
} from "../types";

// Case study cards dereference pillar, industry and services, so any change
// to those can change what a card shows.
const WORK_TAGS = ["caseStudy", "pillar", "service", "industry"];

export const getSettings = () =>
  sanityFetch<SettingsQueryResult>({ query: settingsQuery, tags: ["siteSettings"] });

export const getHome = () =>
  sanityFetch<HomeQueryResult>({ query: homeQuery, tags: WORK_TAGS, scheduled: true });

export type WorkFilters = {
  pillar?: string | null;
  service?: string | null;
  industry?: string | null;
  medium?: string | null;
};

export async function getCaseStudies(filters: WorkFilters = {}) {
  const params = {
    pillar: filters.pillar ?? null,
    service: filters.service ?? null,
    industry: filters.industry ?? null,
    medium: filters.medium ?? null,
  };
  return (
    (await sanityFetch<CaseStudiesQueryResult>({
      query: caseStudiesQuery,
      params,
      tags: WORK_TAGS,
      scheduled: true,
    })) ?? []
  );
}

export const getWorkFilters = () =>
  sanityFetch<WorkFiltersQueryResult>({ query: workFiltersQuery, tags: WORK_TAGS, scheduled: true });

export const getCaseStudy = (slug: string) =>
  sanityFetch<CaseStudyQueryResult>({
    query: caseStudyQuery,
    params: { slug },
    tags: [...WORK_TAGS, `caseStudy:${slug}`],
    scheduled: true,
  });

export async function getCaseStudySlugs() {
  return (
    (await sanityFetch<CaseStudySlugsQueryResult>({
      query: caseStudySlugsQuery,
      tags: ["caseStudy"],
      scheduled: true,
    })) ?? []
  );
}

export async function getServicesPage() {
  return (
    (await sanityFetch<ServicesPageQueryResult>({
      query: servicesPageQuery,
      tags: WORK_TAGS,
      scheduled: true,
    })) ?? []
  );
}

export async function getServiceOptions() {
  return (
    (await sanityFetch<ServiceOptionsQueryResult>({
      query: serviceOptionsQuery,
      tags: ["service", "pillar"],
    })) ?? []
  );
}

export async function getTeam() {
  return (await sanityFetch<TeamQueryResult>({ query: teamQuery, tags: ["teamMember"] })) ?? [];
}

export async function getArticles() {
  return (
    (await sanityFetch<ArticlesQueryResult>({
      query: articlesQuery,
      tags: ["article", "teamMember"],
      scheduled: true,
    })) ?? []
  );
}

export const getArticle = (slug: string) =>
  sanityFetch<ArticleQueryResult>({
    query: articleQuery,
    params: { slug },
    tags: ["article", "teamMember", `article:${slug}`],
    scheduled: true,
  });

export async function getArticleSlugs() {
  return (
    (await sanityFetch<ArticleSlugsQueryResult>({
      query: articleSlugsQuery,
      tags: ["article"],
      scheduled: true,
    })) ?? []
  );
}

export const getSitemapEntries = () =>
  sanityFetch<SitemapQueryResult>({ query: sitemapQuery, tags: ["caseStudy", "article"], scheduled: true });

// ---------- Derived helpers ----------

type CaseStudy = NonNullable<CaseStudyQueryResult>;

/**
 * The cross-media morph renders only when the case study touches 3+ media
 * and the block has 3+ moments with images (brief §7.5).
 */
export function shouldShowMorph(
  caseStudy: Pick<CaseStudy, "mediaTouched">,
  block: { moments: { image: { asset: unknown } | null }[] | null },
) {
  const media = caseStudy.mediaTouched?.length ?? 0;
  const moments = block.moments?.filter((m) => m.image?.asset).length ?? 0;
  return media >= 3 && moments >= 3;
}
