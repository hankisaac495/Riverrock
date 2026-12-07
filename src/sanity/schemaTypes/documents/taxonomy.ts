import { defineField, defineType } from "sanity";
import { BulbOutlineIcon } from "@sanity/icons/BulbOutline";
import { TagIcon } from "@sanity/icons/Tag";
import { ThListIcon } from "@sanity/icons/ThList";

/** Message pillars: Coherence, Craft, Systems, Momentum. */
export const pillar = defineType({
  name: "pillar",
  title: "Pillar",
  type: "document",
  icon: BulbOutlineIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "claim",
      type: "string",
      description: "The core claim, e.g. “One brand, every medium.”",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({
      name: "order",
      type: "number",
      description: "Lower numbers show first.",
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "claim" } },
});

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  icon: ThListIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "pillar",
      type: "reference",
      to: [{ type: "pillar" }],
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "description", type: "text", rows: 4 }),
    defineField({
      name: "order",
      type: "number",
      description: "Order within its pillar. Lower numbers show first.",
      initialValue: 0,
    }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", subtitle: "pillar.name" } },
});

export const industry = defineType({
  name: "industry",
  title: "Industry",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
  ],
});
