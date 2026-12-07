import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO & sharing",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Overrides the page title in search results. Keep under 60 characters.",
      validation: (rule) => rule.max(60).warning("Long titles get cut off in search results."),
    }),
    defineField({
      name: "description",
      type: "text",
      rows: 3,
      description: "One or two sentences for search results and link previews.",
      validation: (rule) => rule.max(160).warning("Over 160 characters gets cut off."),
    }),
    defineField({
      name: "shareImage",
      title: "Share image",
      type: "altImage",
      description: "Shown when the page is shared. Falls back to the hero image. 1200×630 is ideal.",
    }),
  ],
});
