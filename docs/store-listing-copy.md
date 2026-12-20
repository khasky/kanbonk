# Store Listing Copy

The text for the store listing forms, in English: Chrome Web Store (CWS), Microsoft Edge Add-ons and Firefox Add-ons (AMO). Each value sits in its own block, ready to paste. [Kanbonk](#kanbonk) and [Kanbonk Trello Import](#kanbonk-trello-import) are two separate listings; what they share is under [Both listings](#both-listings). The other shipped languages are in [store-listing-translations.md](store-listing-translations.md), the images in [`assets/store/`](../assets/store/), and the order of steps in [releasing.md](releasing.md#store-submission).

## Kanbonk

### Name

```text
Kanbonk
```

### Summary

The `appDescription` of the English locale; the stores that read the manifest fill it in on their own. 132 characters at most.

```text
Local Kanban boards in your browser: data stays in the extension and syncs with your computer and phone without a cloud.
```

### Description

```text
Kanbonk is a Kanban board that keeps your data in your browser. No account, no cloud, no server: install it and start adding cards.

BOARDS THAT FIT YOUR WORK
- Drag lists and cards, and group neighbouring lists into zones, such as a sprint.
- Write descriptions and comments in Markdown. Add dates, checklists, labels, members, covers and attachments.
- See the same board as lists, a table, a calendar or a graph of what blocks what.
- Search across all boards with filters such as label:, due:overdue and has:attachments.
- Keep a project document next to every board.

HARD TO LOSE
- A 30-day trash for cards, lists and boards.
- Change history for every card, and a snapshot of all data every 10 minutes while you work.
- Scheduled full backups, with all files, into your downloads folder.

SYNC WITHOUT A CLOUD
- Connect your devices over your own Wi-Fi, directly over the internet, or pass an encrypted file.
- You approve each new device. When two devices change the same card, you choose which version to keep.
- Kanbonk also runs on Windows, macOS, Linux, Android and as a web page you host yourself.

COMING FROM TRELLO
- Import Trello JSON, CSV and ZIP files: lists, cards, labels, dates, checklists, comments and attachments.
- The separate Kanbonk Trello Import extension saves a Trello board with all its files in one click.
- Export any board as JSON, CSV, Excel, Word or a web page.

AI ONLY IF YOU WANT IT
- Connect Claude, ChatGPT, Gemini or your own server with your own key to turn notes into cards and keep the project document current.
- It is off by default, and nothing is sent until you press a button.

PRIVATE BY DESIGN
- No ads, no trackers, no analytics.
- It does not read or change the pages you visit.
- Free and open source under the MIT license.
- 21 interface languages.

Website: https://kanbonk.com
Privacy policy: https://kanbonk.com/privacy
Source code: https://github.com/khasky/kanbonk

Trello is a trademark of Atlassian. Kanbonk is an independent project, not affiliated with Atlassian.
```

### AMO summary (250 characters)

```text
Kanban boards that stay in your browser: lists, cards, calendar, table and graph, with a 30-day trash and automatic backups. Sync your devices directly, without a cloud. Import from Trello. No account, no ads, no trackers. Open source.
```

### Single purpose description

```text
Kanbonk has one purpose: to let the user plan work on Kanban boards that are stored in the extension on the user's own device.
```

### unlimitedStorage justification

```text
Boards and their attachments are stored only in the extension's own storage (IndexedDB); there is no server copy. A board with files can exceed the default quota, and without this permission the browser may evict the data, which would delete the user's boards.
```

### downloads justification

```text
Saves the automatic backups the user schedules to Downloads/kanbonk/backups and removes the oldest ones beyond the number the user chose to keep. The extension only touches downloads it created itself, found by the download IDs it recorded.
```

### Host permission justification

None requested: no host permissions and no content scripts.

### Test instructions (CWS, 500 characters)

```text
No account is needed. Click the toolbar icon: Kanbonk opens in a tab. Create a workspace and a board, add lists and cards, drag them, open a card, and switch between Lists, Calendar, Table and Graph above the board. The AI assistant is optional and needs the tester's own provider key; everything else works without it. Sync needs a second device or browser profile.
```

### Data usage declarations (CWS and Edge)

Tick, because the user can choose to send these off the device:

- **Personally identifiable information**: member names and the device name, sent to the user's own devices during sync.
- **Authentication information**: the user's own AI provider key, sent to that provider.
- **Personal communications**: the text of cards, or text the user pastes, sent to the AI provider on request and to the user's own devices during sync.

Leave unticked: health information, financial and payment information, location, web history, user activity, website content.

Justification, where a field asks for one:

```text
Boards are stored on the user's device. Data leaves it only when the user connects another device of their own (sync) or connects an AI provider with their own key and presses an action. The developer runs no server and receives none of it.
```

### Notes to reviewer (AMO, 3000 characters)

```text
Kanbonk is a Kanban board that runs as an extension page. It has no content scripts and no host permissions. The toolbar button opens index.html in a tab.

SOURCE AND BUILD
The package is bundled and minified with Vite, so the source archive is attached. Build steps are in docs/amo-reviewer-build.md inside it:
  npm install -g pnpm@11
  pnpm install --frozen-lockfile
  pnpm build:extension
Output: dist/extension/firefox. Node 24.

HOW TO TEST
1. Click the toolbar button. No account or sign-in exists.
2. Create a workspace and a board, add lists and cards, open a card.
3. Switch between Lists, Calendar, Table and Graph above the board.

PERMISSIONS
unlimitedStorage: boards and attachments live only in IndexedDB. downloads: the automatic backups the user schedules.

DATA
data_collection_permissions is required: none. Two optional features send data, and the add-on calls permissions.request() for the matching data permission before the first use:
- AI assistant: the user enters their own key for Anthropic, OpenAI, Google or an OpenAI-compatible server. A request goes straight to that provider, only when the user presses an action.
- Sync: boards go to the user's other device, over a relay on the local network (encrypted) or a WebRTC data channel. Public STUN servers (stun.l.google.com, stun.cloudflare.com) are used only for the internet method.
The developer runs no server. There is no analytics and no error reporting.

REMOTE CODE
None. The Anthropic and OpenAI SDKs are bundled; their answers are parsed as JSON and shown as text or Markdown.
```

### Notes for certification (Edge, 2000 characters)

```text
Kanbonk is a Kanban board that runs as an extension page. It has no content scripts and no host permissions, and needs no account.

To test:
1. Click the toolbar icon: Kanbonk opens in a tab.
2. Create a workspace and a board, add lists and cards, drag them, open a card.
3. Switch between Lists, Calendar, Table and Graph above the board.

Optional features: the AI assistant works with the user's own provider key and sends a request only when the user presses an action; sync connects the user's own devices directly. Neither is needed for testing.

All data is stored in the extension. There is no Kanbonk server, no analytics and no remote code.

Source: https://github.com/khasky/kanbonk
```

### Category and search terms

| Store | Category |
| --- | --- |
| CWS | Workflow & Planning |
| Edge | Productivity |
| AMO | Other |

Edge search terms (7 at most, 30 characters each):

```text
kanban
kanban board
task manager
to do list
project management
trello alternative
offline
```

### Privacy policy URL

```text
https://kanbonk.com/privacy
```

## Kanbonk Trello Import

### Name

```text
Kanbonk Trello Import
```

### Summary

```text
Exports a Trello board with all its files for Kanbonk and lets Kanbonk on localhost fetch Trello attachments.
```

### Description

```text
Kanbonk Trello Import saves a Trello board with all its files as one ZIP archive, ready to import into Kanbonk, the free Kanban board that keeps your data on your own devices.

HOW IT WORKS
1. Open a board on trello.com. A small "Kanbonk export" panel appears in the lower right corner.
2. Press Export board. The panel shows the progress and can cancel at any moment.
3. In Kanbonk choose Import from Trello and pick the archive.

WHAT THE ARCHIVE HOLDS
- Lists, cards, descriptions, labels, members, dates and checklists.
- The full comment history. Trello's own JSON export stops at the latest 1000 actions.
- Every uploaded attachment and the board background.
- A list of files that could not be downloaded, if there were any.

IF YOU RUN KANBONK ON YOUR OWN COMPUTER
- Kanbonk opened from localhost can ask the extension for the attachments and comments of a board you are importing from a plain Trello JSON file.

PRIVATE BY DESIGN
- It works only on trello.com, with the account you are already signed in to, and never sees your password.
- The archive goes straight from Trello to your disk. Nothing is sent to the developer or anyone else.
- No ads, no trackers, no analytics. Free and open source under the MIT license.

You need Kanbonk to open the archive: https://kanbonk.com/install

Privacy policy: https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
Source code: https://github.com/khasky/kanbonk

Trello is a trademark of Atlassian. This extension is an independent project, not affiliated with, endorsed by or sponsored by Atlassian.
```

### AMO summary (250 characters)

```text
Saves a Trello board with its full comment history and every attachment as one ZIP archive, ready to import into Kanbonk. Works only on trello.com with your own login. Nothing is sent to the developer. Open source.
```

### Single purpose description

```text
Kanbonk Trello Import has one purpose: to copy the user's own Trello board, with its files, into Kanbonk, either as a ZIP archive or directly to a Kanbonk page on the user's computer.
```

### Host permission justification

For `https://trello.com/*`:

```text
The extension exports the Trello board the user has open. A content script on trello.com shows the export panel and, when the user presses Export board, reads that board's data, comments and attachments from Trello with the user's existing session. Attachments can be downloaded only with that session, so the requests have to come from a trello.com page. No other site is accessed.
```

Where a form asks about `externally_connectable` or the localhost content script of the Firefox package:

```text
Kanbonk can be run by the user as a web page on their own computer. Such a page (localhost or 127.0.0.1, ports 1420 and 4173 only) can ask the extension for the comments and attachments of a Trello board being imported. The extension checks the sender's address and accepts only Trello attachment URLs and Trello board IDs.
```

### Test instructions (CWS, 500 characters)

```text
A free Trello account is needed. Sign in at trello.com and open any board, ideally with an attachment on a card. The "Kanbonk export" panel appears in the lower right corner. Press Export board and choose where to save the ZIP file; the panel shows the progress and the result. To check the archive, install Kanbonk, open its menu, choose Import from Trello and pick the file.
```

### Data usage declarations (CWS and Edge)

Tick:

- **Website content**: the Trello board the user exports, with its comments and files.

Leave everything else unticked.

Justification, where a field asks for one:

```text
The board is read from trello.com only when the user starts an export or an import, and is written to a file on the user's device or passed to a Kanbonk page on the same computer. It is not sent to the developer or to any third party.
```

### Notes to reviewer (AMO, 3000 characters)

```text
Kanbonk Trello Import exports the Trello board that is open in the tab as a ZIP archive for Kanbonk, an open-source Kanban board (https://kanbonk.com).

SOURCE AND BUILD
Nothing is minified. exporter.js is bundled with a ZIP writer shared with Kanbonk, so the source archive is attached. Build steps are in docs/amo-reviewer-build.md inside it:
  npm install -g pnpm@11
  pnpm install --frozen-lockfile
  pnpm build:extension
Output: dist/trello-import/firefox. Node 24.

HOW TO TEST
1. Sign in to trello.com with any free account and open a board with an attachment.
2. Press Export board in the "Kanbonk export" panel in the lower right corner. The ZIP file goes to the downloads folder.

LOCALHOST CONTENT SCRIPT
relay.js runs on http://localhost and http://127.0.0.1 because Firefox has no externally_connectable. It passes requests from a Kanbonk page the user runs on their own computer to the background script, which checks the sender's address and port and accepts only Trello attachment URLs and Trello board IDs.

DATA
data_collection_permissions is none: the board goes from trello.com into a file on the user's disk, or to the Kanbonk page on the same computer. Nothing is sent anywhere else.

innerHTML in panel.js sets the panel's fixed markup; the only inserted values are the add-on's own localized strings, escaped.
```

### Notes for certification (Edge, 2000 characters)

```text
Kanbonk Trello Import exports the Trello board that is open in the tab as a ZIP archive for Kanbonk, an open-source Kanban board.

To test:
1. Sign in to trello.com with any free account and open a board, ideally with an attachment on a card.
2. The "Kanbonk export" panel appears in the lower right corner. Press Export board and choose where to save the file.
3. The panel shows the progress and then the result.

The extension works only on trello.com. Nothing is sent to the developer or to third parties, and no remote code is loaded.

externally_connectable lists localhost and 127.0.0.1 because users can run Kanbonk as a web page on their own computer; the extension checks the sender and accepts only requests about Trello boards and attachments.

Source: https://github.com/khasky/kanbonk
```

### Category and search terms

| Store | Category |
| --- | --- |
| CWS | Workflow & Planning |
| Edge | Productivity |
| AMO | Download Management |

Edge search terms:

```text
trello export
trello backup
trello attachments
export board
kanban
kanbonk
```

### Privacy policy URL

```text
https://github.com/khasky/kanbonk/blob/main/PRIVACY.md
```

## Both listings

### Homepage URL

```text
https://kanbonk.com
```

### Support URL

```text
https://github.com/khasky/kanbonk/issues
```

### License

```text
MIT
```

### Release notes

For the first version in the stores.

```text
First release in the store.
```

### Are you using remote code?

```text
No, I am not using remote code.
```

### Certifications (CWS and Edge)

Certify all three:

- I do not sell or transfer user data to third parties, outside of the approved use cases.
- I do not use or transfer user data for purposes that are unrelated to my item's single purpose.
- I do not use or transfer user data to determine creditworthiness or for lending purposes.
