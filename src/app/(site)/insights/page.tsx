import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PageHeader } from "@/components/PageHeader";
import { SanityImage } from "@/components/SanityImage";
import { formatDate } from "@/lib/format";
import { requireSection } from "@/lib/sections";
import { getArticles } from "@/sanity/lib/data";

// Hidden (404, no links) until Site settings → Show Insights is on.
export async function generateMetadata(): Promise<Metadata> {
  await requireSection("insights");
  return {
    title: "Insights",
    description: "Notes on cross-media branding and design in the age of AI.",
  };
}

export default async function InsightsPage() {
  await requireSection("insights");
  const articles = await getArticles();

  return (
    <>
      <PageHeader eyebrow="Insights" title="Notes from the current." />
      <Container>
        {articles.length === 0 ? (
          <p className="py-16 text-body-l">First articles coming soon.</p>
        ) : (
          <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((a) => (
              <li key={a._id}>
                <article className="group relative">
                  <div className="relative aspect-[8/5] overflow-hidden bg-bg-alt">
                    <SanityImage image={a.coverImage} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                  </div>
                  <p className="mt-4 text-body-s text-body">
                    <time dateTime={a.publishedAt ?? undefined}>{formatDate(a.publishedAt)}</time>
                    {a.author?.name && ` · ${a.author.name}`}
                  </p>
                  <h2 className="mt-1 text-title-4">
                    <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0 hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-8">
                      {a.title}
                    </Link>
                  </h2>
                  {a.excerpt && <p className="mt-2 text-body">{a.excerpt}</p>}
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
      <CtaBand />
    </>
  );
}
