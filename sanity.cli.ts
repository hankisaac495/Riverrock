/**
 * Config for the `sanity` CLI (e.g. `npx sanity dataset import`, `npx sanity typegen`).
 */
import { defineCliConfig } from "sanity/cli";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineCliConfig({
  api: { projectId, dataset },
  // `npm run typegen`: extracts schema.json, then writes query result types.
  typegen: {
    path: "./src/**/*.{ts,tsx}",
    schema: "./schema.json",
    generates: "./src/sanity/types.ts",
    overloadClientMethods: true,
  },
});
