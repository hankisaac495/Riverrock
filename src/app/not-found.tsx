import { ButtonLink } from "@/components/ButtonLink";
import { Container } from "@/components/Container";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { sectionsShown } from "@/lib/sections";
import { getSettings } from "@/sanity/lib/data";

export default async function NotFound() {
  const showWork = sectionsShown(await getSettings()).work;
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Container className="py-section">
          <p className="eyebrow">Page not found</p>
          <h1 className="mt-3 max-w-[18ch] text-title-1">This page drifted downstream.</h1>
          <p className="mt-6 max-w-prose text-body-l text-body">
            It may have moved, or the link may be mistyped.{" "}
            {showWork ? "The work is" : "Our services are"} a good place to pick up the current.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {showWork ? (
              <ButtonLink href="/work">See the work</ButtonLink>
            ) : (
              <ButtonLink href="/services">Our services</ButtonLink>
            )}
            <ButtonLink href="/" variant="secondary">
              Home
            </ButtonLink>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
