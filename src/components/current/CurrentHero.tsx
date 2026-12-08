import { Fragment } from "react";
import { CurrentLayer } from "./CurrentLayer";
import { Riverbed } from "./Riverbed";
import type { CurrentVariant } from "./flowField";

/**
 * "The Current": the home hero. A riverbed of long flowing lines (static SVG,
 * the fallback) that comes alive once the lazy canvas takes over. The
 * headline drifts and settles into place.
 */
export function CurrentHero({
  children,
  variant = "home",
  className = "",
}: {
  children: React.ReactNode;
  variant?: CurrentVariant;
  className?: string;
}) {
  return (
    <section aria-labelledby="hero-heading" className={`current-hero relative isolate overflow-hidden ${className}`}>
      <div className="current-backdrop absolute inset-0 -z-10">
        <Riverbed variant={variant} className="absolute inset-0 h-full w-full" />
        <CurrentLayer variant={variant} />
      </div>
      {children}
    </section>
  );
}

/**
 * Splits a headline into words that drift in one after another (CSS only).
 * Each sentence starts on its own line; a sentence wraps only if it can't fit.
 */
export function SettlingText({ text }: { text: string }) {
  const sentences = text.trim().split(/(?<=[.!?])\s+/);
  let n = 0;
  return (
    <>
      {sentences.map((sentence, s) => {
        const words = sentence.split(/\s+/);
        return (
          <Fragment key={s}>
            {/* Space between sentences, so the text reads correctly to screen readers and search. */}
            {s > 0 && " "}
            <span className="block">
              {words.map((word, i) => (
                <span key={i} className="settle-word" style={{ animationDelay: `${120 + n++ * 90}ms` }}>
                  {word}
                  {i < words.length - 1 ? " " : ""}
                </span>
              ))}
            </span>
          </Fragment>
        );
      })}
    </>
  );
}
