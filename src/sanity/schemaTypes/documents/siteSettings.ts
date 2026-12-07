import { defineArrayMember, defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons/Cog";

/** Singleton (document id "siteSettings"): global copy, nav, footer, contact details. */
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "tagline",
      type: "string",
      description: "The big idea, e.g. “Shaped by the current.”",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "descriptor",
      type: "string",
      description: "e.g. “Building brand ecosystems.”",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Default description",
      type: "text",
      rows: 3,
      description: "Default text for search results and link previews.",
      validation: (rule) => rule.max(160),
    }),
    defineField({
      name: "nav",
      title: "Main navigation",
      type: "array",
      of: [
        defineArrayMember({
          name: "navItem",
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "href",
              title: "Link",
              type: "string",
              description: "A site path like /work, or a full URL.",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "href" } },
        }),
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "Header button label",
      type: "string",
      initialValue: "Start a project",
    }),
    defineField({
      name: "contactEmail",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({ name: "phone", type: "string" }),
    defineField({
      name: "location",
      type: "string",
      description: "Shown in the footer, e.g. “Washington, DC area”.",
    }),
    defineField({
      name: "footerNote",
      type: "string",
      description: "Short line in the footer.",
    }),
    defineField({
      name: "social",
      title: "Social links",
      type: "array",
      of: [
        defineArrayMember({
          name: "socialLink",
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "url", type: "url", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
    defineField({
      name: "showWork",
      title: "Show Work on the site",
      type: "boolean",
      description:
        "Off: the Work pages return “not found” and every link to them (menu, home page, Services) is hidden. Case studies stay here, ready for when you turn this on.",
      initialValue: false,
    }),
    defineField({
      name: "showInsights",
      title: "Show Insights on the site",
      type: "boolean",
      description:
        "Off: the Insights pages return “not found” and the menu link is hidden. Articles stay here, ready for when you turn this on.",
      initialValue: false,
    }),
    defineField({ name: "seo", title: "Default share image", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
