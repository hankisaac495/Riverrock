import type { SettingsQueryResult } from "@/sanity/types";

export type NavItem = { label: string; href: string };

const FALLBACK_NAV: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
];

/** Main nav from Site settings, plus Insights when that section is switched on. */
export function navItems(settings: SettingsQueryResult): NavItem[] {
  const items = (settings?.nav ?? [])
    .filter((item): item is { _key: string; label: string; href: string } => Boolean(item.label && item.href))
    .map(({ label, href }) => ({ label, href }));
  const nav = items.length ? items : FALLBACK_NAV;
  if (settings?.showInsights && !nav.some((i) => i.href === "/insights")) {
    return [...nav, { label: "Insights", href: "/insights" }];
  }
  return nav;
}
