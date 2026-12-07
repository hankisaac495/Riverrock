import type { CaseStudyQueryResult } from "@/sanity/types";
import { PortableText } from "@/components/PortableText";
import { SanityImage } from "@/components/SanityImage";
import { BeforeAfter } from "./BeforeAfter";
import { VideoPlayer } from "./VideoPlayer";

type Block = NonNullable<NonNullable<CaseStudyQueryResult>["execution"]>[number];

/**
 * Renders the editor's execution blocks in their chosen order.
 * crossMediaMorph blocks are rendered separately (section 5 of the page).
 */
export function ExecutionBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-16">
      {blocks.map((block) => {
        switch (block._type) {
          case "imageGrid": {
            const cols = block.columns ?? 2;
            const grid = cols === 1 ? "" : cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2";
            const sizes = cols === 1 ? "(min-width: 1152px) 72rem, 100vw" : `(min-width: 640px) ${Math.round(100 / cols)}vw, 100vw`;
            return (
              <figure key={block._key}>
                <ul className={`grid gap-4 ${grid}`}>
                  {block.images?.map((image) => (
                    <li key={image._key}>
                      <SanityImage image={image} sizes={sizes} className="h-auto w-full rounded-md" />
                    </li>
                  ))}
                </ul>
                {block.caption && <figcaption className="mt-3 text-step--1 text-muted">{block.caption}</figcaption>}
              </figure>
            );
          }
          case "videoBlock":
            return (
              <figure key={block._key}>
                <div className="relative aspect-video overflow-hidden rounded-md bg-stone-200">
                  <VideoPlayer video={block.video} sizes="(min-width: 1152px) 72rem, 100vw" />
                </div>
                {block.video?.caption && (
                  <figcaption className="mt-3 text-step--1 text-muted">{block.video.caption}</figcaption>
                )}
              </figure>
            );
          case "beforeAfter":
            return <BeforeAfter key={block._key} before={block.before} after={block.after} caption={block.caption} />;
          case "quoteBlock":
            return (
              <figure key={block._key} className="mx-auto max-w-3xl border-l-4 border-accent pl-6">
                <blockquote className="text-step-3 leading-snug font-medium">“{block.quote}”</blockquote>
                {block.attribution && <figcaption className="mt-3 text-muted">{block.attribution}</figcaption>}
              </figure>
            );
          case "richTextBlock":
            return <PortableText key={block._key} value={block.body} className="mx-auto max-w-prose text-step-1" />;
          default:
            return null;
        }
      })}
    </div>
  );
}
