import { PortableText as PT, type PortableTextComponents, type PortableTextBlock } from "@portabletext/react";
import Link from "next/link";
import { SanityImage, type SanityImageValue } from "./SanityImage";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="mt-10 text-step-3">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 text-step-2">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-5 text-step-1 italic">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-1 pl-6">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-1 pl-6">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const className = "text-accent-text underline underline-offset-4 hover:no-underline";
      return href.startsWith("/") ? (
        <Link href={href} className={className}>
          {children}
        </Link>
      ) : (
        <a href={href} className={className}>
          {children}
        </a>
      );
    },
  },
  types: {
    figure: ({ value }: { value: SanityImageValue & { caption?: string | null } }) => (
      <figure className="my-8">
        <SanityImage image={value} sizes="(min-width: 768px) 42rem, 100vw" className="h-auto w-full rounded-md" />
        {value?.caption && <figcaption className="mt-2 text-step--1 text-muted">{value.caption}</figcaption>}
      </figure>
    ),
  },
};

export function PortableText({ value, className }: { value: unknown; className?: string }) {
  if (!Array.isArray(value) || value.length === 0) return null;
  return (
    <div className={`space-y-4 ${className ?? ""}`}>
      <PT value={value as PortableTextBlock[]} components={components} />
    </div>
  );
}
