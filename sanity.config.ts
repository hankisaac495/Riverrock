"use client";

/**
 * Sanity Studio configuration, mounted at /studio (src/app/studio/[[...tool]]).
 */
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { apiVersion, dataset, projectId, studioBasePath } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  name: "river-rock",
  title: "River Rock Creative",
  basePath: studioBasePath,
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    // GROQ playground, for building and testing queries in the Studio.
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
