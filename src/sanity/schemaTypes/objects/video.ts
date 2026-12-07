import { defineField, defineType } from "sanity";

/**
 * Video with a required still fallback.
 *
 * Host-agnostic: any HLS stream (.m3u8) or MP4 URL. The player streams HLS
 * in every browser (components/case-study/VideoPlayer.tsx).
 * TODO(client): pick the video host (Mux suggested).
 */
export const video = defineType({
  name: "video",
  title: "Video",
  type: "object",
  fields: [
    defineField({
      name: "url",
      title: "Video URL",
      type: "url",
      description:
        "Best: a streaming link ending in .m3u8 (Mux: https://stream.mux.com/PLAYBACK_ID.m3u8; Cloudflare Stream, Bunny and Vimeo give one too). An MP4 file also works.",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "poster",
      title: "Still image",
      type: "altImage",
      description:
        "Shown before the video loads, on slow connections, and to visitors who prefer reduced motion.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "loop",
      title: "Muted loop",
      type: "boolean",
      description: "Autoplay silently on a loop (no controls). Turn off for videos with sound.",
      initialValue: true,
    }),
    defineField({ name: "caption", type: "string" }),
  ],
  preview: { select: { title: "caption", subtitle: "url", media: "poster" } },
});
