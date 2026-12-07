"use client";

import { useId, useState } from "react";
import { SanityImage, type SanityImageValue } from "@/components/SanityImage";

/** Drag (or use arrow keys on) the slider to reveal the "after" image. */
export function BeforeAfter({
  before,
  after,
  caption,
}: {
  before: SanityImageValue;
  after: SanityImageValue;
  caption: string | null;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure>
      <div className="relative aspect-[8/5] overflow-hidden bg-bg-alt">
        <SanityImage image={before} fill sizes="(min-width: 1152px) 72rem, 100vw" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <SanityImage image={after} fill sizes="(min-width: 1152px) 72rem, 100vw" />
        </div>
        <div aria-hidden="true" className="absolute inset-y-0 w-0.5 bg-white shadow" style={{ left: `${pos}%` }} />
        <span className="absolute top-3 left-3 bg-secondary-dark-1/85 px-2 py-1 text-body-s font-medium text-secondary-light-1">
          Before
        </span>
        <span className="absolute top-3 right-3 bg-secondary-dark-1/85 px-2 py-1 text-body-s font-medium text-secondary-light-1">
          After
        </span>
      </div>
      <label htmlFor={id} className="sr-only">
        Reveal the after image
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${100 - pos}% after`}
        className="mt-4 w-full accent-(--color-accent)"
      />
      {caption && <figcaption className="mt-2 text-body-s text-body">{caption}</figcaption>}
    </figure>
  );
}
