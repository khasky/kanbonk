// Builds the shared app as a browser extension: dist/extension/chromium/ for Chromium browsers (Chrome, Edge, Brave, Opera,
// Vivaldi) and dist/extension/firefox/ for Firefox, the same files under a Firefox manifest.
// Load it via chrome://extensions → "Load unpacked", or about:debugging → "Load Temporary Add-on" in Firefox.
// `--watch` rebuilds on every change (then press reload on the extensions page).
import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { build } from "vite";

const outDir = "dist/extension/chromium";
const firefoxDir = "dist/extension/firefox";

/** Firefox runs MV3 backgrounds as event pages (no service_worker) and identifies an add-on by its gecko ID. */
function firefoxManifest(manifest) {
  const { key, background, ...rest } = manifest;
  return {
    ...rest,
    background: { scripts: [background.service_worker] },
    browser_specific_settings: {
      gecko: {
        id: "kanbonk@khasky",
        // 140: the first Firefox to read data_collection_permissions, which addons.mozilla.org requires.
        strict_min_version: "140.0",
        // The add-on itself sends nothing anywhere; boards stay in the browser.
        data_collection_permissions: { required: ["none"] },
      },
    },
  };
}

const copyExtensionFiles = {
  name: "kanbonk-extension-files",
  closeBundle() {
    cpSync("extension", outDir, { recursive: true });
    mkdirSync(`${outDir}/icons`, { recursive: true });
    copyFileSync("src-tauri/icons/32x32.png", `${outDir}/icons/32.png`);
    copyFileSync("src-tauri/icons/128x128.png", `${outDir}/icons/128.png`);
    rmSync(firefoxDir, { recursive: true, force: true });
    cpSync(outDir, firefoxDir, { recursive: true });
    const manifest = JSON.parse(readFileSync(`${outDir}/manifest.json`, "utf8"));
    writeFileSync(`${firefoxDir}/manifest.json`, `${JSON.stringify(firefoxManifest(manifest), null, 2)}\n`);
    console.log(`Extension ready in ${outDir}/ (Chromium) and ${firefoxDir}/ (Firefox)`);
  },
};

await build({
  base: "./",
  plugins: [copyExtensionFiles],
  build: { outDir, emptyOutDir: true, watch: process.argv.includes("--watch") ? {} : null },
});
