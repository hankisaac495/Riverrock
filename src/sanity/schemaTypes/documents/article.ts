import { defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons/DocumentText";

/** Insights articles. The /insights section is hidden (404, no links) until siteSettings.showInsights is on. */
export const article = defineType({
  name: "article",
  title: "Article",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      description: "One or two sentences for the article list.",
      validation: (rule) => rule.max(240),
    }),
    defineField({ name: "coverImage", title: "Cover image", type: "altImage" }),
    defineField({ name: "body", type: "richText", validation: (rule) => rule.required() }),
    defineField({ name: "author", type: "reference", to: [{ type: "teamMember" }] }),
    defineField({
      name: "publishedAt",
      title: "Publish date",
      type: "datetime",
      description: "Set a future date to schedule.",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "seo", type: "seo" }),
  ],
  orderings: [
    { title: "Newest", name: "publishedAtDesc", by: [{ field: "publishedAt", direction: "desc" }] },
  ],
  preview: { select: { title: "title", subtitle: "author.name", media: "coverImage" } },
});
