import { defineField, defineType } from "sanity";

/**
 * Video with a required still fallback.
 *
 * TODO(client): pick the video host. The brief suggests Mux (adaptive
 * streaming); swapping `url` for a Mux asset field later keeps the rest of
 * this shape (poster, caption) unchanged.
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
      description: "An HLS stream (.m3u8) or MP4 file.",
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
