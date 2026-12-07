import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { FEATURES } from "@/lib/features";

// After-launch placeholder (see lib/features.ts). 404 until FEATURES.brandPulse is on.
export const metadata: Metadata = { title: "Brand Pulse", robots: { index: false } };

export default function Page() {
  if (!FEATURES.brandPulse) notFound();
  return (
    <>
      <PageHeader eyebrow="Coming soon" title="Brand Pulse" />
      <Container>
        {/* TODO(after launch): build Brand Pulse here. */}
        <p className="pb-section text-body-l">This is on its way.</p>
      </Container>
    </>
  );
}
