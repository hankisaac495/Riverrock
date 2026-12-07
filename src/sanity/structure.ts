import type { StructureResolver } from "sanity/structure";

// Studio sidebar. Phase 2 adds the siteSettings singleton and groups the
// taxonomy types (pillars, services, industries) under one heading.
export const structure: StructureResolver = (S) =>
  S.list().title("River Rock Creative").items(S.documentTypeListItems());
