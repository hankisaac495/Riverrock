import { defineField, defineType } from "sanity";

/**
 * Image with required alt text (WCAG). Use this everywhere instead of the
 * plain `image` type. Mark an image decorative to skip the alt text.
 */
const altFields = [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe what the image shows, for people using screen readers.",
      validation: (rule) =>
        rule.custom((alt, context) => {
          const parent = context.parent as { asset?: unknown; decorative?: boolean } | undefined;
          if (!parent?.asset || parent.decorative) return true;
          return alt?.trim() ? true : "Alt text is required (or mark the image decorative).";
        }),
    }),
    defineField({
      name: "decorative",
      title: "Decorative only",
      type: "boolean",
      description: "Purely visual, carries no information. Screen readers will skip it.",
      initialValue: false,
    }),
];

export const altImage = defineType({
  name: "altImage",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: altFields,
});

/** Image with alt text and an optional caption, for use inside rich text. */
export const figure = defineType({
  name: "figure",
  title: "Image",
  type: "image",
  options: { hotspot: true },
  fields: [...altFields, defineField({ name: "caption", type: "string" })],
});
