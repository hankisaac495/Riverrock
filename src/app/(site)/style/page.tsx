import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { FEATURES } from "@/lib/features";

// After-launch placeholder (see lib/features.ts). 404 until FEATURES.livingStyle is on.
export const metadata: Metadata = { title: "Living style", robots: { index: false } };

export default function Page() {
  if (!FEATURES.livingStyle) notFound();
  return (
    <>
      <PageHeader eyebrow="Coming soon" title="Living style" />
      <Container>
        {/* TODO(after launch): build Living style here. */}
        <p className="pb-section text-body-l">This is on its way.</p>
      </Container>
    </>
  );
}
