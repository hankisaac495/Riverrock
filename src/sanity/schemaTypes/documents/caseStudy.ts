import { defineArrayMember, defineField, defineType } from "sanity";
import { CaseIcon } from "@sanity/icons/Case";
import { MEDIA_TYPES } from "../objects/mediaTypes";

/**
 * Case study — the center of the site.
 * Fields are grouped into tabs so an editor can work top to bottom in about an hour.
 */
export const caseStudy = defineType({
  name: "caseStudy",
  title: "Case study",
  type: "document",
  icon: CaseIcon,
  groups: [
    { name: "overview", title: "Overview", default: true },
    { name: "story", title: "Story" },
    { name: "execution", title: "Execution" },
    { name: "results", title: "Results" },
    { name: "publishing", title: "Publishing & SEO" },
  ],
  fields: [
    // ---------- Overview ----------
    defineField({
      name: "title",
      type: "string",
      group: "overview",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "overview",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "client",
      type: "string",
      group: "overview",
      description: "Leave empty for NDA work. The page then shows the industry instead.",
    }),
    defineField({
      name: "oneLineResult",
      title: "One-line result",
      type: "string",
      group: "overview",
      description: "The headline outcome, e.g. “One brand system across 14 channels in 10 weeks.”",
      validation: (rule) => rule.required().max(120),
    }),
    defineField({
      name: "heroMedia",
      title: "Hero media",
      type: "object",
      group: "overview",
      fields: [
        defineField({
          name: "kind",
          type: "string",
          options: {
            list: [
              { title: "Image", value: "image" },
              { title: "Video", value: "video" },
            ],
            layout: "radio",
            direction: "horizontal",
          },
          initialValue: "image",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "image",
          type: "altImage",
          hidden: ({ parent }) => parent?.kind !== "image",
          validation: (rule) =>
            rule.custom((value, ctx) =>
              (ctx.parent as { kind?: string })?.kind === "image" && !value ? "Add a hero image." : true,
            ),
        }),
        defineField({
          name: "video",
          type: "video",
          description: "Plays as a muted loop. The still image is the fallback.",
          hidden: ({ parent }) => parent?.kind !== "video",
          validation: (rule) =>
            rule.custom((value, ctx) =>
              (ctx.parent as { kind?: string })?.kind === "video" && !value ? "Add a hero video." : true,
            ),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "pillar",
      type: "reference",
      group: "overview",
      to: [{ type: "pillar" }],
      description: "The message pillar this work proves best.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "services",
      type: "array",
      group: "overview",
      of: [defineArrayMember({ type: "reference", to: [{ type: "service" }] })],
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "industry",
      type: "reference",
      group: "overview",
      to: [{ type: "industry" }],
    }),
    defineField({
      name: "mediaTouched",
      title: "Media touched",
      type: "array",
      group: "overview",
      of: [defineArrayMember({ type: "string" })],
      options: { list: [...MEDIA_TYPES], layout: "grid" },
      validation: (rule) => rule.unique(),
    }),
    defineField({
      name: "timeline",
      type: "string",
      group: "overview",
      description: "e.g. “10 weeks”",
    }),

    // ---------- Story ----------
    defineField({
      name: "challenge",
      type: "simpleText",
      group: "story",
      description: "2–4 sentences. What was in the way?",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "idea",
      title: "The idea",
      type: "simpleText",
      group: "story",
      description: "The single idea that held the work together.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "humanAiNotes",
      title: "Human + AI notes",
      type: "simpleText",
      group: "story",
      description:
        "Optional. What AI accelerated, and what people directed. Shown as a toggle on the page when filled in.",
    }),

    // ---------- Execution ----------
    defineField({
      name: "execution",
      type: "array",
      group: "execution",
      description: "Build the body of the case study from these blocks, in any order.",
      of: [
        defineArrayMember({ type: "imageGrid" }),
        defineArrayMember({ type: "videoBlock" }),
        defineArrayMember({ type: "beforeAfter" }),
        defineArrayMember({ type: "quoteBlock" }),
        defineArrayMember({ type: "crossMediaMorph" }),
        defineArrayMember({ type: "richTextBlock" }),
      ],
    }),

    // ---------- Results ----------
    defineField({
      name: "results",
      type: "array",
      group: "results",
      description: "Shown as large figures. 2–4 works best.",
      of: [
        defineArrayMember({
          name: "result",
          type: "object",
          fields: [
            defineField({
              name: "value",
              type: "string",
              description: "e.g. “3×”, “+48%”, “14”",
              validation: (rule) => rule.required().max(12),
            }),
            defineField({
              name: "label",
              type: "string",
              description: "e.g. “channels on one system”",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "value", subtitle: "label" } },
        }),
      ],
      validation: (rule) => rule.max(6),
    }),
    defineField({
      name: "testimonial",
      type: "object",
      group: "results",
      fields: [
        defineField({ name: "quote", type: "text", rows: 4 }),
        defineField({ name: "name", type: "string" }),
        defineField({ name: "role", type: "string", description: "Title and organization" }),
        defineField({
          name: "approved",
          title: "Approved by the client",
          type: "boolean",
          description: "Only real, approved quotes. The quote is hidden on the site until this is on.",
          initialValue: false,
        }),
      ],
      validation: (rule) =>
        rule.custom((value) => {
          const t = value as { quote?: string; name?: string; approved?: boolean } | undefined;
          if (!t?.quote) return true;
          if (!t.name) return "Add who said it.";
          if (!t.approved) return { message: "Not approved yet: this quote is hidden on the site.", level: "warning" } as never;
          return true;
        }),
    }),
    defineField({
      name: "credits",
      type: "array",
      group: "results",
      of: [
        defineArrayMember({
          name: "credit",
          type: "object",
          fields: [
            defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "role", type: "string" }),
          ],
          preview: { select: { title: "name", subtitle: "role" } },
        }),
      ],
    }),
    defineField({
      name: "relatedWork",
      title: "Related work",
      type: "array",
      group: "results",
      description: "Optional. Leave empty to suggest work with the same pillar, services or industry.",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "caseStudy" }],
          options: { filter: ({ document }) => ({ filter: "_id != $id", params: { id: document._id.replace(/^drafts\./, "") } }) },
        }),
      ],
      validation: (rule) => rule.unique().max(3),
    }),

    // ---------- Publishing ----------
    defineField({
      name: "featured",
      title: "Feature on home page",
      type: "boolean",
      group: "publishing",
      initialValue: false,
    }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      group: "publishing",
      description: "Set a future date to schedule: the case study stays hidden until then.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "seo", type: "seo", group: "publishing" }),
  ],
  orderings: [
    { title: "Newest", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: {
    select: {
      title: "title",
      client: "client",
      result: "oneLineResult",
      featured: "featured",
      image: "heroMedia.image",
      poster: "heroMedia.video.poster",
    },
    prepare: ({ title, client, result, featured, image, poster }) => ({
      title: `${featured ? "★ " : ""}${title}`,
      subtitle: [client, result].filter(Boolean).join(" — "),
      media: image ?? poster,
    }),
  },
});
