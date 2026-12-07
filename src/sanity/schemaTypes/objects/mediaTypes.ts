/** The media a case study can touch. Shared by the schema, filters and the morph block. */
export const MEDIA_TYPES = [
  { title: "Print", value: "print" },
  { title: "Web", value: "web" },
  { title: "Social", value: "social" },
  { title: "Motion", value: "motion" },
  { title: "Packaging", value: "packaging" },
  { title: "Environmental", value: "environmental" },
  { title: "Conversational / AI", value: "conversational" },
  { title: "Out of home", value: "out-of-home" },
  { title: "Broadcast", value: "broadcast" },
  { title: "Email", value: "email" },
  { title: "Events", value: "events" },
] as const;

export type MediaType = (typeof MEDIA_TYPES)[number]["value"];
