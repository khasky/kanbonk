// Builds both browser extensions from one source each, for every browser:
//   dist/extension/{chromium,firefox}/     Kanbonk itself (the shared app, built with Vite, plus extension/)
//   dist/trello-import/{chromium,firefox}/ the Trello Import helper (extensions/trello-import/, its exporter bundled)
// chromium/ is for Chrome, Edge, Brave, Opera and Vivaldi; firefox/ holds the same files under a Firefox manifest.
// Load it via chrome://extensions → "Load unpacked", or about:debugging → "Load Temporary Add-on" in Firefox.
// `--watch` rebuilds Kanbonk on every change (then press reload on the extensions page).
import { copyFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { build } from "vite";

/**
 * Firefox runs MV3 backgrounds as event pages (no service_worker), ignores `key`, has no externally_connectable and
 * identifies an add-on by its gecko ID.
 */
function firefoxManifest(manifest, id, dataCollection) {
  const { key, background, externally_connectable, ...rest } = manifest;
  return {
    ...rest,
    background: { scripts: [background.service_worker] },
    browser_specific_settings: {
      gecko: {
        id,
        // 140: the first Firefox to read data_collection_permissions, which addons.mozilla.org requires.
        strict_min_version: "140.0",
        data_collection_permissions: dataCollection,
      },
    },
  };
}

function copyIcons(outDir) {
  mkdirSync(`${outDir}/icons`, { recursive: true });
  copyFileSync("src-tauri/icons/32x32.png", `${outDir}/icons/32.png`);
  copyFileSync("src-tauri/icons/128x128.png", `${outDir}/icons/128.png`);
}

/** Copies `<outRoot>/chromium` to `<outRoot>/firefox` under a Firefox manifest. */
function browserBuilds(outRoot, id, dataCollection, firefoxChanges = (manifest) => manifest) {
  const chromium = `${outRoot}/chromium`;
  const firefox = `${outRoot}/firefox`;
  rmSync(firefox, { recursive: true, force: true });
  cpSync(chromium, firefox, { recursive: true });
  const manifest = JSON.parse(readFileSync(`${chromium}/manifest.json`, "utf8"));
  writeFileSync(
    `${firefox}/manifest.json`,
    `${JSON.stringify(firefoxChanges(firefoxManifest(manifest, id, dataCollection)), null, 2)}\n`,
  );
  console.log(`Ready in ${chromium}/ (Chromium) and ${firefox}/ (Firefox)`);
}

async function buildTrelloImport() {
  const outRoot = "dist/trello-import";
  rmSync(outRoot, { recursive: true, force: true });
  cpSync("extensions/trello-import", `${outRoot}/chromium`, { recursive: true });
  copyIcons(`${outRoot}/chromium`);
  // relay.js stands in for externally_connectable in Firefox; Chromium browsers message the worker directly.
  rmSync(`${outRoot}/chromium/relay.js`);
  // A content script cannot import modules: exporter.js is bundled with the ZIP writer it shares with the app.
  await build({
    configFile: false,
    logLevel: "warn",
    build: {
      outDir: `${outRoot}/chromium`,
      emptyOutDir: false,
      minify: false,
      lib: {
        entry: "extensions/trello-import/exporter.js",
        formats: ["iife"],
        name: "kanbonkExporter",
        fileName: () => "exporter.js",
      },
    },
  });
  const chromiumManifest = JSON.parse(readFileSync(`${outRoot}/chromium/manifest.json`, "utf8"));
  const pages = chromiumManifest.externally_connectable.matches;
  // What it reads on trello.com goes into a file or to Kanbonk in the same browser.
  browserBuilds(outRoot, "kanbonk-trello-import@khasky", { required: ["none"] }, (manifest) => ({
    ...manifest,
    content_scripts: [...manifest.content_scripts, { matches: pages, js: ["relay.js"] }],
  }));
  cpSync("extensions/trello-import/relay.js", `${outRoot}/firefox/relay.js`);
}

const outDir = "dist/extension/chromium";
const copyExtensionFiles = {
  name: "kanbonk-extension-files",
  closeBundle() {
    cpSync("extensions/kanbonk", outDir, { recursive: true });
    copyIcons(outDir);
    // Nothing leaves the browser until the user connects an AI provider or another device: dataConsent() in
    // src/lib/platform.ts asks for these at that moment.
    browserBuilds("dist/extension", "kanbonk@khasky", {
      required: ["none"],
      optional: ["authenticationInfo", "personallyIdentifyingInfo", "personalCommunications"],
    });
  },
};

await buildTrelloImport();
await build({
  base: "./",
  plugins: [copyExtensionFiles],
  build: { outDir, emptyOutDir: true, watch: process.argv.includes("--watch") ? {} : null },
});
