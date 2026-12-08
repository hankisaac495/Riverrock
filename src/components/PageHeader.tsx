import { Fragment } from "react";
import { Container } from "./Container";

/**
 * Page title block. Each sentence of the title starts on its own line (and
 * wraps only if it can't fit); a space is kept between sentences so screen
 * readers and search read them as separate sentences.
 */
export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  const sentences = title.trim().split(/(?<=[.!?])\s+/);
  return (
    <Container as="header" className="pt-16 pb-10 md:pt-24">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="mt-3 max-w-[20ch] text-title-1">
        {sentences.map((sentence, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="block">{sentence}</span>
          </Fragment>
        ))}
      </h1>
      {intro && <p className="mt-6 max-w-prose text-body-l text-body">{intro}</p>}
    </Container>
  );
}
