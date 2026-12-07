import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { getServiceOptions, getSettings } from "@/sanity/lib/data";

export const metadata: Metadata = {
  title: "Start a project",
  description: "Request a consultation with River Rock Creative.",
};

export default async function ContactPage() {
  const [services, settings] = await Promise.all([getServiceOptions(), getSettings()]);

  return (
    <>
      <PageHeader
        eyebrow="Start a project"
        title="Let's talk about your brand."
        intro="A few questions help us come to the first conversation prepared. It takes about two minutes."
      />
      <Container className="grid gap-16 pb-section md:grid-cols-[2fr_1fr]">
        <ContactForm services={services} />
        <aside aria-label="Other ways to reach us" className="space-y-4 text-muted">
          {settings?.location && <p>{settings.location}</p>}
          {settings?.contactEmail && (
            <p>
              Prefer email?{" "}
              <a href={`mailto:${settings.contactEmail}`} className="text-accent-text underline underline-offset-4">
                {settings.contactEmail}
              </a>
            </p>
          )}
        </aside>
      </Container>
    </>
  );
}
