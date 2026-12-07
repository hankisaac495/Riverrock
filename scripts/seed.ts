/**
 * Loads the seed content into Sanity.
 *
 *   npm run seed
 *
 * Needs in .env.local (or the environment):
 *   NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET,
 *   SANITY_API_WRITE_TOKEN  (sanity.io/manage → API → Tokens → Editor)
 *
 * Safe to run more than once: documents are created-or-replaced by id, and
 * images are only uploaded once (matched by file name).
 */
import { createClient } from "@sanity/client";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { allDocuments } from "../seed/content.ts";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN first (see .env.example).");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2026-12-01", useCdn: false });
const imageDir = path.join(import.meta.dirname, "..", "seed", "images");
// Promises, not ids: the same image used twice in one document is only uploaded once.
const uploads = new Map<string, Promise<string>>();

function assetIdFor(file: string): Promise<string> {
  let pending = uploads.get(file);
  if (!pending) {
    pending = (async () => {
      const existing = await client.fetch<string | null>(
        `*[_type == "sanity.imageAsset" && originalFilename == $file][0]._id`,
        { file },
      );
      const id =
        existing ??
        (await client.assets.upload("image", await readFile(path.join(imageDir, file)), { filename: file }))._id;
      console.log(`  image ${file} → ${id}`);
      return id;
    })();
    uploads.set(file, pending);
  }
  return pending;
}

/** Walk a document and replace every { _sanityAsset: "file.jpg" } with an asset reference. */
async function resolveAssets(value: unknown): Promise<unknown> {
  if (Array.isArray(value)) return Promise.all(value.map(resolveAssets));
  if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if (typeof obj._sanityAsset === "string") {
      return { _type: "reference", _ref: await assetIdFor(obj._sanityAsset) };
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(obj)) out[k] = await resolveAssets(v);
    return out;
  }
  return value;
}

console.log(`Seeding ${projectId}/${dataset}…`);
const tx = client.transaction();
for (const doc of allDocuments) {
  tx.createOrReplace((await resolveAssets(doc)) as typeof doc);
}
await tx.commit();
console.log(`Done: ${allDocuments.length} documents.`);
