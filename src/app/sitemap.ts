import type { MetadataRoute } from "next";
import { sectionsShown } from "@/lib/sections";
import { absoluteUrl } from "@/lib/site";
import { getSettings, getSitemapEntries } from "@/sanity/lib/data";

/**
 * Every public page. Work and Insights (index and entries) are listed only
 * while their Site settings switches are on. Cached with the Sanity data it
 * reads, so a publish or a switch change refreshes it.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, entries] = await Promise.all([getSettings(), getSitemapEntries()]);
  const shown = sectionsShown(settings);

  const pages: MetadataRoute.Sitemap = ["/", "/services", "/approach", "/about", "/contact"].map((path) => ({
    url: absoluteUrl(path),
  }));

  if (shown.work) {
    pages.push({ url: absoluteUrl("/work") });
    for (const c of entries?.caseStudies ?? []) {
      if (c.slug) pages.push({ url: absoluteUrl(`/work/${c.slug}`), lastModified: c._updatedAt });
    }
  }
  if (shown.insights) {
    pages.push({ url: absoluteUrl("/insights") });
    for (const a of entries?.articles ?? []) {
      if (a.slug) pages.push({ url: absoluteUrl(`/insights/${a.slug}`), lastModified: a._updatedAt });
    }
  }
  return pages;
}
