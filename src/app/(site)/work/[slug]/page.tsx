import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PortableText } from "@/components/PortableText";
import { SanityImage } from "@/components/SanityImage";
import { CrossMediaMorph } from "@/components/case-study/CrossMediaMorph";
import { ExecutionBlocks } from "@/components/case-study/ExecutionBlocks";
import { HumanAiToggle } from "@/components/case-study/HumanAiToggle";
import { VideoPlayer } from "@/components/case-study/VideoPlayer";
import { CaseStudyGrid } from "@/components/work/CaseStudyCard";
import { JsonLd } from "@/components/JsonLd";
import { requireSection } from "@/lib/sections";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { getCaseStudy, getCaseStudySlugs, shouldShowMorph } from "@/sanity/lib/data";
import { urlFor } from "@/sanity/lib/image";
import { MEDIA_TYPES } from "@/sanity/schemaTypes/objects/mediaTypes";

// Cache Components needs at least one param to validate the route at build
// time; the placeholder 404s. Unknown slugs render on first visit.
const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const slugs = await getCaseStudySlugs();
  return (slugs.length ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  await requireSection("work");
  const { slug } = await params;
  const cs = await getCaseStudy(slug);
  if (!cs) return {};
  const share = cs.seo?.shareImage?.asset ? cs.seo.shareImage : cs.heroImage;
  return {
    title: cs.seo?.title || cs.title,
    description: cs.seo?.description || cs.oneLineResult,
    openGraph: share?.asset ? { images: [{ url: urlFor(share).width(1200).height(630).url(), width: 1200, height: 630 }] } : undefined,
  };
}

