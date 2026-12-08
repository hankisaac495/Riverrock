"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { CurrentVariant } from "./flowField";

// Loaded only in the browser, only after the page is idle, and only for
// visitors who haven't asked for reduced motion.
const CurrentCanvas = dynamic(() => import("./CurrentCanvas"), { ssr: false });

export function CurrentLayer({ variant = "home" }: { variant?: CurrentVariant }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    let idle: number | undefined;
    const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const cancelRic = window.cancelIdleCallback ?? window.clearTimeout;

    // Start once the page has loaded and gone quiet (the riverbed's draw-in
    // covers the wait), or straight away if the visitor starts interacting.
    const go = () => {
      if (!mq.matches) setEnabled(true);
    };
    const schedule = () => {
      if (mq.matches) return setEnabled(false);
      const afterLoad = () => {
        timer = window.setTimeout(() => (idle = ric(go, { timeout: 2000 }) as number), 1200);
      };
      if (document.readyState === "complete") afterLoad();
      else window.addEventListener("load", afterLoad, { once: true });
    };
    const early = () => go();
    window.addEventListener("pointermove", early, { once: true, passive: true });
    window.addEventListener("scroll", early, { once: true, passive: true });
    schedule();
    mq.addEventListener("change", schedule);
    return () => {
      mq.removeEventListener("change", schedule);
      window.removeEventListener("pointermove", early);
      window.removeEventListener("scroll", early);
      if (timer !== undefined) window.clearTimeout(timer);
      if (idle !== undefined) cancelRic(idle);
    };
  }, []);

  return enabled ? <CurrentCanvas variant={variant} /> : null;
}
