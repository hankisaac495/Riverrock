import { defineArrayMember, defineField, defineType } from "sanity";
import { BlockContentIcon } from "@sanity/icons/BlockContent";
import { ImagesIcon } from "@sanity/icons/Images";
import { PlayIcon } from "@sanity/icons/Play";
import { SplitHorizontalIcon } from "@sanity/icons/SplitHorizontal";
import { CommentIcon } from "@sanity/icons/Comment";
import { TransferIcon } from "@sanity/icons/Transfer";
import { MEDIA_TYPES } from "../objects/mediaTypes";

/** Execution blocks: the editor picks and orders these on each case study. */

export const imageGridBlock = defineType({
  name: "imageGrid",
  title: "Image grid",
  type: "object",
  icon: ImagesIcon,
  fields: [
    defineField({
      name: "images",
      type: "array",
      of: [defineArrayMember({ type: "altImage" })],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "columns",
      type: "number",
      options: { list: [1, 2, 3], layout: "radio", direction: "horizontal" },
      initialValue: 2,
    }),
    defineField({ name: "caption", type: "string" }),
  ],
  preview: {
    select: { caption: "caption", images: "images", media: "images.0" },
    prepare: ({ caption, images, media }) => ({
      title: caption || "Image grid",
      subtitle: `${images?.length ?? 0} image(s)`,
      media,
    }),
  },
});

export const videoBlock = defineType({
  name: "videoBlock",
  title: "Video",
  type: "object",
  icon: PlayIcon,
  fields: [defineField({ name: "video", type: "video", validation: (rule) => rule.required() })],
  preview: {
    select: { title: "video.caption", media: "video.poster" },
    prepare: ({ title, media }) => ({ title: title || "Video", media }),
  },
});

export const beforeAfterBlock = defineType({
  name: "beforeAfter",
  title: "Before / after",
  type: "object",
  icon: SplitHorizontalIcon,
  fields: [
    defineField({ name: "before", type: "altImage", validation: (rule) => rule.required() }),
    defineField({ name: "after", type: "altImage", validation: (rule) => rule.required() }),
    defineField({ name: "caption", type: "string" }),
  ],
  preview: {
    select: { title: "caption", media: "after" },
    prepare: ({ title, media }) => ({ title: title || "Before / after", media }),
  },
});

export const quoteBlock = defineType({
  name: "quoteBlock",
  title: "Pull quote",
  type: "object",
  icon: CommentIcon,
  fields: [
    defineField({ name: "quote", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "attribution", type: "string" }),
  ],
  preview: { select: { title: "quote", subtitle: "attribution" } },
});

export const crossMediaMorphBlock = defineType({
  name: "crossMediaMorph",
  title: "One idea, every medium",
  type: "object",
  icon: TransferIcon,
  description:
    "One brand moment shown across media, as a slider. Shown on the page only when the case study touches 3 or more media.",
  fields: [
    defineField({ name: "heading", type: "string", initialValue: "One idea, every medium" }),
    defineField({
      name: "moments",
      title: "Moments",
      description: "The same idea in each medium, in slider order. Use images with the same aspect ratio.",
      type: "array",
      of: [
        defineArrayMember({
          name: "moment",
          type: "object",
          fields: [
            defineField({
              name: "medium",
              type: "string",
              options: { list: [...MEDIA_TYPES] },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "image", type: "altImage", validation: (rule) => rule.required() }),
            defineField({ name: "caption", type: "string" }),
          ],
          preview: { select: { title: "medium", subtitle: "caption", media: "image" } },
        }),
      ],
      validation: (rule) => rule.required().min(3).error("Add at least 3 media for the morph."),
    }),
  ],
  preview: {
    select: { title: "heading", moments: "moments", media: "moments.0.image" },
    prepare: ({ title, moments, media }) => ({
      title: title || "One idea, every medium",
      subtitle: `${moments?.length ?? 0} media`,
      media,
    }),
  },
});

export const richTextBlock = defineType({
  name: "richTextBlock",
  title: "Text",
  type: "object",
  icon: BlockContentIcon,
  fields: [defineField({ name: "body", type: "richText", validation: (rule) => rule.required() })],
  preview: {
    select: { body: "body" },
    prepare: ({ body }) => {
      const first = (body as { children?: { text?: string }[] }[] | undefined)?.[0]?.children?.[0]?.text;
      return { title: first || "Text" };
    },
  },
});

export const executionBlocks = [
  imageGridBlock,
  videoBlock,
  beforeAfterBlock,
  quoteBlock,
  crossMediaMorphBlock,
  richTextBlock,
];
