import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { CaseStudyGrid } from "@/components/work/CaseStudyCard";
import { CurrentHero, SettlingText } from "@/components/current/CurrentHero";
import { sectionsShown } from "@/lib/sections";
import { getHome, getSettings } from "@/sanity/lib/data";

export default async function HomePage() {
  const [settings, home] = await Promise.all([getSettings(), getHome()]);
  const shown = sectionsShown(settings);
  const featured = shown.work ? (home?.featured ?? []) : [];
  // Sections below the hero alternate light green / white, starting with green.
  // With featured work showing, it takes the first green band.
  const pillarsBg = featured.length > 0 ? "" : "surface-alt";
  const approachBg = featured.length > 0 ? "surface-alt" : "";
  const pillars = home?.pillars ?? [];

  return (
    <>
      <CurrentHero>
        <Container className="py-section md:min-h-[min(48rem,85vh)] md:content-center">
          <p className="eyebrow">{settings?.descriptor ?? "Building brand ecosystems."}</p>
          <h1 id="hero-heading" className="mt-4 text-title-1">
            <SettlingText text={settings?.tagline ?? "Shaped by the current. Positioned to endure."} />
          </h1>
          <p className="mt-6 max-w-prose text-body-l">
            Your brand now lives in dozens of channels and a growing number of AI touchpoints. We keep every
            expression of it coherent, so it moves with the current and stays unmistakably yours.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {shown.work ? (
              <>
                <ButtonLink href="/work" size="lg">
                  See the work
                </ButtonLink>
                <ButtonLink href="/contact" variant="secondary" size="lg">
                  Start a project
                </ButtonLink>
              </>
            ) : (
              <>
                <ButtonLink href="/contact" size="lg">
                  Start a project
                </ButtonLink>
                <ButtonLink href="/services" variant="secondary" size="lg">
                  Our services
                </ButtonLink>
              </>
            )}
          </div>
        </Container>
      </CurrentHero>

      {featured.length > 0 && (
        <section aria-labelledby="featured-heading" className="surface-alt py-section">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 id="featured-heading" className="mt-3 text-title-2">
                  Proof in every medium
                </h2>
              </div>
              <Link href="/work" className="link font-medium">
                All work
              </Link>
            </div>
            <div className="mt-12">
              <CaseStudyGrid items={featured} />
            </div>
          </Container>
        </section>
      )}

      {pillars.length > 0 && (
        <section aria-labelledby="pillars-heading" className={`${pillarsBg} py-section`}>
          <Container>
            <p className="eyebrow">What we do</p>
            <h2 id="pillars-heading" className="mt-3 text-title-2">
              {/* One sentence per line; a sentence wraps only if it can't fit. */}
              <span className="block">Human direction.</span>{" "}
              <span className="block">Modern workflow cycles.</span>{" "}
              <span className="block">One brand in every medium.</span>
            </h2>
            <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
              {pillars.map((p) => (
                <li key={p._id} className="flex flex-col bg-primary-light-1 p-8 md:p-10">
                  <span aria-hidden="true" className="block h-1 w-10 bg-accent" />
                  <h3 className="mt-6 text-title-4">{p.name}</h3>
                  <p className="mt-2 text-title-6 text-heading">{p.claim}</p>
                  {p.description && <p className="mt-3">{p.description}</p>}
                  <Link href={`/services#${p.slug}`} className="link mt-auto pt-6 font-medium">
                    {p.name} services
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section aria-labelledby="approach-heading" className={`${approachBg} py-section`}>
        <Container className="grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow">Approach</p>
            <h2 id="approach-heading" className="mt-3 text-title-2">
              AI is a tool we&apos;ve mastered. It&apos;s never the hero.
            </h2>
          </div>
          <div>
            <p className="text-body-l">
              We use AI to explore further and move faster. People with taste decide what carries your name.
            </p>
            <Link href="/approach" className="link mt-4 inline-block font-medium">
              How we work
            </Link>
          </div>
        </Container>
      </section>

      <CtaBand flush />
    </>
  );
}
