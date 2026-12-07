import type { Metadata } from "next";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { SITE_NAME, absoluteUrl, siteUrl } from "@/lib/site";
import { getSettings } from "@/sanity/lib/data";
import { urlFor } from "@/sanity/lib/image";

// A default share image set in Site settings replaces the generated brand card
// (app/opengraph-image.tsx). Pages with their own image override both.
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const share = settings?.seo?.shareImage;
  if (!share?.asset) return {};
  const images = [{ url: urlFor(share).width(1200).height(630).url(), width: 1200, height: 630, alt: share.alt ?? SITE_NAME }];
  return { openGraph: { images }, twitter: { images } };
}

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const settings = await getSettings();
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo.png"),
    description: settings?.description || undefined,
    email: settings?.contactEmail || undefined,
    telephone: settings?.phone || undefined,
    areaServed: settings?.location || undefined,
    sameAs: settings?.social?.map((s) => s.url).filter(Boolean),
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={organization} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-bg focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
