import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { CaseStudyGrid } from "@/components/work/CaseStudyCard";
import { getHome, getSettings } from "@/sanity/lib/data";

export default async function HomePage() {
  const [settings, home] = await Promise.all([getSettings(), getHome()]);
  const featured = home?.featured ?? [];
  const pillars = home?.pillars ?? [];

  return (
    <>
      {/* Hero. Phase 4 adds "The Current" generative flow field behind this. */}
      <Container as="section" aria-labelledby="hero-heading" className="py-section">
        <p className="font-medium tracking-wide text-accent-text uppercase">
          {settings?.descriptor ?? "Building brand ecosystems."}
        </p>
        <h1 id="hero-heading" className="mt-4 max-w-[14ch] text-step-7 leading-tight font-bold">
          {settings?.tagline ?? "Shaped by the current."}
        </h1>
        <p className="mt-6 max-w-prose text-step-1 text-muted">
          Your brand now lives in dozens of channels and a growing number of AI touchpoints. We keep every
          expression of it coherent, so it moves with the current and stays unmistakably yours.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/work">See the work</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Start a project
          </ButtonLink>
        </div>
      </Container>

      {featured.length > 0 && (
        <Container as="section" aria-labelledby="featured-heading" className="py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="featured-heading" className="text-step-4">
              Selected work
            </h2>
            <Link href="/work" className="font-medium text-accent-text underline underline-offset-4">
              All work
            </Link>
          </div>
          <div className="mt-10">
            <CaseStudyGrid items={featured} />
          </div>
        </Container>
      )}

      {pillars.length > 0 && (
        <Container as="section" aria-labelledby="pillars-heading" className="py-section">
          <h2 id="pillars-heading" className="max-w-[20ch] text-step-4">
            Human taste. AI-native systems. One brand in every medium.
          </h2>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {pillars.map((p) => (
              <li key={p._id} className="bg-bg p-8">
                <h3 className="text-step-2">{p.name}</h3>
                <p className="mt-2 text-step-1 font-medium">{p.claim}</p>
                {p.description && <p className="mt-3 text-muted">{p.description}</p>}
                <Link
                  href={`/services#${p.slug}`}
                  className="mt-4 inline-block font-medium text-accent-text underline underline-offset-4"
                >
                  {p.name} services
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      )}

      <Container as="section" aria-labelledby="approach-heading" className="grid gap-8 md:grid-cols-2 md:items-end">
        <h2 id="approach-heading" className="text-step-4">
          AI is a tool we&apos;ve mastered. It&apos;s never the hero.
        </h2>
        <div>
          <p className="text-step-1 text-muted">
            We use AI to explore further and move faster. People with taste decide what carries your name.
          </p>
          <Link href="/approach" className="mt-4 inline-block font-medium text-accent-text underline underline-offset-4">
            How we work
          </Link>
        </div>
      </Container>

      <CtaBand />
    </>
  );
}
