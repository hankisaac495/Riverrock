import Link from "next/link";
import { SanityImage, type SanityImageValue } from "@/components/SanityImage";

/** The fields every case study card query projects (`caseStudyCard` in queries.ts). */
export type CaseStudyCardData = {
  _id: string;
  title: string | null;
  slug: string | null;
  client: string | null;
  oneLineResult: string | null;
  mediaTouched: string[] | null;
  heroImage: SanityImageValue;
  pillar: { _id: string; name: string | null; slug: string | null } | null;
  industry: { _id: string; name: string | null; slug: string | null } | null;
  services: { _id: string; name: string | null; slug: string | null }[] | null;
};

export function CaseStudyCard({
  item,
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  item: CaseStudyCardData;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const Heading = headingLevel;
  const meta = [item.client, item.pillar?.name].filter(Boolean).join(" · ");
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-[8/5] overflow-hidden bg-bg-alt">
        <SanityImage
          image={item.heroImage}
          fill
          sizes={sizes}
          className="transition-transform duration-(--duration-slow) ease-(--ease-current) group-hover:scale-[1.03]"
        />
      </div>
      {meta && <p className="eyebrow mt-5">{meta}</p>}
      <Heading className="mt-2 text-title-5">
        {/* The link covers the whole card; the title is its accessible name. */}
        <Link href={`/work/${item.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-accent group-hover:decoration-2 group-hover:underline-offset-4">
          {item.title}
        </Link>
      </Heading>
      {item.oneLineResult && <p className="mt-2 text-body">{item.oneLineResult}</p>}
    </article>
  );
}

export function CaseStudyGrid({ items, headingLevel }: { items: CaseStudyCardData[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item._id}>
          <CaseStudyCard item={item} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}
