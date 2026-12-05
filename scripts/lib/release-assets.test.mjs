import { expect, it } from "vitest";
import { assetName } from "./release-assets.mjs";

it("names every file a release job produces by version, OS and architecture", () => {
  const names = {
    "Kanbonk_0.2.0_x64-setup.exe": "Kanbonk-0.2.0-win-x64-setup.exe",
    "Kanbonk_0.2.0_arm64-setup.exe": "Kanbonk-0.2.0-win-arm64-setup.exe",
    "Kanbonk_0.2.0_x64_en-US.msi": "Kanbonk-0.2.0-win-x64.msi",
    "Kanbonk_0.2.0_aarch64.dmg": "Kanbonk-0.2.0-mac-arm64.dmg",
    "Kanbonk_0.2.0_x64.dmg": "Kanbonk-0.2.0-mac-x64.dmg",
    "Kanbonk_0.2.0_amd64.AppImage": "Kanbonk-0.2.0-linux-x64.AppImage",
    "Kanbonk_0.2.0_aarch64.AppImage": "Kanbonk-0.2.0-linux-arm64.AppImage",
    "Kanbonk_0.2.0_amd64.deb": "Kanbonk-0.2.0-linux-x64.deb",
    "Kanbonk_0.2.0_arm64.deb": "Kanbonk-0.2.0-linux-arm64.deb",
    "Kanbonk-0.2.0-1.x86_64.rpm": "Kanbonk-0.2.0-linux-x64.rpm",
    "Kanbonk-0.2.0-1.aarch64.rpm": "Kanbonk-0.2.0-linux-arm64.rpm",
    "app-universal-release.apk": "Kanbonk-0.2.0-android-universal.apk",
    "app-universal-release.aab": "Kanbonk-0.2.0-android-universal.aab",
    "extension-chromium.zip": "Kanbonk-0.2.0-extension-chromium.zip",
    "extension-firefox.zip": "Kanbonk-0.2.0-extension-firefox.zip",
    "trello-import-chromium.zip": "Kanbonk-0.2.0-trello-import-chromium.zip",
    "trello-import-firefox.zip": "Kanbonk-0.2.0-trello-import-firefox.zip",
    "web.zip": "Kanbonk-0.2.0-web.zip",
  };
  for (const [from, to] of Object.entries(names)) expect(assetName(from, "0.2.0"), from).toBe(to);
});

it("refuses a file it cannot place instead of guessing", () => {
  expect(() => assetName("notes.txt", "0.2.0")).toThrow("unclassified");
  expect(() => assetName("Kanbonk_0.2.0.dmg", "0.2.0")).toThrow("no architecture");
});
