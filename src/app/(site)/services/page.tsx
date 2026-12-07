import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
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
      <PageHeader
        eyebrow="Services"
        title="Four ways we keep a brand whole."
        intro="Every engagement draws on all four. Start with the one that matters most to you right now."
      />

      <Container>
        <nav aria-label="Pillars" className="border-y border-line py-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {pillars.map((p) => (
              <li key={p._id}>
                <a href={`#${p.slug}`} className="font-medium hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>

      {pillars.map((p) => (
        <Container
          as="section"
          key={p._id}
          id={p.slug ?? undefined}
          aria-labelledby={`${p.slug}-heading`}
          className="scroll-mt-8 border-b border-line py-section last:border-b-0"
        >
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
                  <h3 className="text-title-4">Long-term partnership</h3>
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
      ))}

      <CtaBand />
    </>
  );
}
