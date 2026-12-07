import type { SchemaTypeDefinition } from "sanity";

import { altImage, figure } from "./objects/altImage";
import { video } from "./objects/video";
import { seo } from "./objects/seo";
import { simpleText, richText } from "./objects/portableText";
import { executionBlocks } from "./blocks";

import { caseStudy } from "./documents/caseStudy";
import { pillar, service, industry } from "./documents/taxonomy";
import { teamMember } from "./documents/teamMember";
import { article } from "./documents/article";
import { siteSettings } from "./documents/siteSettings";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  caseStudy,
  pillar,
  service,
  industry,
  teamMember,
  article,
  siteSettings,
  // Objects
  altImage,
  figure,
  video,
  seo,
  simpleText,
  richText,
  ...executionBlocks,
];

/** Document types that exist once (no "create new"). */
export const singletonTypes = new Set(["siteSettings"]);
