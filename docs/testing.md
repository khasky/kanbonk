# Testing

## Automated tests

```sh
pnpm test         # Vitest, all files in tests/
pnpm test:e2e     # Playwright, all files in e2e/
pnpm build        # TypeScript type check and production build
pnpm test:load    # browser load test, see Performance below
```

Vitest runs two projects, configured in `vitest.config.ts`: `unit` runs every file in parallel, then `perf` runs `heavyBoard.test.ts` alone. Time budgets measure wall-clock time, and measured while other test files compete for the CPU they would report the machine's load instead of the code's speed.

| Test file | Covers |
|---|---|
| `model.test.ts` | IDs, revisions, search, list operations, copying, dependencies |
| `cardTransfer.test.ts`, `checklist.test.ts` | Moving and copying cards, templates, checklist operations |
| `sync.test.ts` | Merging states, fast-forward, conflicts, conflict resolution |
| `lanSync.test.ts`, `lanServer.test.ts` | The sync protocol, chunking, files, encryption, trusted devices; the LAN relay |
| `trash.test.ts` | Soft delete, restore chains, purge, tombstone sync |
| `zones.test.ts` | Zones: grouping, contiguity, list and zone drag and drop, removal, sync, backup validation |
| `newModules.test.ts` | Router, calendar layout, Trello JSON/CSV round trip, dedupe, HTML to Markdown, file bundles, snapshot retention |
| `backup.test.ts` | Backup parts, manifests, hashes, restore checks |
| `importTrello.test.ts`, `trelloBackground.test.ts`, `trelloBridge.test.ts`, `trelloExtension.test.ts`, `trelloExport.test.ts` | Trello JSON and ZIP import, backgrounds, the import extension: board export to one ZIP and attachment relay |
| `automation.test.ts`, `reminders.test.ts` | Board rules, reminders |
| `cardFeatures.test.ts`, `calendarDrag.test.ts` | Clone, sub-cards and their trash chains, readable text on colored cards; calendar move and resize |
| `boardDoc.test.ts`, `ai.test.ts` | Board document links and summary; AI requests for Claude, OpenAI and compatible servers (network stubbed), citation checks |
| `mcpTools.test.ts` | MCP tools: building boards, cards, sub-cards, checklists, dependencies, trash and restore, input errors |
| `heavyBoard.test.ts` | Time budgets for import, export, merge, search, filter, edit, trash and dedupe on a 5000-card board; round trip of a real heavy Trello export when `KANBONK_HEAVY_EXPORT` points to one |
| `inbox.test.ts`, `links.test.ts`, `activity.test.ts`, `attachments.test.ts`, `localAuthor.test.ts`, `MarkdownText.test.tsx` | Inbox, card links, activity feed, attachments, comment authorship, Markdown rendering |

`tests/trello-board.json` and `tests/trello-attachments.zip` are synthetic fixtures.

## Browser tests

`pnpm test:e2e` starts the Vite dev server on port 4179 and drives the web app with Playwright, one fresh browser profile per test. Each test fails on an uncaught page error.

| Test file | Covers |
|---|---|
| `board.e2e.ts` | Creating a workspace, board, lists and cards, moving a list, data after reload; opening a card by its `/c/` address, Esc back to the board, a missing card |
| `card.e2e.ts` | Card dialog: label, checklist item, sub-card, comment, description in the visual editor, data after reload |
| `trash.e2e.ts` | Moving a list with its card to the trash and restoring it |
| `tabs.e2e.ts` | A board rename in one tab appears in another tab |

The first run needs a browser: `pnpm exec playwright install chromium`. To use an installed Edge or Chrome instead, set `E2E_CHANNEL=msedge` or `E2E_CHANNEL=chrome`. Failure traces go to `node_modules/.cache/e2e-results/`; open one with `pnpm exec playwright show-trace <path>`.

Test data is synthetic. Never commit real board exports.

## Performance

`scripts/load-test.mjs` generates a board with 5000 cards, imports it through the UI in Chromium and measures how the interface responds, once on a desktop viewport and once on a phone viewport with 4x CPU throttling. It exits with an error when a measurement is over budget.

```sh
pnpm build && pnpm preview --port 4174 --strictPort   # in another terminal
pnpm test:load       # needs playwright-core and Chrome/Edge; set PLAYWRIGHT_CORE and CHROME_PATH if they are not found
```

| Measurement (ms) | Desktop budget | Desktop | Phone (4x CPU) budget | Phone (4x CPU) |
|---|---|---|---|---|
| Import and first render | 8000 | 493 | 20000 | 2955 |
| Keystroke to painted frame in board search | 100 | 23 | 250 | 81 |
| Longest main-thread task while typing | 200 | 0 | 500 | 0 |
| Board search result shown | 500 | 3 | 1500 | 35 |
| Search across all boards | 150 | 30 | 500 | 126 |
| Open a card | 300 | 42 | 800 | 276 |
| Scroll frame | 50 | 34 | 120 | 84 |

Card tiles in the DOM: 197 on desktop and 77 on the phone, out of 5000.

## Testing sync on one computer

Every browser origin and profile is a separate device for Kanbonk, so two devices can run on one machine:

1. `pnpm build` and `node server.mjs 127.0.0.1 4174`.
2. Open `http://127.0.0.1:4174` in two different browser profiles (or one normal and one private window).
3. Connect both through **⋯ → Sync** and try edits, offline edits on both sides (conflicts) and attachments.

The desktop app, the extension and an Android emulator (which reaches the host as `10.0.2.2`) can join the same room.

## Manual device checklist

Run these before a release, and report results in an issue.

1. **Wi-Fi.** On a computer run `node server.mjs 0.0.0.0 4174`; on a phone open `http://<computer-ip>:4174`. On the computer: **⋯ → Sync → Wi-Fi / local network**, **Create code**, **Connect with code**; enter the same address and code on the phone. Expect a trust prompt on both devices. After approving, a card created on one device appears on the other. Edit the same card on both devices while disconnected, reconnect: a version choice must appear, and after choosing, both devices show the same card.
2. **Reconnect.** Turn the phone's Wi-Fi off for a minute, turn it on and connect with the same code: changes catch up without a new trust prompt.
3. **Internet P2P.** Two computers on different networks, transport **Internet: direct P2P connection (WebRTC)**. Exchange the invitation and the reply through a messenger. Expect a connection; with symmetric NAT on both sides it may fail (known limitation).
4. **Bluetooth.** Transport **File: Bluetooth / USB / messenger**, **Send package** on the phone (browser: share sheet → Bluetooth; Android app: save the file, then Files → Share → Bluetooth), receive on the computer and open it with **Open received package**. Expect the data and attachments.
5. **Android app.** Install the APK (`adb install -r app-universal-debug.apk`) and repeat step 1 with the app instead of the phone browser.
6. **Extension in Chrome.** Load `dist/extension/chromium/` unpacked, create a workspace, reload the tab, sync with the web app over Wi-Fi.

## Known limitations

- The visual Markdown editor uses `document.execCommand`, which is deprecated but supported by all current browsers.
- Conflicts are detected per entity, not per field (see [sync.md](sync.md#merge-and-conflicts)).
- Data at rest in IndexedDB is not encrypted.
