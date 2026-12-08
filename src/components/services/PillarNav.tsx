"use client";

import { useEffect, useState } from "react";

type Item = { slug: string; name: string };

/**
 * Section nav for the Services page. Sticks below the header and underlines
 * the section in view. Plain anchor links, so it works without JavaScript.
 * 57px tall (min-h-14 + border); sections offset their anchors by that.
 */
export function PillarNav({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState<string | null>(null);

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
