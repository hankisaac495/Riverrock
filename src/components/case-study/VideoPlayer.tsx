"use client";

import { useEffect, useRef, useState } from "react";
import { SanityImage, type SanityImageValue } from "@/components/SanityImage";

export type VideoValue = {
  url: string | null;
  loop: boolean | null;
  caption: string | null;
  poster: SanityImageValue;
} | null;

/**
 * Muted loops autoplay only when the visitor hasn't asked for reduced motion.
 * Otherwise the still image shows, with controls to play on demand.
 *
 * TODO(phase 4/5): HLS (.m3u8) plays natively in Safari only; add hls.js or
 * Mux Player once the video host is chosen.
 */
export function VideoPlayer({
  video,
  sizes,
  className = "",
  priority,
}: {
  video: VideoValue;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true); // assume reduced until we know

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !video?.loop) return;
    if (reducedMotion) el.pause();
    else el.play().catch(() => {});
  }, [reducedMotion, video?.loop]);

  if (!video?.url) return <SanityImage image={video?.poster} fill sizes={sizes} priority={priority} />;

  const isLoop = video.loop !== false;
  const posterUrl = video.poster?.asset?.url ? `${video.poster.asset.url}?w=1600&auto=format` : undefined;
  const label = video.poster?.alt || video.caption || "Video";

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      src={video.url}
      poster={posterUrl}
      muted={isLoop}
      loop={isLoop}
      playsInline
      preload={priority ? "auto" : "metadata"}
      controls={!isLoop || reducedMotion}
      aria-label={label}
    />
  );
}
