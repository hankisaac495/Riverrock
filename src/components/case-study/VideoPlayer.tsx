"use client";

import { useEffect, useRef, useState } from "react";
import { SanityImage, type SanityImageValue } from "@/components/SanityImage";

export type VideoValue = {
  url: string | null;
  loop: boolean | null;
  caption: string | null;
  poster: SanityImageValue;
} | null;

const isHls = (url: string) => /\.m3u8(\?|$)/i.test(url);

/**
 * Muted loops autoplay only when the visitor hasn't asked for reduced motion.
 * Otherwise the still image shows, with controls to play on demand.
 *
 * Plays MP4 files and HLS streams (.m3u8: Mux, Cloudflare Stream, Bunny,
 * Vimeo). Safari plays HLS itself; elsewhere hls.js (light build) is loaded
 * on demand, only once the video is near the screen.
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

  // HLS sources are attached in the browser: natively in Safari, otherwise
  // with hls.js once the video comes near the screen.
  const url = video?.url;
  useEffect(() => {
    const el = ref.current;
    if (!el || !url || !isHls(url)) return;
    if (el.canPlayType("application/vnd.apple.mpegurl")) {
      el.src = url;
      return;
    }
    let destroyed = false;
    let hls: { destroy(): void } | undefined;
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const { default: Hls } = await import("hls.js/light");
        if (destroyed || !Hls.isSupported()) return;
        const instance = new Hls({ capLevelToPlayerSize: true });
        hls = instance;
        instance.loadSource(url);
        instance.attachMedia(el);
        instance.on(Hls.Events.MANIFEST_PARSED, () => {
          if (el.loop && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) el.play().catch(() => {});
        });
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => {
      destroyed = true;
      io.disconnect();
      hls?.destroy();
    };
  }, [url]);

  if (!video?.url) return <SanityImage image={video?.poster} fill sizes={sizes} priority={priority} />;

  const isLoop = video.loop !== false;
  const posterUrl = video.poster?.asset?.url ? `${video.poster.asset.url}?w=1600&auto=format` : undefined;
  const label = video.poster?.alt || video.caption || "Video";

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      // HLS sources are attached by the effect above.
      src={isHls(video.url) ? undefined : video.url}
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
