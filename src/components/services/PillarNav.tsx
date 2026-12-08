"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";

type Item = { slug: string; name: string };

/**
 * Section nav for the Services page. Sticks below the header and underlines
 * the section in view. Plain anchor links, so it works without JavaScript.
 * 57px tall (min-h-14 + border); sections offset their anchors by that.
 *
 * Clicking a link glides the page to the section (ease-in-out, longer for
 * longer jumps) instead of jumping. Reduced motion, modified clicks and
 * no-JS keep the browser's instant jump. Scrolling by hand cancels the glide.
 */

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const px = (v: string) => parseFloat(v) || 0;
export function PillarNav({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const glide = useRef<{ raf: number; cancel: () => void } | null>(null);

  useEffect(() => () => glide.current?.cancel(), []);

  function onClick(e: MouseEvent<HTMLAnchorElement>, slug: string) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = document.getElementById(slug);
    if (!el) return;
    e.preventDefault();
    glide.current?.cancel();

    // Same resting place as the browser's own jump: scroll-padding + scroll-margin.
    const offset = px(getComputedStyle(document.documentElement).scrollPaddingTop) + px(getComputedStyle(el).scrollMarginTop);
    const from = window.scrollY;
    const to = Math.max(0, Math.min(from + el.getBoundingClientRect().top - offset, document.documentElement.scrollHeight - window.innerHeight));
    const distance = to - from;
    const duration = Math.min(1100, Math.max(400, 300 + Math.abs(distance) * 0.3));
    let start = -1; // set on the first frame

    const stopEvents = ["wheel", "touchstart", "keydown"] as const;
    const cancel = () => {
      cancelAnimationFrame(state.raf);
      stopEvents.forEach((t) => window.removeEventListener(t, cancel));
      glide.current = null;
    };
    const state = { raf: 0, cancel };
    glide.current = state;
    stopEvents.forEach((t) => window.addEventListener(t, cancel, { passive: true }));

    const step = (now: number) => {
      if (start < 0) start = now;
      const t = Math.min(1, (now - start) / duration);
      window.scrollTo(0, from + distance * easeInOutCubic(t));
      if (t < 1) {
        state.raf = requestAnimationFrame(step);
        return;
      }
      cancel();
      history.pushState(null, "", `#${slug}`);
      // Move keyboard and screen reader focus to the section, as a jump would.
      el.focus({ preventScroll: true });
    };
    state.raf = requestAnimationFrame(step);
  }

  useEffect(() => {
    const sections = items.map((i) => document.getElementById(i.slug)).filter((el): el is HTMLElement => !!el);
    let raf = 0;
    const update = () => {
      raf = 0;
      // The section whose top has passed the bottom of the header + this bar.
      const line = (document.querySelector("[data-pillar-nav]")?.getBoundingClientRect().bottom ?? 0) + 8;
      let active: string | null = null;
      for (const el of sections) if (el.getBoundingClientRect().top <= line) active = el.id;
      setCurrent(active);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav
      aria-label="Service pillars"
      data-pillar-nav
      className="sticky top-(--header-h) z-30 border-b border-line bg-primary-light-1"
    >
      <ul className="mx-auto flex max-w-content gap-5 overflow-x-auto px-gutter whitespace-nowrap sm:gap-10">
        {items.map((item) => (
          <li key={item.slug}>
            <a
              href={`#${item.slug}`}
              onClick={(e) => onClick(e, item.slug)}
              aria-current={current === item.slug ? "location" : undefined}
              className="flex min-h-14 items-center font-medium sm:text-body-l underline-offset-8 hover:underline hover:decoration-accent hover:decoration-2 aria-[current=location]:text-heading aria-[current=location]:underline aria-[current=location]:decoration-accent aria-[current=location]:decoration-2"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
