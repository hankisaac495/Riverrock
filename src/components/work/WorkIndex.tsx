"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useId } from "react";
import { MEDIA_TYPES } from "@/sanity/schemaTypes/objects/mediaTypes";
import { CaseStudyGrid, type CaseStudyCardData } from "./CaseStudyCard";

type Option = { slug: string | null; name: string | null };
export type WorkFilterOptions = {
  pillars: Option[];
  services: Option[];
  industries: Option[];
  media: string[];
};

const FILTER_KEYS = ["pillar", "service", "industry", "medium"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

const mediumLabel = (value: string) => MEDIA_TYPES.find((m) => m.value === value)?.title ?? value;

/**
 * Work index with filters. All visible case studies are already on the page,
 * so filtering is instant; the URL keeps the filters (shareable, back button).
 */
export function WorkIndex({ items, options }: { items: CaseStudyCardData[]; options: WorkFilterOptions }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const id = useId();

  const active = Object.fromEntries(FILTER_KEYS.map((k) => [k, searchParams.get(k) ?? ""])) as Record<FilterKey, string>;

  const filtered = items.filter(
    (item) =>
      (!active.pillar || item.pillar?.slug === active.pillar) &&
      (!active.service || item.services?.some((s) => s.slug === active.service)) &&
      (!active.industry || item.industry?.slug === active.industry) &&
      (!active.medium || item.mediaTouched?.includes(active.medium)),
  );

  function setFilter(key: FilterKey, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  const anyActive = FILTER_KEYS.some((k) => active[k]);

  const selects: { key: FilterKey; label: string; all: string; options: { value: string; label: string }[] }[] = [
    { key: "pillar", label: "Pillar", all: "All pillars", options: toOptions(options.pillars) },
    { key: "service", label: "Service", all: "All services", options: toOptions(options.services) },
    { key: "industry", label: "Industry", all: "All industries", options: toOptions(options.industries) },
    {
      key: "medium",
      label: "Medium",
      all: "All media",
      options: options.media.map((m) => ({ value: m, label: mediumLabel(m) })),
    },
  ];

  return (
    <>
      <form
        role="search"
        aria-label="Filter work"
        className="flex flex-wrap items-end gap-4 border-y border-line py-6"
        onSubmit={(e) => e.preventDefault()}
      >
        {selects
          .filter((s) => s.options.length > 0)
          .map((s) => (
            <div key={s.key} className="flex min-w-40 flex-1 flex-col gap-1 sm:flex-none">
              <label htmlFor={`${id}-${s.key}`} className="text-step--1 font-medium">
                {s.label}
              </label>
              <select
                id={`${id}-${s.key}`}
                value={active[s.key]}
                onChange={(e) => setFilter(s.key, e.target.value)}
                className="min-h-11 rounded-md border border-stone-400 bg-surface px-3"
              >
                <option value="">{s.all}</option>
                {s.options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        {anyActive && (
          <button
            type="button"
            onClick={() => router.replace(pathname, { scroll: false })}
            className="min-h-11 px-2 font-medium text-accent-text underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </form>

      <p role="status" className="mt-6 text-muted">
        {anyActive ? `Showing ${filtered.length} of ${items.length} projects` : `${items.length} projects`}
      </p>

      <div className="mt-8">
        {filtered.length > 0 ? (
          <CaseStudyGrid items={filtered} headingLevel="h2" />
        ) : (
          <p className="py-16 text-step-1">
            Nothing matches all of those filters yet.{" "}
            <button
              type="button"
              onClick={() => router.replace(pathname, { scroll: false })}
              className="text-accent-text underline underline-offset-4"
            >
              See all work
            </button>
          </p>
        )}
      </div>
    </>
  );
}

function toOptions(list: Option[]) {
  return list.filter((o) => o.slug && o.name).map((o) => ({ value: o.slug as string, label: o.name as string }));
}
