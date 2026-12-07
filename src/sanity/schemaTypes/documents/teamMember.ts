import { defineField, defineType } from "sanity";
import { UserIcon } from "@sanity/icons/User";

export const teamMember = defineType({
  name: "teamMember",
  title: "Team member",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "role", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "photo", type: "altImage" }),
    defineField({ name: "bio", type: "simpleText" }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers show first on the About page.",
      initialValue: 0,
    }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "role", media: "photo" } },
});
