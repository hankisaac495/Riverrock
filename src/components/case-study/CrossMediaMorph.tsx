"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { SanityImage, type SanityImageValue } from "@/components/SanityImage";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { MEDIA_TYPES } from "@/sanity/schemaTypes/objects/mediaTypes";

type Moment = { _key: string; medium: string | null; caption: string | null; image: SanityImageValue };

const label = (m: string | null) => MEDIA_TYPES.find((t) => t.value === m)?.title ?? m ?? "";

/**
 * "One idea, every medium". One brand moment, morphing from medium to medium.
 *
 * Position is continuous (0 … moments-1): drag across the image or the
 * slider and each moment dissolves into the next through a liquid
 * displacement (an SVG filter), then eases to the nearest medium on release.
 * Keyboard steps a whole medium at a time. Reduced motion: plain crossfade,
 * no distortion, no easing.
 */
export function CrossMediaMorph({ heading, moments }: { heading: string | null; moments: Moment[] }) {
  const id = useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const [pos, setPos] = useState(0);
  const posRef = useRef(0);
  const tween = useRef<number>(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const max = moments.length - 1;
  const nearest = Math.round(pos);

  const apply = useCallback(
    (p: number) => {
      posRef.current = p;
      setPos(p);
      // Distortion peaks halfway between two media, and is zero on a medium.
      const between = Math.sin((p % 1) * Math.PI);
      dispRef.current?.setAttribute("scale", reduced ? "0" : String(between * 70));
      turbRef.current?.setAttribute("seed", String(Math.floor(p) + 1));
    },
    [reduced],
  );

  const animateTo = useCallback(
    (target: number) => {
      cancelAnimationFrame(tween.current);
      const t = Math.max(0, Math.min(max, target));
      if (reduced) return apply(t);
      const from = posRef.current;
      const start = performance.now();
      const dur = 650;
      const step = (now: number) => {
        const k = Math.min(1, (now - start) / dur);
        const e = 1 - (1 - k) ** 3;
        apply(from + (t - from) * e);
        if (k < 1) tween.current = requestAnimationFrame(step);
      };
      tween.current = requestAnimationFrame(step);
    },
    [apply, max, reduced],
  );

  useEffect(() => () => cancelAnimationFrame(tween.current), []);

  // Drag across the image to scrub (pointer only; keyboard uses the slider).
  const drag = useRef<{ x: number; p: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    cancelAnimationFrame(tween.current);
    drag.current = { x: e.clientX, p: posRef.current };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current || !stageRef.current) return;
    const width = stageRef.current.getBoundingClientRect().width;
    const delta = ((drag.current.x - e.clientX) / width) * 1.6;
    apply(Math.max(0, Math.min(max, drag.current.p + delta)));
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    drag.current = null;
    animateTo(Math.round(posRef.current));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: nearest + 1,
      ArrowUp: nearest + 1,
      PageUp: nearest + 1,
      ArrowLeft: nearest - 1,
      ArrowDown: nearest - 1,
      PageDown: nearest - 1,
      Home: 0,
      End: max,
    };
    if (e.key in keys) {
      e.preventDefault();
      animateTo(keys[e.key]);
    }
  };

  const current = moments[nearest];

  return (
    <section aria-labelledby={`${id}-h`}>
      <p className="eyebrow">Cross-media</p>
      <h2 id={`${id}-h`} className="mt-3 text-title-2">
        {heading || "One idea, every medium"}
      </h2>

      {/* The liquid displacement used between media. */}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <filter id={`${id}-morph`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence ref={turbRef} type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="2" seed="1" />
          <feDisplacementMap ref={dispRef} in="SourceGraphic" scale="0" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="mt-10 grid gap-10 md:grid-cols-[3fr_2fr] md:items-center">
        <div
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onDragStart={(e) => e.preventDefault()}
          className="relative aspect-square cursor-grab touch-pan-y overflow-hidden bg-bg-alt select-none active:cursor-grabbing"
        >
          <div className="absolute inset-0" style={{ filter: reduced ? undefined : `url(#${id}-morph)` }}>
            {moments.map((m, i) => {
              const d = Math.abs(pos - i);
              const opacity = Math.max(0, 1 - d);
              return (
                <div
                  key={m._key}
                  className="absolute inset-0"
                  style={{
                    opacity,
                    transform: reduced ? undefined : `scale(${1 + Math.min(d, 1) * 0.06})`,
                    visibility: opacity === 0 ? "hidden" : undefined,
                  }}
                  aria-hidden={i !== nearest}
                >
                  <SanityImage image={m.image} fill sizes="(min-width: 768px) 44rem, 100vw" />
                </div>
              );
            })}
          </div>
          <span className="tag absolute bottom-4 left-4">{label(current?.medium)}</span>
        </div>

        <div>
          <label htmlFor={`${id}-range`} className="eyebrow">
            Drag through the media
          </label>
          <input
            id={`${id}-range`}
            type="range"
            min={0}
            max={max}
            step={0.01}
            value={pos}
            onChange={(e) => {
              cancelAnimationFrame(tween.current);
              apply(Number(e.target.value));
            }}
            onPointerUp={() => animateTo(Math.round(posRef.current))}
            onKeyDown={onKeyDown}
            aria-valuetext={label(current?.medium)}
            className="mt-4 w-full accent-(--color-accent)"
          />
          <ol className="mt-6 flex flex-wrap gap-2" aria-label="Media">
            {moments.map((m, i) => (
              <li key={m._key}>
                <button
                  type="button"
                  aria-pressed={i === nearest}
                  onClick={() => animateTo(i)}
                  className="min-h-11 border border-field px-4 font-medium text-heading transition-colors duration-(--duration-fast) aria-pressed:border-secondary-dark-1 aria-pressed:bg-secondary-dark-1 aria-pressed:text-secondary-light-1"
                >
                  {label(m.medium)}
                </button>
              </li>
            ))}
          </ol>
          <p aria-live="polite" className="mt-8 border-l-4 border-accent pl-4 text-body-l">
            <span className="font-semibold text-heading">{label(current?.medium)}</span>
            {current?.caption ? `: ${current.caption}` : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
