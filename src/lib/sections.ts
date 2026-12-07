import "server-only";
import { notFound } from "next/navigation";
import { getSettings } from "@/sanity/lib/data";
import type { SettingsQueryResult } from "@/sanity/types";

/**
 * Work and Insights are switched on in Site settings when they're ready.
 * Until then their pages 404 and nothing links to them; the content stays in Sanity.
 */
export type Section = "work" | "insights";

export function sectionsShown(settings: SettingsQueryResult): Record<Section, boolean> {
  return { work: settings?.showWork === true, insights: settings?.showInsights === true };
}

/** Call at the top of a Work or Insights page (and its metadata): 404s while the section is hidden. */
export async function requireSection(section: Section) {
  if (!sectionsShown(await getSettings())[section]) notFound();
}
