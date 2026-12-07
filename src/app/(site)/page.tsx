// Scaffold placeholder: proves the token system, Barlow and the brand color
// are wired up. Phase 3 builds the real home page.

const swatches = [
  { name: "brand", className: "bg-brand" },
  { name: "brand-strong", className: "bg-brand-strong" },
  { name: "brand-soft", className: "bg-brand-soft" },
  { name: "river", className: "bg-river" },
  { name: "stone-900", className: "bg-stone-900" },
  { name: "stone-200", className: "bg-stone-200" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-content px-gutter">
      <section className="py-section">
        <p className="text-step-0 font-medium tracking-wide text-accent-text uppercase">
          Building brand ecosystems
        </p>
        <h1 className="mt-4 max-w-[14ch] text-step-7 leading-tight font-bold">Shaped by the current.</h1>
        <p className="mt-6 max-w-prose text-step-1 text-muted">
          Your brand lives in dozens of channels now, and more AI touchpoints every month. We keep every
          expression of it coherent, so it can move with the current without losing its shape.
        </p>
      </section>

      <section aria-labelledby="tokens-heading" className="border-t border-line py-12">
        <h2 id="tokens-heading" className="text-step-2">
          Design tokens (scaffold check)
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((s) => (
            <li key={s.name}>
              <div className={`h-20 rounded-md border border-line ${s.className}`} />
              <p className="mt-2 text-step--1 text-muted">{s.name}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 space-y-2">
          {/* Class names are written out in full so Tailwind can find them. */}
          <p className="text-step-6 leading-tight font-bold">Barlow bold, step 6: One brand.</p>
          <p className="text-step-4 leading-snug font-semibold">Barlow semibold, step 4: Every medium.</p>
          <p className="text-step-2 font-medium">Barlow medium, step 2: Shaped by the current.</p>
          <p className="text-step-0">Barlow regular, step 0: Confident, plain-spoken, warm.</p>
        </div>
      </section>
    </div>
  );
}
