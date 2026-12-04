// @ts-check
//
// Gives every release file one naming scheme, Kanbonk-<version>-<os>-<arch>[-setup].<ext>, in place of the names
// each tool picks (Tauri: Kanbonk_0.2.0_x64-setup.exe, Kanbonk_0.2.0_amd64.deb, Kanbonk-0.2.0-1.x86_64.rpm;
// Gradle: app-universal-release.apk), so the release page sorts by platform and a download says what it is.

/** [ending, os, extension, suffix]: the first ending that matches decides; `-setup.exe` before `.exe`. */
const FORMATS = [
  ["-setup.exe", "win", "exe", "-setup"],
  [".msi", "win", "msi", ""],
  [".dmg", "mac", "dmg", ""],
  [".app.tar.gz", "mac", "app.tar.gz", ""],
  [".AppImage", "linux", "AppImage", ""],
  [".deb", "linux", "deb", ""],
  [".rpm", "linux", "rpm", ""],
  [".apk", "android", "apk", ""],
  [".aab", "android", "aab", ""],
];

/**
 * @param {string} name the file name a build tool wrote, or one of the names the release jobs give their zips
 * @param {string} version release version without the `v` prefix
 * @returns {string}
 */
export function assetName(name, version) {
  if (name === "extension-chromium.zip" || name === "extension-firefox.zip") return `Kanbonk-${version}-${name}`;
  if (name === "web.zip") return `Kanbonk-${version}-web.zip`;
  const format = FORMATS.find(([ending]) => name.endsWith(ending));
  if (!format) throw new Error(`unclassified release asset: ${name}`);
  const [, os, extension, suffix] = format;
  // Gradle's universal build holds every Android ABI in one file.
  const architecture =
    os === "android" && /universal/.test(name)
      ? "universal"
      : /aarch64|arm64/.test(name)
        ? "arm64"
        : /x64|x86_64|amd64/.test(name)
          ? "x64"
          : null;
  if (!architecture) throw new Error(`no architecture in asset name: ${name}`);
  return `Kanbonk-${version}-${os}-${architecture}${suffix}.${extension}`;
}
