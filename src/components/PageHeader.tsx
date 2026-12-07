import { Container } from "./Container";

export function PageHeader({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <Container as="header" className="pt-16 pb-10 md:pt-24">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 className="mt-3 max-w-[20ch] text-title-1">{title}</h1>
      {intro && <p className="mt-6 max-w-prose text-body-l text-body">{intro}</p>}
    </Container>
  );
}
