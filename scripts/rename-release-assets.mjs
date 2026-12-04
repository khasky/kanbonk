// @ts-check
//
// Usage: node scripts/rename-release-assets.mjs <version> <output dir> <file>...
//
// Copies each built file into the output directory under its release name (see lib/release-assets.mjs). A build
// job runs it on its own files before uploading, so the release only ever holds final names.

import { copyFileSync, mkdirSync } from "node:fs";
import { basename, join } from "node:path";
import { assetName } from "./lib/release-assets.mjs";

const [version, output, ...files] = process.argv.slice(2);
if (!version || !output || !files.length) {
  console.error("Usage: node scripts/rename-release-assets.mjs <version> <output dir> <file>...");
  process.exit(1);
}
mkdirSync(output, { recursive: true });
for (const file of files) {
  const name = assetName(basename(file), version);
  copyFileSync(file, join(output, name));
  console.log(`${basename(file)} -> ${name}`);
}
