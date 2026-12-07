"use client";

import { useId, useState } from "react";

/**
 * Human + AI toggle. Off: the finished work speaks for itself. On: the
 * section turns over to show the process layer underneath: what AI
 * accelerated and what people directed. Colors, the reveal and the drawn
 * current line all transition; with reduced motion they simply switch.
 */
export function HumanAiToggle({ children }: { children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const id = useId();

  return (
    <section
      aria-labelledby={`${id}-h`}
      className={`relative overflow-hidden border border-line p-6 transition-colors duration-(--duration-slow) ease-(--ease-current) md:p-12 ${on ? "surface-dark" : "bg-bg"}`}
    >
      {/* The current: a line that sweeps across as the process layer opens. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 origin-left bg-accent transition-transform duration-(--duration-slow) ease-(--ease-current)"
        style={{ transform: `scaleX(${on ? 1 : 0})` }}
      />

      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="eyebrow transition-colors duration-(--duration-slow)">How it was made</p>
          <h2 id={`${id}-h`} className="mt-2 text-title-3 transition-colors duration-(--duration-slow)">
            Human + AI
          </h2>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-controls={`${id}-panel`}
          onClick={() => setOn((v) => !v)}
          className="flex min-h-11 items-center gap-3 font-medium text-heading transition-colors duration-(--duration-slow)"
        >
          <span>Show the AI layer</span>
          <span
            aria-hidden="true"
            className={`relative h-7 w-12 rounded-full border transition-colors duration-(--duration-base) ${on ? "border-primary-brand-1 bg-primary-brand-1" : "border-field bg-primary-light-3"}`}
          >
            <span
              className={`absolute top-0.5 size-5.5 rounded-full bg-primary-light-1 shadow-soft transition-transform duration-(--duration-base) ease-(--ease-current) ${on ? "translate-x-5.5" : "translate-x-0.5"}`}
            />
          </span>
        </button>
      </div>

      {/* Collapses to zero height when off; inert so it's skipped by keyboard and screen readers. */}
      <div
        id={`${id}-panel`}
        inert={!on}
        className="grid transition-[grid-template-rows,opacity] duration-(--duration-slow) ease-(--ease-current)"
        style={{ gridTemplateRows: on ? "1fr" : "0fr", opacity: on ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className="max-w-prose pt-8 text-body-l [&_p]:transition-colors">{children}</div>
        </div>
      </div>
    </section>
  );
}
