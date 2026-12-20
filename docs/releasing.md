# Releasing (maintainers)

The runbook for cutting a release: what to run, what the tag triggers and what ends up on the release page.

## Before any release

Releases are cut from `main`, and every build comes from a `v*` tag on it. Rehearse the packaging when the Tauri config, the icons, the Android project or a platform dependency changed: a manual run builds every platform and keeps the files as workflow artifacts without publishing anything.

```bash
gh workflow run Release --ref main
```

## The first release

The first tag takes `--first-release`: it tags the version already in `package.json` instead of bumping it.

```bash
pnpm release --first-release --dry-run
pnpm release --first-release
git push --follow-tags origin main
```

The flag must not be reused: a second run would tag a version that already exists.

## A normal release

```bash
pnpm release --dry-run   # prints the computed version and changelog section, writes nothing
pnpm release
git push --follow-tags origin main
```

`pnpm release` ([`commit-and-tag-version`](https://github.com/absolute-version/commit-and-tag-version)) derives the next version from the Conventional Commits since the last `v*` tag (a breaking change bumps major, `feat` minor, anything else patch) and writes it to every version file in lockstep: `package.json`, `src-tauri/tauri.conf.json`, `extensions/kanbonk/manifest.json`, `src-tauri/Cargo.toml` and `src-tauri/Cargo.lock`. Android takes its version code and name from `tauri.conf.json`. It then writes the `CHANGELOG.md` section, commits `chore(release): <version>` and tags it. `--release-as minor` or `--release-as 1.0.0` overrides the derived version.

## What the tag triggers

Pushing the tag starts [`.github/workflows/release.yml`](../.github/workflows/release.yml):

| Job | Does |
| --- | --- |
| `checks` | the CI workflow: lint, unit tests, builds, browser tests |
| `create-release` | creates the release as a draft |
| `desktop` | Windows x64 and ARM64, Linux x64 and ARM64, macOS Apple Silicon and Intel, with `tauri build` |
| `android` | a signed universal APK and App Bundle |
| `web-and-extension` | the static web app and the extension for Chromium browsers (Chrome, Edge, Brave, Opera, Vivaldi) and for Firefox, and the same two builds of the Trello Import helper, zipped |
| `finalize-release` | replaces the placeholder notes with the version's `CHANGELOG.md` section |

Each build job names its files `Kanbonk-<version>-<os>-<arch>[-setup].<ext>` (`scripts/rename-release-assets.mjs`) before uploading. The draft is never published automatically: check the files, then publish it on the Releases page.

## Secrets

| Secret | Used for |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | the release keystore, `base64 -w0 kanbonk.jks` |
| `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD` | its key alias and password (one password for the store and the key) |
| `GITLAB_TOKEN`, `CODEBERG_TOKEN`, `BITBUCKET_TOKEN` | the mirrors in `mirror.yml`; a host whose secret is empty is skipped |

The Android job fails without the keystore: an unsigned release APK does not install. Desktop installers are unsigned, so Windows SmartScreen and macOS Gatekeeper warn on first launch.

## Store submission

Not automated. Kanbonk and Kanbonk Trello Import are two separate items in every store.

```bash
git checkout vX.Y.Z
pnpm install --frozen-lockfile
pnpm zip:store
```

| Store | Packages in `dist/store/` |
| --- | --- |
| Chrome Web Store, Edge Add-ons | `kanbonk-<version>-chromium.zip`, `kanbonk-trello-import-<version>-chromium.zip` |
| Firefox Add-ons | `kanbonk-<version>-firefox.zip`, `kanbonk-trello-import-<version>-firefox.zip`, and `kanbonk-<version>-sources.zip` as the source code of both |

The Chromium packages carry no manifest `key`: the stores assign their own extension ID and refuse a package with a key. The release page's ZIPs keep it, so an unpacked copy has a stable ID.

What to fill in:

- texts: [store-listing-copy.md](store-listing-copy.md), other languages in [store-listing-translations.md](store-listing-translations.md);
- images: [`assets/store/kanbonk/`](../assets/store/kanbonk/) and [`assets/store/trello-import/`](../assets/store/trello-import/). `pnpm build:extension && node scripts/store-images.mjs` draws them again after the interface changes;
- privacy policy: [PRIVACY.md](../PRIVACY.md); the Kanbonk listing links to <https://kanbonk.com/privacy>;
- Firefox reviewer's build steps: [amo-reviewer-build.md](amo-reviewer-build.md).

Kanbonk Trello Import has its own version, which `pnpm release` does not bump: raise it in `extensions/trello-import/manifest.json` whenever that extension changes, because a store refuses a version it already has.

### The store IDs of Kanbonk Trello Import

A Kanbonk page on localhost reaches the extension in Chromium browsers by its ID, and each store assigns a new one. Before the listing goes public:

1. upload the package as a draft in the Chrome Web Store and Edge Add-ons, and copy the two IDs;
2. add them to `extensionIds` in [`src/trello/bridge.ts`](../src/trello/bridge.ts) and release Kanbonk.

Until then the store version exports ZIP archives, but Kanbonk on localhost does not find it. Firefox needs no ID.

## Not built

- iOS: needs an Apple developer account and signing certificates.
- Safari: the extension has to be wrapped in a macOS app with Xcode and signed with an Apple developer account, and Safari has no `downloads` API, which automatic backups in the extension use.

## When a release goes wrong

Delete the draft and the tag, fix the cause on `main`, and release again:

```bash
gh release delete vX.Y.Z --yes
git push origin :refs/tags/vX.Y.Z
git tag -d vX.Y.Z
```
