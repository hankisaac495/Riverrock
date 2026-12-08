import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { CurrentHero, SettlingText } from "@/components/current/CurrentHero";
import { PillarNav } from "@/components/services/PillarNav";
import { CaseStudyGrid } from "@/components/work/CaseStudyCard";
import { sectionsShown } from "@/lib/sections";
import { getServicesPage, getSettings } from "@/sanity/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand strategy, identity, campaigns, video, AI strategy, marketing automation and websites, organized around four pillars.",
};

export default async function ServicesPage() {
  const [pillars, settings] = await Promise.all([getServicesPage(), getSettings()]);
  const showWork = sectionsShown(settings).work;

  return (
    <>
      {/* Hero: a variation of the home page's current, white lines on light green. */}
      <CurrentHero variant="services" className="surface-alt">
        <Container as="header" className="py-20 md:min-h-[min(30rem,60vh)] md:content-center md:py-24">
          <p className="eyebrow">Services</p>
          <h1 id="hero-heading" className="mt-3 max-w-[20ch] text-title-1">
            <SettlingText text="Four ways we keep a brand whole." />
          </h1>
          <p className="mt-6 max-w-prose text-body-l">
            Every engagement draws on all four. Start with the one that matters most to you right now.
          </p>
        </Container>
      </CurrentHero>

      <PillarNav items={pillars.flatMap((p) => (p.slug && p.name ? [{ slug: p.slug, name: p.name }] : []))} />

      {pillars.map((p, i) => (
        <section
          key={p._id}
          id={p.slug ?? undefined}
          aria-labelledby={`${p.slug}-heading`}
          // Focus target after the section nav glides here.
          tabIndex={-1}
          // Alternating bands, white first (below the green hero). scroll-mt is the
          // section nav's height (57px) less the page's 0.5rem scroll padding, so a
          // jump lands the band's top right under the nav.
          className={`scroll-mt-[calc(57px-0.5rem)] py-section outline-none ${i % 2 ? "surface-alt" : ""}`}
        >
          <Container>
            <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
              <div>
                <h2 id={`${p.slug}-heading`} className="text-title-2">
                  {p.name}
                </h2>
                <p className="mt-3 text-title-5 text-heading">{p.claim}</p>
                {p.description && <p className="mt-4 text-body">{p.description}</p>}
              </div>
              <ul className="divide-y divide-line border-y border-line">
                {p.services.map((s) => (
                  <li key={s._id} className="py-6">
                    <h3 className="text-title-5">{s.name}</h3>
                    {s.description && <p className="mt-2 text-body">{s.description}</p>}
                    {showWork && (
                      <Link href={`/work?service=${s.slug}`} className="mt-3 inline-block link font-medium">
                        Work in {s.name}
                      </Link>
                    )}
                  </li>
                ))}
                {p.slug === "momentum" && (
                  <li className="py-6">
                    <h3 className="text-title-5">Long-term partnership</h3>
                    <p className="mt-2 text-body">
                      We stay on after launch as your brand team, so every new channel and tool starts on-brand.
                    </p>
                  </li>
                )}
              </ul>
            </div>

            {showWork && p.work.length > 0 && (
              <div className="mt-14">
                <h3 className="eyebrow">{p.name} in practice</h3>
                <div className="mt-6">
                  <CaseStudyGrid items={p.work} />
                </div>
              </div>
            )}
          </Container>
        </section>
      ))}

      <CtaBand flush />
    </>
  );
}