const mediumLabel = (m: string) => MEDIA_TYPES.find((t) => t.value === m)?.title ?? m;

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  await requireSection("work");
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const cs = await getCaseStudy(slug);
  if (!cs) notFound();

  const blocks = cs.execution ?? [];
  const morph = blocks.find((b) => b._type === "crossMediaMorph");
  const bodyBlocks = blocks.filter((b) => b._type !== "crossMediaMorph");
  const showMorph = morph?._type === "crossMediaMorph" && shouldShowMorph(cs, { moments: morph.moments });

  const snapshot: { term: string; value: string }[] = [
    { term: "Client", value: cs.client || "Confidential" },
    ...(cs.industry?.name ? [{ term: "Industry", value: cs.industry.name }] : []),
    ...(cs.services?.length ? [{ term: "Services", value: cs.services.map((s) => s.name).join(", ") }] : []),
    ...(cs.timeline ? [{ term: "Timeline", value: cs.timeline }] : []),
    ...(cs.mediaTouched?.length ? [{ term: "Media", value: cs.mediaTouched.map(mediumLabel).join(", ") }] : []),
  ];

  const structured = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: cs.title,
    headline: cs.title,
    abstract: cs.oneLineResult || undefined,
    url: absoluteUrl(`/work/${cs.slug}`),
    datePublished: cs.publishedAt || undefined,
    image: cs.heroImage?.asset ? urlFor(cs.heroImage).width(1200).height(630).url() : undefined,
    creator: { "@id": `${siteUrl}/#organization` },
    ...(cs.client ? { sourceOrganization: { "@type": "Organization", name: cs.client } } : {}),
    keywords: cs.services?.map((s) => s.name).filter(Boolean).join(", ") || undefined,
  };

  return (
    <article>
      <JsonLd data={structured} />
      {/* 1. Hero */}
      <header>
        <Container className="pt-16 pb-10 md:pt-24">
          {cs.pillar?.name && <p className="eyebrow">{cs.pillar.name}</p>}
          <h1 className="mt-3 max-w-[22ch] text-title-1">{cs.title}</h1>
          <p className="mt-6 max-w-prose text-title-5 font-normal">{cs.oneLineResult}</p>
        </Container>
        <Container>
          <div className="relative aspect-[8/5] overflow-hidden bg-bg-alt">
            {cs.heroMedia?.kind === "video" ? (
              <VideoPlayer video={cs.heroMedia.video} sizes="(min-width: 1152px) 72rem, 100vw" priority />
            ) : (
              <SanityImage image={cs.heroMedia?.image} fill priority sizes="(min-width: 1152px) 72rem, 100vw" />
            )}
          </div>
        </Container>
      </header>

      {/* 2. Snapshot strip */}
      <Container className="mt-10">
        <dl className="grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-5">
          {snapshot.map((s) => (
            <div key={s.term}>
              <dt className="eyebrow">{s.term}</dt>
              <dd className="mt-2 text-heading">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* 3. Challenge and the idea */}
      <Container className="mt-section grid gap-12 md:grid-cols-2">
        <section aria-labelledby="challenge-heading">
          <h2 id="challenge-heading" className="text-title-3">
            The challenge
          </h2>
          <PortableText value={cs.challenge} className="mt-4 text-body-l" />
        </section>
        <section aria-labelledby="idea-heading">
          <h2 id="idea-heading" className="text-title-3">
            The idea
          </h2>
          <PortableText value={cs.idea} className="mt-4 text-body-l" />
        </section>
      </Container>

      {/* 4. Execution */}
      {bodyBlocks.length > 0 && (
        <Container as="section" aria-label="The work" className="mt-section">
          <ExecutionBlocks blocks={bodyBlocks} />
        </Container>
      )}

      {/* 5. Cross-media morph */}
      {showMorph && morph?._type === "crossMediaMorph" && (
        <Container className="mt-section">
          <CrossMediaMorph heading={morph.heading} moments={morph.moments ?? []} />
        </Container>
      )}

      {/* 6. Results and testimonial */}
      {(cs.results?.length || cs.testimonial) && (
        <Container as="section" aria-labelledby="results-heading" className="mt-section">
          <h2 id="results-heading" className="text-title-3">
            Results
          </h2>
          {cs.results && cs.results.length > 0 && (
            <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {cs.results.map((r) => (
                <div key={r._key} className="flex flex-col-reverse border-t-4 border-accent pt-4">
                  <dt className="mt-2 text-body-l text-body">{r.label}</dt>
                  <dd className="text-title-1 font-semibold text-heading">{r.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {cs.testimonial?.quote && (
            <figure className="mt-16 max-w-3xl">
              <blockquote className="text-title-4 text-heading">“{cs.testimonial.quote}”</blockquote>
              <figcaption className="mt-4">
                <span className="font-semibold">{cs.testimonial.name}</span>
                {cs.testimonial.role && <span className="text-body">, {cs.testimonial.role}</span>}
              </figcaption>
            </figure>
          )}
        </Container>
      )}

      {/* 7. Human + AI */}
      {cs.humanAiNotes && cs.humanAiNotes.length > 0 && (
        <Container className="mt-section">
          <HumanAiToggle>
            <PortableText value={cs.humanAiNotes} className="text-body-l" />
          </HumanAiToggle>
        </Container>
      )}

      {cs.credits && cs.credits.length > 0 && (
        <Container as="section" aria-labelledby="credits-heading" className="mt-16">
          <h2 id="credits-heading" className="text-title-6">
            Credits
          </h2>
          <ul className="mt-3 space-y-1 text-body">
            {cs.credits.map((c) => (
              <li key={c._key}>
                <span className="text-heading">{c.name}</span>
                {c.role && `: ${c.role}`}
              </li>
            ))}
          </ul>
        </Container>
      )}

      {/* 8. Related work + CTA */}
      {cs.related && cs.related.length > 0 && (
        <Container as="section" aria-labelledby="related-heading" className="mt-section">
          <h2 id="related-heading" className="text-title-2">
            More work
          </h2>
          <div className="mt-10">
            <CaseStudyGrid items={cs.related} />
          </div>
        </Container>
      )}

      <CtaBand heading="Have a brand that needs to hold its shape?" />
    </article>
  );
}
