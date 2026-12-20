<div align="center">

<img src="src-tauri/icons/128x128@2x.png" width="104" height="104" alt="Kanbonk: a letter K made of cards">

# Kanbonk

Local-first Kanban boards for desktop, browser and mobile. No account, no cloud, no server.

[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE) [![Version](https://img.shields.io/github/package-json/v/khasky/kanbonk?color=blue)](./package.json) [![GitHub issues](https://img.shields.io/github/issues/khasky/kanbonk)](https://github.com/khasky/kanbonk/issues) ![Platforms](https://img.shields.io/badge/platform-web%20%7C%20Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20Android%20%7C%20extension-blue.svg) [![Downloads](https://img.shields.io/github/downloads/khasky/kanbonk/total)](https://github.com/khasky/kanbonk/releases) [![CI](https://github.com/khasky/kanbonk/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/khasky/kanbonk/actions/workflows/ci.yml) [![Sponsor](https://img.shields.io/badge/sponsor-%E2%9D%A4-ea4aaa.svg?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/khasky) [![Emojery](https://api.emojery.app/badge/github/khasky/kanbonk.svg)](https://emojery.app/react?t=github/khasky/kanbonk)

[Features](#features) · [Install](#install) · [Build from source](#build-from-source-and-development) · [Privacy](#privacy-and-security) · [Documentation](#documentation) · [Project status](#project-status) · [Contributing](#contributing) · [Security](#security) · [Support](#support) · [License](#license)

<img src="docs/images/board.png" width="100%" alt="A Kanbonk board with a Development zone grouping four lists">

<sub>Built with <b>React</b> · <b>TypeScript</b> · <b>Tauri</b></sub>

</div>

Kanbonk keeps every workspace, board, list, card and attachment on your own devices. Devices sync directly with each other over Wi-Fi, a private peer-to-peer link or an encrypted file you pass by Bluetooth, and existing boards come in from Trello JSON, ZIP and CSV exports.

## Features

Everything a Kanban board needs, kept on your own devices.

- 🗂️ **Lists, cards and zones** — drag lists and cards, group adjacent lists into zones (e.g. *Development* = Todo + In progress + Testing), open a card over the board or as its own page.
- 📝 **Rich cards** — Markdown description and comments, start and due dates, checklists, labels in any color, members, attachments, covers and full-card colors, sub-cards, clones, share as print, PNG, JSON, link or QR code.
- 📅 **Calendar, graph and links** — week, month and year views where cards stretch like events; Jira-style links (sub-cards, blocks, relates, duplicates) and a graph that shows what blocks what.
- 🔎 **Instant search** — on the board and across all workspaces, with filters such as `board:`, `label:`, `due:overdue` and `has:attachments`.
- ⚡ **Fast on big boards** — stays responsive with thousands of cards, on phones too ([load test results](docs/testing.md#performance)).
- 🛟 **Your data stays yours** — a 30-day trash that restores what an item needs, full revision history, version snapshots every 10 minutes and scheduled full ZIP backups with all files.
- 🔄 **Sync without a cloud** — over Wi-Fi through a relay that only sees encrypted packets, peer-to-peer over the internet, or an encrypted file by Bluetooth, USB or messenger. A new device must be trusted first, and concurrent edits ask which version to keep.
- 🤖 **AI with your own key, and agents** — Claude, ChatGPT, Gemini or any OpenAI-compatible server turns emails and notes into cards and writes the board's project document; nothing is sent without a click. An MCP server lets AI agents work on boards.
- 📦 **Trello in and out** — import Trello JSON, CSV and ZIP archives with every attachment (the Kanbonk Trello Import extension exports a board in one click); export any board as Trello-shaped JSON or CSV.
- 🧹 **Duplicate finder** — finds cards that say the same thing, entirely on the device, and merges them.

The [feature guide](docs/features.md) covers every page and setting.

## Install

Download the file for your platform from the [latest release](https://github.com/khasky/kanbonk/releases/latest):

| Platform | File |
| --- | --- |
| Windows | `Kanbonk-<version>-win-x64-setup.exe`, `-win-x64.msi`, `-win-arm64-setup.exe` |
| macOS | `Kanbonk-<version>-mac-arm64.dmg` (Apple Silicon), `-mac-x64.dmg` (Intel) |
| Linux | `.AppImage`, `.deb` or `.rpm` for x64 and arm64 |
| Android | `Kanbonk-<version>-android-universal.apk` |
| Chrome, Edge, Brave, Opera, Vivaldi | `Kanbonk-<version>-extension-chromium.zip`: unzip, then **Load unpacked** on the extensions page in Developer mode |
| Firefox | `Kanbonk-<version>-extension-firefox.zip`: **Load Temporary Add-on** on `about:debugging#/runtime/this-firefox` |
| Web | `Kanbonk-<version>-web.zip`: a static site for any web server |
| Trello Import helper | `Kanbonk-<version>-trello-import-<browser>.zip`, see [docs/trello.md](docs/trello.md#getting-attachments) |

Installers are not signed yet, so Windows SmartScreen and macOS Gatekeeper warn on first launch.

## Build from source and development

### Prerequisites

- [Node.js](https://nodejs.org/) 22.12 or newer
- [pnpm](https://pnpm.io/)
- For native builds, the [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/): Rust, plus JDK 17 and the Android SDK and NDK for Android

### Clone and run

```sh
git clone https://github.com/khasky/kanbonk.git
cd kanbonk
pnpm install
pnpm dev
```

Open the address Vite prints (by default `http://localhost:1420`). Data is stored in the browser's IndexedDB on this device.

To use Kanbonk from a phone on the same Wi-Fi, build and start the LAN server with your computer's local IP, then open `http://<ip>:4174` on the phone:

```sh
pnpm build
pnpm serve:lan 192.168.1.10 4174
```

### Platforms

One React app in `src/` runs everywhere; the platform-specific code lives in a single module, [`src/lib/platform.ts`](src/lib/platform.ts).

| Platform | Develop | Build | Output |
| --- | --- | --- | --- |
| Web | `pnpm dev` | `pnpm build` | `dist/web/` |
| Chromium and Firefox extension | `pnpm dev:extension` | `pnpm build:extension` | `dist/extension/chromium/`, `dist/extension/firefox/` |
| Trello Import helper | | `pnpm build:extension` | `dist/trello-import/chromium/`, `dist/trello-import/firefox/` |
| Windows, macOS, Linux (Tauri) | `pnpm tauri dev` | `pnpm tauri build` | installers in `src-tauri/target/release/bundle/` |
| Android (Tauri) | `pnpm tauri android dev` | `pnpm tauri android build -- --apk` | APK in `src-tauri/gen/android/app/build/outputs/apk/` |

Step-by-step setup is in [docs/platforms.md](docs/platforms.md), and how a release is cut in [docs/releasing.md](docs/releasing.md).

### Testing

```sh
pnpm test       # unit tests (Vitest)
pnpm test:e2e   # browser tests (Playwright)
pnpm build      # type check and production build
```

What each suite covers and what has been verified by hand is in [docs/testing.md](docs/testing.md).

## Privacy and security

- **No account, telemetry or Kanbonk server.** Each device keeps its data locally, in IndexedDB in browsers and in the app WebViews.
- **Encrypted Wi-Fi sync.** Packets are encrypted end to end with XChaCha20-Poly1305 under a key derived from a 128-bit pairing code. The relay forwards ciphertext and never stores data.
- **Encrypted peer-to-peer sync.** WebRTC data channels use DTLS. Public STUN servers learn only network addresses.
- **Encrypted file bundles.** A sync file is encrypted with the pairing code of a trusted device.
- **AI only on request.** The assistant is off until you add your own key. The key stays on the device, and board data goes straight to the chosen provider only when you press an AI action (see [docs/ai.md](docs/ai.md#privacy)).
- **Trusted networks only for the LAN server.** It serves the app over plain HTTP, so anyone on that network could tamper with the page before encryption starts.

The design and its limits are described in [docs/sync.md](docs/sync.md), and the privacy policy of the browser extensions is in [PRIVACY.md](PRIVACY.md).

## Documentation

| Document | Contents |
| --- | --- |
| [Feature guide](docs/features.md) | Pages, cards, zones, calendar, graph, search syntax, automation, reminders |
| [Architecture](docs/architecture.md) | Code layout, state flow, routing, platform layer |
| [Data model](docs/data-model.md) | Entities, IDs, revisions, soft delete, tombstones |
| [Sync](docs/sync.md) | Transports, encryption, trusted devices, merge and conflicts |
| [Trash and dependencies](docs/trash-and-dependencies.md) | Delete, restore chains, 30-day purge, card dependencies |
| [AI and the board document](docs/ai.md) | Project document, AI providers, privacy, inbox triage, citations |
| [MCP server](docs/mcp.md) | Connecting AI agents, tools, security |
| [Backups](docs/backups.md) | Automatic snapshots, scheduled full backups, ZIP backup format |
| [Trello import and export](docs/trello.md) | JSON, ZIP and CSV formats, the Trello import extension |
| [Platforms](docs/platforms.md) | Building and developing for web, extension, Windows, Android |
| [Testing](docs/testing.md) | Automated tests, what has been verified, manual device checklist |

## Project status

The web app, the Windows build, the Chrome/Edge extension and the Android build in an emulator have been tested. Sync between physical phones, Bluetooth transfer, peer-to-peer across different networks and iOS builds have not been verified yet. The full list is in [docs/testing.md](docs/testing.md).

## Contributing

Bug reports, ideas and pull requests are welcome. See [CONTRIBUTING.md](./CONTRIBUTING.md) for branch naming, commit conventions and checks. Taking part is covered by the [Code of Conduct](./CODE_OF_CONDUCT.md).

## Security

Found a vulnerability? Don't open a public issue — report it privately, see [SECURITY.md](./SECURITY.md).

## Support

If **Kanbonk** is useful to you, you can support development:

- [GitHub Sponsors](https://github.com/sponsors/khasky)
- [Patreon](https://www.patreon.com/khasky)
- [Ko-Fi](https://ko-fi.com/khasky)

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.
