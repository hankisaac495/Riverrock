import { ButtonLink } from "./ButtonLink";
import { Container } from "./Container";

/** The "Start a project" prompt that closes most pages. */
export function CtaBand({
  heading = "We'll help you navigate the currents.",
  body = "Tell us where your brand lives today and where it needs to go. We'll reply within two business days.",
  flush = false,
}: {
  heading?: string;
  body?: string;
  /** Sit directly under a full-width section instead of leaving a gap. */
  flush?: boolean;
}) {
  // TODO(client): confirm the reply-time promise in the CTA copy.
  return (
    <section aria-labelledby="cta-heading" className={`surface-dark ${flush ? "" : "mt-section"}`}>
      <Container className="flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-prose">
          <h2 id="cta-heading" className="text-title-2">
            {heading}
          </h2>
          <p className="mt-4 text-body-l">{body}</p>
        </div>
        <ButtonLink href="/contact" variant="inverse" size="lg">
          Start a project
        </ButtonLink>
      </Container>
    </section>
  );
}
