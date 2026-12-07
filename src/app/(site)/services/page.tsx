import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { CaseStudyGrid } from "@/components/work/CaseStudyCard";
import { getServicesPage } from "@/sanity/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Brand strategy, identity, campaigns, video, AI strategy, marketing automation and websites, organized around four pillars.",
};

export default async function ServicesPage() {
  const pillars = await getServicesPage();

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
                <a href={`#${p.slug}`} className="font-medium hover:text-accent-text">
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
              <h2 id={`${p.slug}-heading`} className="text-step-5 font-bold">
                {p.name}
              </h2>
              <p className="mt-3 text-step-2">{p.claim}</p>
              {p.description && <p className="mt-4 text-muted">{p.description}</p>}
            </div>
            <ul className="divide-y divide-line border-y border-line">
              {p.services.map((s) => (
                <li key={s._id} className="py-6">
                  <h3 className="text-step-2">{s.name}</h3>
                  {s.description && <p className="mt-2 text-muted">{s.description}</p>}
                  <Link
                    href={`/work?service=${s.slug}`}
                    className="mt-3 inline-block font-medium text-accent-text underline underline-offset-4"
                  >
                    Work in {s.name}
                  </Link>
                </li>
              ))}
              {p.slug === "momentum" && (
                <li className="py-6">
                  <h3 className="text-step-2">Long-term partnership</h3>
                  <p className="mt-2 text-muted">
                    We stay on after launch as your brand team, so every new channel and tool starts on-brand.
                  </p>
                </li>
              )}
            </ul>
          </div>

          {p.work.length > 0 && (
            <div className="mt-14">
              <h3 className="text-step-1 font-semibold">{p.name} in practice</h3>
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
