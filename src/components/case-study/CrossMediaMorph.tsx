"use client";

import { useId, useState } from "react";
import { SanityImage, type SanityImageValue } from "@/components/SanityImage";
import { MEDIA_TYPES } from "@/sanity/schemaTypes/objects/mediaTypes";

type Moment = { _key: string; medium: string | null; caption: string | null; image: SanityImageValue };

const label = (m: string | null) => MEDIA_TYPES.find((t) => t.value === m)?.title ?? m ?? "";

/**
 * "One idea, every medium": a slider that steps one brand moment through
 * each medium. Phase 3 is the plain, accessible version; phase 4 adds the
 * morph transition.
 */
export function CrossMediaMorph({ heading, moments }: { heading: string | null; moments: Moment[] }) {
  const [index, setIndex] = useState(0);
  const id = useId();
  const current = moments[index];

  return (
    <section aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="text-title-2">
        {heading || "One idea, every medium"}
      </h2>

      <div className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr] md:items-center">
        <div className="relative aspect-square overflow-hidden bg-bg-alt">
          {moments.map((m, i) => (
            <div
              key={m._key}
              className="absolute inset-0 transition-opacity duration-(--duration-slow)"
              style={{ opacity: i === index ? 1 : 0 }}
              aria-hidden={i !== index}
            >
              <SanityImage image={m.image} fill sizes="(min-width: 768px) 48rem, 100vw" />
            </div>
          ))}
        </div>

        <div>
          <label htmlFor={`${id}-range`} className="font-medium">
            Medium
          </label>
          <input
            id={`${id}-range`}
            type="range"
            min={0}
            max={moments.length - 1}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-valuetext={label(current?.medium)}
            className="mt-3 w-full accent-(--color-accent)"
          />
          <ol className="mt-4 flex flex-wrap gap-2">
            {moments.map((m, i) => (
              <li key={m._key}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className="min-h-11 border border-field px-4 font-medium text-heading aria-pressed:border-secondary-dark-1 aria-pressed:bg-secondary-dark-1 aria-pressed:text-secondary-light-1"
                >
                  {label(m.medium)}
                </button>
              </li>
            ))}
          </ol>
          <p aria-live="polite" className="mt-6 text-body-l">
            <span className="font-semibold">{label(current?.medium)}</span>
            {current?.caption ? `: ${current.caption}` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
