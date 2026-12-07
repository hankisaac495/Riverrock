import { CurrentLayer } from "./CurrentLayer";
import { Riverbed } from "./Riverbed";

/**
 * "The Current": the home hero. A riverbed of long flowing lines (static SVG,
 * the fallback) that comes alive once the lazy canvas takes over. The
 * headline drifts and settles into place.
 */
export function CurrentHero({ children }: { children: React.ReactNode }) {
  return (
    <section aria-labelledby="hero-heading" className="current-hero relative isolate overflow-hidden">
      <div className="current-backdrop absolute inset-0 -z-10">
        <Riverbed className="absolute inset-0 h-full w-full" />
        <CurrentLayer />
      </div>
      {children}
    </section>
  );
}

/** Splits a headline into words that drift in one after another (CSS only). */
export function SettlingText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="settle-word" style={{ animationDelay: `${120 + i * 90}ms` }}>
          {word}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
