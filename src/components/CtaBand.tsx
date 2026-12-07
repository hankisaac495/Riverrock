import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";

/** The "Start a project" prompt that closes most pages. */
export function CtaBand({
  heading = "Ready to move with the current?",
  body = "Tell us where your brand lives today and where it needs to go. We'll reply within two business days.",
}: {
  heading?: string;
  body?: string;
}) {
  // TODO(client): confirm the reply-time promise in the CTA copy.
  return (
    <section aria-labelledby="cta-heading" className="mt-section bg-stone-900 text-stone-50">
      <Container className="flex flex-col gap-6 py-16 md:flex-row md:items-end md:justify-between">
        <div className="max-w-prose">
          <h2 id="cta-heading" className="text-step-4">
            {heading}
          </h2>
          <p className="mt-3 text-step-1 text-stone-300">{body}</p>
        </div>
        <ButtonLink href="/contact" variant="brand">
          Start a project
        </ButtonLink>
      </Container>
    </section>
  );
}
