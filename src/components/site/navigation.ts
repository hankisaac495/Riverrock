import type { SettingsQueryResult } from "@/sanity/types";
import { sectionsShown } from "@/lib/sections";

export type NavItem = { label: string; href: string };

const FALLBACK_NAV: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
];

const inSection = (href: string, base: string) => href === base || href.startsWith(`${base}/`) || href.startsWith(`${base}?`);

/**
 * Main nav from Site settings. Links into Work or Insights are dropped while
 * that section is hidden; Insights is added when it's switched on.
 */
export function navItems(settings: SettingsQueryResult): NavItem[] {
  const shown = sectionsShown(settings);
  const items = (settings?.nav ?? [])
    .filter((item): item is { _key: string; label: string; href: string } => Boolean(item.label && item.href))
    .map(({ label, href }) => ({ label, href }));
  const nav = (items.length ? items : FALLBACK_NAV).filter(
    (i) => (shown.work || !inSection(i.href, "/work")) && (shown.insights || !inSection(i.href, "/insights")),
  );
  if (shown.insights && !nav.some((i) => i.href === "/insights")) {
    return [...nav, { label: "Insights", href: "/insights" }];
  }
  return nav;
}
