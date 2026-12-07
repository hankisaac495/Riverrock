import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { CaseStudyGrid } from "@/components/work/CaseStudyCard";
import { WorkIndex } from "@/components/work/WorkIndex";
import { requireSection } from "@/lib/sections";
import { getCaseStudies, getWorkFilters } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  await requireSection("work");
  return {
    title: "Work",
    description: "Case studies in cross-media branding, identity, campaigns, video, AI strategy and web.",
  };
}

export default async function WorkPage() {
  await requireSection("work");
  const [items, filters] = await Promise.all([getCaseStudies(), getWorkFilters()]);
  const options = {
    pillars: filters?.pillars ?? [],
    services: filters?.services ?? [],
    industries: filters?.industries ?? [],
    media: (filters?.media ?? []).filter((m): m is string => Boolean(m)),
  };

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="One brand, every medium."
        intro="Identity, campaigns, video, websites and the AI systems behind them. Filter by what you need."
      />
      <Container>
        {items.length === 0 ? (
          <p className="py-16 text-body-l">Case studies are on their way.</p>
        ) : (
          // The filters read the URL, which is only known in the browser. Until
          // then, the full list renders (also what search engines see).
          <Suspense fallback={<CaseStudyGrid items={items} headingLevel="h2" />}>
            <WorkIndex items={items} options={options} />
          </Suspense>
        )}
      </Container>
      <CtaBand />
    </>
  );
}
