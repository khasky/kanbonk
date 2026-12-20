// Packs what the browser stores take into dist/store/, from the builds of scripts/build-extension.mjs:
//   <name>-<version>-chromium.zip  Chrome Web Store and Edge Add-ons, without the manifest `key`: both stores assign
//                                  their own extension ID and refuse a package that carries one
//   <name>-<version>-firefox.zip   Firefox Add-ons
//   kanbonk-<version>-sources.zip  the committed sources, for the Firefox reviewer (docs/amo-reviewer-build.md)
// Usage: pnpm zip:store, on the released tag.
import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { strToU8, zipSync } from "fflate";

const out = "dist/store";
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

function pack(name, folder, browser) {
  const root = `${folder}/${browser}`;
  const { key, ...manifest } = JSON.parse(readFileSync(`${root}/manifest.json`, "utf8"));
  const files = {};
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    files[relative(root, path).replaceAll("\\", "/")] = readFileSync(path);
  }
  files["manifest.json"] = strToU8(`${JSON.stringify(manifest, null, 2)}\n`);
  const zip = `${out}/${name}-${manifest.version}-${browser}.zip`;
  writeFileSync(zip, zipSync(files));
  console.log(zip);
}

for (const browser of ["chromium", "firefox"]) {
  pack("kanbonk", "dist/extension", browser);
  pack("kanbonk-trello-import", "dist/trello-import", browser);
}

const { version } = JSON.parse(readFileSync("package.json", "utf8"));
const sources = `${out}/kanbonk-${version}-sources.zip`;
execFileSync("git", ["archive", "--format=zip", "-o", sources, "HEAD"]);
console.log(sources);
if (execFileSync("git", ["status", "--porcelain"], { encoding: "utf8" }).trim())
  console.warn("Uncommitted changes are in the packages but not in the sources: commit before submitting.");
