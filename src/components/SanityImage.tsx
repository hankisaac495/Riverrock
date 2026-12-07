import { Image, isImageWithAsset } from "next-sanity/image";

/** The image shape every GROQ query projects (see `image` fragment in queries.ts). */
export type SanityImageValue = {
  alt?: string | null;
  decorative?: boolean | null;
  crop?: unknown;
  hotspot?: unknown;
  asset?: {
    _id: string;
    url: string | null;
    metadata?: { lqip?: string | null; dimensions?: { width?: number | null; height?: number | null } | null } | null;
  } | null;
} | null | undefined;

type Props = {
  image: SanityImageValue;
  sizes: string;
  className?: string;
  /** Fill the parent box (parent must be positioned and sized). */
  fill?: boolean;
  /** Load early: use for the first big image on a page. */
  priority?: boolean;
  width?: number;
  height?: number;
};

/**
 * Sanity image via next/image (responsive srcset, AVIF/WebP, crop + hotspot).
 * Alt text comes from the CMS; decorative images get alt="".
 */
export function SanityImage({ image, sizes, className, fill, priority, width, height }: Props) {
  if (!image?.asset?.url || !isImageWithAsset(image as never)) return null;
  const alt = image.decorative ? "" : (image.alt ?? "");
  const lqip = image.asset.metadata?.lqip;

  return (
    <Image
      src={image as never}
      alt={alt}
      sizes={sizes}
      className={className}
      fill={fill}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      preload={priority}
      placeholder={lqip ? "blur" : "empty"}
      style={fill ? { objectFit: "cover" } : undefined}
    />
  );
}
