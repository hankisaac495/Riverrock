"use client";

import { useId, useState } from "react";

/**
 * Human + AI toggle: reveals what AI accelerated and what people directed.
 * Phase 3 is the plain version; phase 4 gives it the signature treatment.
 */
export function HumanAiToggle({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const id = useId();

  return (
    <section aria-labelledby={`${id}-h`} className="border border-line bg-bg p-6 md:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id={`${id}-h`} className="text-title-3">
          Human + AI
        </h2>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-controls={`${id}-panel`}
          onClick={() => setOn((v) => !v)}
          className="flex min-h-11 items-center gap-3 font-medium"
        >
          <span>Show how the work was made</span>
          <span
            aria-hidden="true"
            className={`relative h-7 w-12 rounded-full border transition-colors duration-(--duration-base) ${on ? "border-primary-brand-1 bg-primary-brand-1" : "border-field bg-primary-light-3"}`}
          >
            <span
              className={`absolute top-1 size-5 rounded-full bg-primary-light-1 shadow-soft transition-transform duration-(--duration-base) ${on ? "translate-x-6" : "translate-x-1"}`}
            />
          </span>
        </button>
      </div>
      <div id={`${id}-panel`} hidden={!on} className="mt-6 max-w-prose">
        {children}
      </div>
    </section>
  );
}
