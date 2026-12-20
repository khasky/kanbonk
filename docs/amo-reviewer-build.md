# Building the Firefox packages from source

For the reviewer of a Firefox Add-ons submission: how to turn the attached source archive into the submitted package. The archive builds both add-ons, **Kanbonk** and **Kanbonk Trello Import**.

## Environment

| Tool | Version |
| --- | --- |
| Operating system | Any that runs Node.js; the release is built on Ubuntu |
| Node.js | 24 |
| pnpm | 11: `npm install -g pnpm@11` |

## Build steps

From the root of the unpacked source archive:

```sh
pnpm install --frozen-lockfile
pnpm build:extension
```

## Output

| Add-on | Built into | Source |
| --- | --- | --- |
| Kanbonk | `dist/extension/firefox/` | `src/`, `extensions/kanbonk/` |
| Kanbonk Trello Import | `dist/trello-import/firefox/` | `extensions/trello-import/`, and `src/backup/zipStream.ts`, which is bundled into `exporter.js` |

The submitted ZIP holds the files of that folder. Kanbonk is bundled and minified by Vite. Kanbonk Trello Import is not minified; only `exporter.js` is bundled. There is no obfuscation, and no code is fetched at build time beyond the npm packages pinned in `pnpm-lock.yaml`.

## Linter warnings

`web-ext lint` reports no errors. The warnings:

| Warning | Add-on | Why it is there |
| --- | --- | --- |
| `KEY_FIREFOX_ANDROID_UNSUPPORTED_BY_MIN_VERSION` | both | `data_collection_permissions` reached Firefox for Android in a later version than desktop. The add-ons are submitted for desktop only |
| `UNSAFE_VAR_ASSIGNMENT` in `panel.js` | Trello Import | The panel's fixed markup. The only inserted values are the add-on's own localized strings, escaped |
| `UNSAFE_VAR_ASSIGNMENT` in `assets/index-*.js` | Kanbonk | React and the Markdown parser behind react-markdown, plus one assignment in `src/ui/MarkdownEditor.tsx`, which fills the description editor with the HTML that `markdownToHtml` makes from the user's Markdown |
| `UNSAFE_VAR_ASSIGNMENT` in `assets/es-*.js` | Kanbonk | html-to-image, which copies a text area into the picture of a card |

## Third-party code

All of it comes unmodified from npm, at the versions in `pnpm-lock.yaml`: React, react-markdown and remark-gfm, the Anthropic and OpenAI SDKs, @noble/ciphers and @noble/hashes (sync encryption), fflate (ZIP), three (3D model previews), html-to-image, qrcode-generator.

## Data collection permissions

**Kanbonk** declares `"required": ["none"]`: it works fully without sending anything. Two features send data at the user's request, and the add-on asks for the matching optional permission with `permissions.request()` before the first use (`dataConsent` in `src/lib/platform.ts`):

| Feature | Permission | What is sent, and to whom |
| --- | --- | --- |
| Connecting an AI provider | `authenticationInfo`, `personalCommunications` | The user's own API key and the text of an AI action, to the provider the user chose |
| Connecting another device | `personallyIdentifyingInfo`, `personalCommunications` | The user's boards with member names and the device name, to the user's own device |

**Kanbonk Trello Import** declares `"none"`: what it reads on trello.com goes into a file on the user's disk or to a Kanbonk page on the same computer.
