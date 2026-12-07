import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { CtaBand } from "@/components/CtaBand";
import { PortableText } from "@/components/PortableText";
import { SanityImage } from "@/components/SanityImage";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/components/JsonLd";
import { requireSection } from "@/lib/sections";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { getArticle, getArticleSlugs } from "@/sanity/lib/data";
import { urlFor } from "@/sanity/lib/image";

const PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
  const slugs = await getArticleSlugs();
  return (slugs.length ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  await requireSection("insights");
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return {};
  const share = article.seo?.shareImage?.asset ? article.seo.shareImage : article.coverImage;
  return {
    title: article.seo?.title || article.title,
    description: article.seo?.description || article.excerpt,
    openGraph: share?.asset
      ? { type: "article", images: [{ url: urlFor(share).width(1200).height(630).url(), width: 1200, height: 630 }] }
      : undefined,
  };
}

export default async function ArticlePage({ params }: PageProps<"/insights/[slug]">) {
  await requireSection("insights");
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();
  const article = await getArticle(slug);
  if (!article) notFound();

  const structured = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt || undefined,
    url: absoluteUrl(`/insights/${article.slug}`),
    datePublished: article.publishedAt || undefined,
    image: article.coverImage?.asset ? urlFor(article.coverImage).width(1200).height(630).url() : undefined,
    author: article.author?.name ? { "@type": "Person", name: article.author.name } : { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  return (
    <article>
      <JsonLd data={structured} />
      <Container as="header" className="pt-16 pb-10 md:pt-24">
        <p className="text-body">
          <time dateTime={article.publishedAt ?? undefined}>{formatDate(article.publishedAt)}</time>
          {article.author?.name && ` · ${article.author.name}`}
          {article.author?.role && `, ${article.author.role}`}
        </p>
        <h1 className="mt-3 max-w-[22ch] text-title-1">{article.title}</h1>
        {article.excerpt && <p className="mt-6 max-w-prose text-title-4 text-body">{article.excerpt}</p>}
      </Container>
      {article.coverImage?.asset && (
        <Container>
          <div className="relative aspect-[8/5] overflow-hidden bg-bg-alt">
            <SanityImage image={article.coverImage} fill priority sizes="(min-width: 1152px) 72rem, 100vw" />
          </div>
        </Container>
      )}
      <Container className="mt-12">
        <PortableText value={article.body} className="mx-auto max-w-prose text-body-l" />
      </Container>
      <CtaBand />
    </article>
  );
}
