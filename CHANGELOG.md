# Changelog

All notable changes are documented here. The format follows [Conventional Commits](https://www.conventionalcommits.org/) and the version scheme is [Semantic Versioning](https://semver.org/).

## [0.1.3](https://github.com/khasky/kanbonk/compare/v0.1.2...v0.1.3) (2026-12-24)


### Bug Fixes

* **import:** give the Trello Import extension the same version as Kanbonk ([31f9b57](https://github.com/khasky/kanbonk/commit/31f9b574b19695364355c1ba857605dc64ecc364))

## [0.1.2](https://github.com/khasky/kanbonk/compare/v0.1.1...v0.1.2) (2026-12-22)


### Features

* **card:** sync done state and approvals between mirrors and show mirrors with their boards ([e0b52b8](https://github.com/khasky/kanbonk/commit/e0b52b86203b49900b4f78dcc30d654f90db52cf))
* **export:** export a board as a static HTML site with optional attachments ([50faa3d](https://github.com/khasky/kanbonk/commit/50faa3db44936b14fc16ca384e04f865559aee92))
* **extension:** ask for consent in Firefox before AI and sync send data ([b990107](https://github.com/khasky/kanbonk/commit/b9901077e98cca4d08a16a89cd187f6fa65cb457))
* **i18n:** show recent backup and history times as time ago ([69d020a](https://github.com/khasky/kanbonk/commit/69d020a806e0ce496af5e77f69db8809409d1180))
* **import:** add icons to the Trello Import extension ([0ac2a8b](https://github.com/khasky/kanbonk/commit/0ac2a8baee3829e219c5f1a6784d3f25e8c4e4de))
* **import:** give the Trello Import extension its own icon ([62fd255](https://github.com/khasky/kanbonk/commit/62fd255edadc84437255ea6f77956a4905da0e09))
* **import:** look for the Trello Import extension under several IDs ([6cdc33e](https://github.com/khasky/kanbonk/commit/6cdc33ed2a0c61db2596e798a222122a856e8d32))
* **layout:** move the header actions to the right and the sync badge into the app menu ([a96ce52](https://github.com/khasky/kanbonk/commit/a96ce52f114cf4e9c6c915f49253b81326141bef))
* **layout:** open the app menu from a menu icon so it differs from the board menu ([46d4351](https://github.com/khasky/kanbonk/commit/46d4351456777949705493cd73357273b58ce20b))
* **layout:** remove the Create button from the header ([55a3f1c](https://github.com/khasky/kanbonk/commit/55a3f1c9592cedb0f13b0119891dffb90892437e))
* **mcp:** add tools for labels, board settings, zones, automation, comments, approvals and mirrors ([dd3ef39](https://github.com/khasky/kanbonk/commit/dd3ef390bb058be03454a2c7cf36fa8dd32fa4a6))
* **sync:** resume a file transfer between devices after a dropped connection ([c157cf4](https://github.com/khasky/kanbonk/commit/c157cf437732159c82e7547826142a2aabb56d39))
* **sync:** show the sync state in the device sync dialog instead of the app menu ([9d8a7b4](https://github.com/khasky/kanbonk/commit/9d8a7b4848ae437efb7b0e251a44435e8c97bc5f))
* **trash:** drag boards and workspaces to the trash in the sidebar after a confirmation ([3c92ca5](https://github.com/khasky/kanbonk/commit/3c92ca52db94e2aeddaeca449d966a5edf3ed25e))
* **trello:** export a Trello board as one streamed ZIP and import ZIPs of any size ([d86d67d](https://github.com/khasky/kanbonk/commit/d86d67dcf2685e9b4d9dffc6335693a1fd97833d))
* **ui:** give lists and zones the full color picker and drop two bright gradients ([816af6f](https://github.com/khasky/kanbonk/commit/816af6fb9dd3f37f5d3fb4f9bb6c8e916aebb697))
* **ui:** open attachments in a new tab, use the card dates popover in the table, wrap card titles ([6c5257b](https://github.com/khasky/kanbonk/commit/6c5257b3898580128ebca94572b238eab4a5b8a9))
* **ui:** use one color picker with a hex field for boards, cards, lists and zones ([ac589ae](https://github.com/khasky/kanbonk/commit/ac589aeda02d9629a04d3105d504aec0bca0f0d2))


### Bug Fixes

* **board:** keep card shadows inside the list's scroll area ([6266baa](https://github.com/khasky/kanbonk/commit/6266baa126ddbc7684e65e361cc2e4573342adf2))
* **card:** treat images imported without a type as images for previews, covers and new tabs ([e81fa86](https://github.com/khasky/kanbonk/commit/e81fa86718005b2d7d5693fbf668f17c8b7350a9))
* **ui:** ring focused fields inside their border so no edge clips it ([1a6aff5](https://github.com/khasky/kanbonk/commit/1a6aff596e9aff35d0e37afe72aef886b0d32257))


### Refactoring

* **links:** remove epics and keep card links and the graph ([e1bcfc8](https://github.com/khasky/kanbonk/commit/e1bcfc87555e6818e5964b09ba6db1b88a2dc5c1))

## [0.1.1](https://github.com/khasky/kanbonk/compare/v0.1.0...v0.1.1) (2026-12-05)


### Refactoring

* move the browser extensions into extensions/ ([d2e269f](https://github.com/khasky/kanbonk/commit/d2e269f8f6f7fe1f850a4f866353902da6b0ba2b))

## 0.1.0 (2026-12-04)


### Features

* **ai:** triage incoming work and draft the board doc with citations ([e05b3eb](https://github.com/khasky/kanbonk/commit/e05b3ebdfb04a3e0f6828d147ede02438d765e94))
* **automation:** add reminders, repeating due dates and board rules ([c9eb241](https://github.com/khasky/kanbonk/commit/c9eb24199c7d2ff446b6a9a13f497063a453ba1b))
* **backup:** add backup schedule settings and pin the extension ID ([769a82e](https://github.com/khasky/kanbonk/commit/769a82e1d0f3abd17476a6c49e7558b1db8a0e3f))
* **backup:** ask before saving an automatic backup that may open the browser's save dialog ([#5](https://github.com/khasky/kanbonk/issues/5)) ([9250339](https://github.com/khasky/kanbonk/commit/9250339b043b70a2670aa5bfc707925366d381d4))
* **backup:** name the device in automatic backups and save them to kanbonk/backups ([#4](https://github.com/khasky/kanbonk/issues/4)) ([2a251c5](https://github.com/khasky/kanbonk/commit/2a251c5dade218be07237a19197c2820e4bc85be))
* **backup:** save each backup as one streamed ZIP of any size ([4114159](https://github.com/khasky/kanbonk/commit/4114159ce7aa9450da56e42f1578e6f927aabaa0))
* **backup:** write zip backups, snapshots and folder backups ([33f16d5](https://github.com/khasky/kanbonk/commit/33f16d5d02b3338957e51b4921799de282fffb26))
* **board:** add a graph view to see and edit card dependencies and sub-cards ([053bb63](https://github.com/khasky/kanbonk/commit/053bb636b77f007ee90b2bc7d5fca6c620f9de9c))
* **board:** add a table view with inline edits, bulk changes, other boards and csv export ([e2cb58b](https://github.com/khasky/kanbonk/commit/e2cb58b276bdd079f7afa5f5615f3d7a6283b76f))
* **board:** add an attachments view with search, type and list filters and sorting ([6948631](https://github.com/khasky/kanbonk/commit/6948631a80ad859eea4ec38475a20d9241e5e0f9))
* **board:** add calendar week start, day panel, due summary, printing and ics/csv export ([0fd75db](https://github.com/khasky/kanbonk/commit/0fd75db0fa917ceae5b0bfc3b34822ddc61070c9))
* **board:** add workspaces, boards, lists and cards with revisions ([f93828e](https://github.com/khasky/kanbonk/commit/f93828ea2ead2c620b57fa1e2c958238c2f5eda5))
* **board:** age cards that have not changed, with an on/off switch in board settings ([1919475](https://github.com/khasky/kanbonk/commit/1919475e1cec77da799545758515e67781fc3bba))
* **board:** ask for confirmation before copying a list ([4c6f0e5](https://github.com/khasky/kanbonk/commit/4c6f0e5bfeae4c8b4ca6e3c94de22ea51253966a))
* **board:** clean up labels with unused removal, duplicate merging and usage counts ([daef25a](https://github.com/khasky/kanbonk/commit/daef25a0f63489846f5b8f9b3733a33e595a92de))
* **board:** count card views and board visits with analytics, sorting and presence ([49d3938](https://github.com/khasky/kanbonk/commit/49d3938b1baa303be53c3b088b1700c7b341dcf5))
* **board:** describe revisions as an activity feed ([5a0fbed](https://github.com/khasky/kanbonk/commit/5a0fbed48c92a23b006db2d4fe24011b1dcfbc8e))
* **board:** export boards to Excel, Word and PDF with a picker, filters and preview ([aeb66b7](https://github.com/khasky/kanbonk/commit/aeb66b78a9681ebc1a658abb92cddf35db3c327a))
* **board:** find duplicate cards on a board by typos, word order and extra words, and merge them ([c3a244c](https://github.com/khasky/kanbonk/commit/c3a244ca0a442546582eba8f42dcd4e338251f10))
* **board:** let mcp agents set list limits, priority, done, labels, links and mirrors ([793c906](https://github.com/khasky/kanbonk/commit/793c906c40b9f98f7e026fa6f2384a9dea064df4))
* **board:** list card count, collapse, colors, sorting, bulk actions, templates, sub-card counts ([389d062](https://github.com/khasky/kanbonk/commit/389d06213cc717da7d2329462094345d954d4725))
* **board:** make a board temporary and extend it from the notice once it expires ([e0a2227](https://github.com/khasky/kanbonk/commit/e0a222758e95b50240c21f5eb1bd332cc90632da))
* **board:** move a list with its cards to the very start or end of any board ([53eeaa6](https://github.com/khasky/kanbonk/commit/53eeaa6559ab507e0a5f2d4336128e661c560d1d))
* **board:** open the imported board and report the import in a notice ([58b2299](https://github.com/khasky/kanbonk/commit/58b22993aa68a26dc6771c2fa9c0bc2539356ee6))
* **board:** preview drops of cards, lists and zones, and drag Inbox cards onto the board ([9816ec4](https://github.com/khasky/kanbonk/commit/9816ec4e670afc718d546c011cf0c42cb67fdbac))
* **board:** require card fields per board with badges and optional move blocking ([0d4e370](https://github.com/khasky/kanbonk/commit/0d4e37004f38f80db310e63c25a7bd2d14dd2987))
* **board:** set a card limit on a list and turn the list red above it ([fb1224d](https://github.com/khasky/kanbonk/commit/fb1224dbf75b803fa87e80c0d392629ffa4562bf))
* **board:** share labels between boards and keep them in sync ([4f93411](https://github.com/khasky/kanbonk/commit/4f93411a7635de2361cb9e278c53542ab7f8a31b))
* **board:** show a temporary board's time left on its toolbar, workspace tile and sidebar ([01c328f](https://github.com/khasky/kanbonk/commit/01c328f9604cb9322237e29f2769d6182b1bfeb5))
* **board:** show calendar cards as compact board tiles ([d82b250](https://github.com/khasky/kanbonk/commit/d82b250cd4dce7e7899eb823304b338f32a19eff))
* **board:** show inbox cards as board tiles and drop board cards into the inbox ([77027ea](https://github.com/khasky/kanbonk/commit/77027eac54d9f983297e6eb215852779c3760c5b))
* **calendar:** place cards on a calendar by start and due date ([d8b6402](https://github.com/khasky/kanbonk/commit/d8b6402071cba20552411e4366aaf9d63073bbbe))
* **card:** add card approvals with decisions, tile badges, a panel, a filter and rules ([7de6802](https://github.com/khasky/kanbonk/commit/7de680261924ff1818e26fb851408959a7460069))
* **card:** add card priorities and a done button with per-board actions ([aecaa7e](https://github.com/khasky/kanbonk/commit/aecaa7ecd68ce19025d08757f100d8ed51ebf22b))
* **card:** ask before deleting a checklist ([aaef404](https://github.com/khasky/kanbonk/commit/aaef40482ca54276291ec647e51fb1721eb1d659))
* **card:** ask for confirmation before converting a checklist item to a card ([896384d](https://github.com/khasky/kanbonk/commit/896384df7afc37e2ec8da116d4a2f585d5abd798))
* **card:** choose the top or bottom of the target list when moving or copying a card ([1508e44](https://github.com/khasky/kanbonk/commit/1508e445107afe5b21a75cf6e9be107aa2ad8384))
* **card:** confirm cloning, link to the clone and keep clone names unique ([c71b854](https://github.com/khasky/kanbonk/commit/c71b854ad34cffa379766eccb1ba53e5f3b2c432))
* **card:** convert pasted html to markdown ([7a86dfb](https://github.com/khasky/kanbonk/commit/7a86dfb8b49542f4eda5073747a6f209f9a855e4))
* **card:** link cards as epics, related and duplicates with progress, badges and graph filter ([0b256cd](https://github.com/khasky/kanbonk/commit/0b256cd7a04f72ecfa7b265c3e993a863f387303))
* **card:** mirror cards across boards and keep them in sync ([fae5589](https://github.com/khasky/kanbonk/commit/fae55891f049d7f1fa917b784c8c39846fb0261b))
* **card:** move card popover, show more for long descriptions and a new attachments block ([ec5eab5](https://github.com/khasky/kanbonk/commit/ec5eab5f9028a0a947477bd91a633558a3c27d57))
* **card:** preview word, excel, powerpoint, opendocument and csv attachments ([7fcac48](https://github.com/khasky/kanbonk/commit/7fcac48c12009b4b20012cc3fd45f0281c434329))
* **card:** remove card completion, its automation action, filters and repeating due dates ([071e9a6](https://github.com/khasky/kanbonk/commit/071e9a6a2d7a08cd10035c7d057173414cdc5987))
* **card:** reply to comments in threads and carry the threads through exports and imports ([9642248](https://github.com/khasky/kanbonk/commit/96422487f66d32677da1c04be80c9c5e7b1741af))
* **card:** resolve links between cards ([b592d90](https://github.com/khasky/kanbonk/commit/b592d90326b2c541bfd9ef7e784407ecda20beb3))
* **card:** rework the card dialog with quick actions, popovers and a calendar for dates ([a466116](https://github.com/khasky/kanbonk/commit/a4661167cb65e55d1d027b30445d63f708fd57e0))
* **card:** share a card as print, png, json, link or qr code ([59213a1](https://github.com/khasky/kanbonk/commit/59213a10ecd048986c401091758f281cedb5672e))
* **card:** show a trashed card in the card dialog, read-only ([19f4e45](https://github.com/khasky/kanbonk/commit/19f4e459bf6b75466f3d888e10abfa4d82e885cd))
* **card:** view 3d attachments with light and background settings ([881a319](https://github.com/khasky/kanbonk/commit/881a3192b142b5ace51664c2bd52a16b22f07516))
* **dedupe:** find similar cards across boards and merge them ([c3a317f](https://github.com/khasky/kanbonk/commit/c3a317f96b6dcb6e1d4f17a8758a5db8c2dc0c36))
* **doc-view:** add a project document with card links to every board ([9a93803](https://github.com/khasky/kanbonk/commit/9a938039074c1973b15074b4c4b20139fc574263))
* **doc-view:** show the board document next to the ai assistant ([066fd16](https://github.com/khasky/kanbonk/commit/066fd1670226bfa19de951d873372fee55f8873c))
* **extension:** download trello attachments via a bridge extension ([743c791](https://github.com/khasky/kanbonk/commit/743c791d29cd25595b69b47e305883641cfe9ac0))
* **extension:** package the app as a chrome and edge extension ([62dfe3a](https://github.com/khasky/kanbonk/commit/62dfe3a6f1fa02277e0dc892a5951971bd0f3620))
* **i18n:** support Trello's 21 interface languages in the app and browser extensions ([d539873](https://github.com/khasky/kanbonk/commit/d539873d6cb4534f501d4e56e56f124dcf346dcb))
* **import:** add a console helper that exports a full trello board ([3a29111](https://github.com/khasky/kanbonk/commit/3a291111d00869359c673d830b3f6f58cb358a8c))
* **import:** import trello json exports and zip archives with files ([228b5aa](https://github.com/khasky/kanbonk/commit/228b5aa8dffc3775bbc64cf6faa0664d5b0adada))
* **inbox:** add a personal inbox board ([20eb623](https://github.com/khasky/kanbonk/commit/20eb62371d23c76df1fa035fc4b0ced24bb81721))
* **mcp:** expose boards to ai agents as a headless trusted device ([22cbed2](https://github.com/khasky/kanbonk/commit/22cbed2bc7efc0ec79038425dd34cfabafcb1024))
* move styles to Tailwind, unify buttons and fields, fix latent style bugs ([cb22055](https://github.com/khasky/kanbonk/commit/cb220550f37fd57740ff877e7a569d38c0bfec65))
* **platform:** add routing and file saving for every platform ([ba3f95c](https://github.com/khasky/kanbonk/commit/ba3f95c49b394a555de708a95d7f384484b2d413))
* polish cards, board views, graph canvas and backups ([5734f68](https://github.com/khasky/kanbonk/commit/5734f681ee02dfa2c979ff403998c193010a6b30))
* replace archive with trash, add previews, sidebar toggle, zone button; split App and src ([5dca596](https://github.com/khasky/kanbonk/commit/5dca596cdf554e46722ac280bb63b41f2aa5a006))
* **storage:** keep state and files in indexeddb ([d6761d1](https://github.com/khasky/kanbonk/commit/d6761d14d25b4b9e3f2de9cfb108cf578ba078f2))
* **sync:** merge device states by revision ancestry ([c17d7d3](https://github.com/khasky/kanbonk/commit/c17d7d31bb4e408bdfd41f275164aeecaa96ac67))
* **sync:** sync devices over an encrypted lan relay and webrtc ([629c182](https://github.com/khasky/kanbonk/commit/629c182683b02e9ae8a08e2a552cb77c10e1bd6b))
* **tauri:** build desktop and mobile apps with tauri ([c40fbb3](https://github.com/khasky/kanbonk/commit/c40fbb33c88a2e4c664b1625c14bcffc4b8b4830))
* **trash:** keep deleted items for 30 days and restore their parents ([7f765a8](https://github.com/khasky/kanbonk/commit/7f765a8fec27668245f31d936ae71797a98ea748))
* **trash:** view trashed cards and set the trash period in Settings ([8ad532b](https://github.com/khasky/kanbonk/commit/8ad532ba329d1f18072e65093c2c4e35c37773f2))
* **trello:** export boards as trello json and csv ([583e085](https://github.com/khasky/kanbonk/commit/583e0850085dc0eacbf3ad500d34e34f21a7ec43))
* **trello:** export boards from a panel on the Trello page ([ca2b8f9](https://github.com/khasky/kanbonk/commit/ca2b8f96e218f28786a63bf465df1ad48f1d5b10))
* **ui:** add a color input and a card picker ([3a00577](https://github.com/khasky/kanbonk/commit/3a0057738f9ded52c5f35ebf4aa23c7efdfb4ca5))
* **ui:** add the home, workspace, trash and calendar pages ([613febc](https://github.com/khasky/kanbonk/commit/613febc8e25ba1ccedfc6f3352ce4e50b1d9d2d4))
* **ui:** format comments and descriptions with Trello's editor toolbar ([cd1681d](https://github.com/khasky/kanbonk/commit/cd1681d76382fbc3a06e8417bce3bbf2b09b30f7))
* **ui:** open boards, workspaces and cards as links ([614e0cb](https://github.com/khasky/kanbonk/commit/614e0cb8f7b4e0d882b2f356dc49fbec012bc165))
* **ui:** pick colors, gradients and images for boards, workspaces and cards from one shared picker ([257d202](https://github.com/khasky/kanbonk/commit/257d202c4cfca123661151e4c190d0ed6796ec7c))
* **ui:** render markdown and edit it visually ([651bae4](https://github.com/khasky/kanbonk/commit/651bae4a2da7f5fea0e3048d3d4cc15d9bc5bc94))
* **ui:** replace browser confirm and prompt dialogs with app dialogs ([5e5f409](https://github.com/khasky/kanbonk/commit/5e5f409e85348e1810696b331f9e074927851fbf))
* **ui:** show what changed and the size of each version in History ([4b82f16](https://github.com/khasky/kanbonk/commit/4b82f16500a9cb3ce19aa7ccf794522dfc5bf3c2))
* **ui:** wire the board, card and sync screens into the app ([e24efa7](https://github.com/khasky/kanbonk/commit/e24efa7c69951e8fca5168bbc224b2b87a6ce798))
* **zones:** group adjacent lists of a board into zones ([ade248e](https://github.com/khasky/kanbonk/commit/ade248e80492f2ee03cf651b9eba1dcd39dc6ca9))


### Bug Fixes

* **backup:** ask before writing a backup to a newly chosen folder ([9fc1040](https://github.com/khasky/kanbonk/commit/9fc1040d3a1c3f0860858827f7bb5ab497122eaa))
* **board:** keep a long list in a zone within the board's height ([491e4ce](https://github.com/khasky/kanbonk/commit/491e4ce2b5a4fa073d6c52dce18e87c07a2517bc))
* **board:** keep the board menu open while picking a background color ([4978d68](https://github.com/khasky/kanbonk/commit/4978d68197867344bf9094f61994ae4cc66d1527))
* **board:** lay out the temporary board fields evenly in the create and extend dialogs ([6bc35ae](https://github.com/khasky/kanbonk/commit/6bc35ae01cb6cd6a22b3c1e72626f3e3ef88e035))
* **board:** match Trello's font sizes and badge icons on card tiles and lists ([c42b1ef](https://github.com/khasky/kanbonk/commit/c42b1ef6d281cff3c332c9d0f33158abb39eebf9))
* **board:** render comment Markdown in board Activity ([5f1ebea](https://github.com/khasky/kanbonk/commit/5f1ebeadc56c7dfd74b3225b8240e53e161ccaea))
* **card:** match Trello's section titles, padding and chip borders ([b20514c](https://github.com/khasky/kanbonk/commit/b20514c8eea79288918836aea7de1a49de1c0171))
* **card:** match Trello's spacing and weights in the open card ([57d5214](https://github.com/khasky/kanbonk/commit/57d5214ad072e0afb4decf36316e3df140a54401))
* **card:** match Trello's text and button sizes in the open card ([97c5851](https://github.com/khasky/kanbonk/commit/97c58517fc6671d3d926269a5ca9f98792a2f381))
* **extension:** describe the boards as Kanban boards ([#6](https://github.com/khasky/kanbonk/issues/6)) ([fffbccc](https://github.com/khasky/kanbonk/commit/fffbcccfa6ff863157cbdafebb0fd392a9119bc2))
* **import:** keep the Trello import dialog open while it runs and show its duration ([a3bf01c](https://github.com/khasky/kanbonk/commit/a3bf01c82b60c0eb4a53a4d5060d40747fe652f2))
* **sidebar:** replace glyph icons with SVG icons and align them with workspace avatars ([8e876e1](https://github.com/khasky/kanbonk/commit/8e876e19ce062c2b2f9f899a325612064e83e631))
* **ui:** close the top dialog or panel with Escape ([96fe0b4](https://github.com/khasky/kanbonk/commit/96fe0b42dcefa9b5ef2ae2f558b41c404d7ceb58))
* **ui:** keep changes made right after the data loads ([5f27299](https://github.com/khasky/kanbonk/commit/5f27299259c42d97b3f7dd1c14ba0cbb40dbad7d))
* **ui:** list each change of a version on its own line with details ([b712728](https://github.com/khasky/kanbonk/commit/b7127282b1fdd0fc0b3248b777643dbb32ad7dd1))
* **ui:** open a workspace from its icon in the sidebar, also when collapsed ([a86518b](https://github.com/khasky/kanbonk/commit/a86518b15128724435b18880aa30dfa28a155d91))


### Performance

* **board:** show covers as small copies made in a worker and keep list cards mounted on scroll ([5e0a51b](https://github.com/khasky/kanbonk/commit/5e0a51bae185c9df5cc4d18c6478aa8689f76b8c))


### Refactoring

* build every dialog on shared Modal and SidePanel components ([42dec03](https://github.com/khasky/kanbonk/commit/42dec03c2cfeb0d75a9e6556f567fd450602c61d))
* **card:** always show covers at the normal size ([79fb2ec](https://github.com/khasky/kanbonk/commit/79fb2ec4bb66212d8d88624432ff4979b0b44e3e))
* **card:** remove card stickers ([b9e6bd8](https://github.com/khasky/kanbonk/commit/b9e6bd82994cd218fbb19961af341aba9f517ef6))
* move automatic backups into a hook ([bc78534](https://github.com/khasky/kanbonk/commit/bc78534e2b8355a7b90ad4ae254d73ac2110d141))
* move card, board and panel components out of App ([0e763c9](https://github.com/khasky/kanbonk/commit/0e763c92e2d6122a21ddaf66682ffed1bc42630b))
* move device sync into a hook and a dialog ([3cee30f](https://github.com/khasky/kanbonk/commit/3cee30f15c5cece36294f05a57674763198b7821))
* move Inbox and Planner panel layout into a hook ([f5be425](https://github.com/khasky/kanbonk/commit/f5be425268844757f684ce07fcffdf6605d38ab5))
* move the backup dialog out of App ([36230df](https://github.com/khasky/kanbonk/commit/36230df7bfdd487db1a30c077ffbcd0551dc2877))
* move the board toolbar, menu and filter out of App ([4e4de5a](https://github.com/khasky/kanbonk/commit/4e4de5a082ecadba9de5cf94db5b2a7143baeffc))
* move the list column out of App ([23c41d0](https://github.com/khasky/kanbonk/commit/23c41d054146c067cfd76b9973d4ce665b080341))
* move the remaining dialogs and side panels out of App ([553d2f9](https://github.com/khasky/kanbonk/commit/553d2f9df4bdd674600addd0ce942c3b6708aabd))
* move the top bar, search results and sidebar out of App ([2f59995](https://github.com/khasky/kanbonk/commit/2f5999500e5ab048a78b05de22fcc78e3cd40354))
* move the Trello import dialog out of App ([b56772f](https://github.com/khasky/kanbonk/commit/b56772f739bbb554f8ffdf58be940b522f5d1372))
* resolve Biome lint findings ([fa65483](https://github.com/khasky/kanbonk/commit/fa65483587d31ceb0a94052c57016c7c22ed832e))
* split large modules, move data changes into hooks, add browser tests and CI ([#2](https://github.com/khasky/kanbonk/issues/2)) ([1778b4b](https://github.com/khasky/kanbonk/commit/1778b4b76887c37e43a8890ff6bf9f00703e78a9))
* split pages.tsx into one file per page and dialog ([1ab8802](https://github.com/khasky/kanbonk/commit/1ab8802da9032a4412f08fb3bfcfcb5bcbaeb70c))
* split the card dialog into section components ([e8c7859](https://github.com/khasky/kanbonk/commit/e8c78596d3d9ffd3d0a4babc7d59b3c38dbc4347))
* **ui:** add a shared range slider ([1bb0858](https://github.com/khasky/kanbonk/commit/1bb08589791fef52b5abd5934c68bebd6e9174bd))
* **ui:** move controls onto shared table, label chip, card group, swatch and button variants ([4172854](https://github.com/khasky/kanbonk/commit/4172854a680f68799992417a6c3a63dbcf24476b))
* **ui:** move every hand-styled button, field and tab onto shared ui components ([0fff89c](https://github.com/khasky/kanbonk/commit/0fff89c8846415c0ab051372045157c8162f50e7))
* **ui:** share the card section menu button and allow an optional text answer ([81c5f6a](https://github.com/khasky/kanbonk/commit/81c5f6aad0cb29d2dc81763ecdc32e6c56fcd109))
* **ui:** share the spreadsheet preview table ([d7a457e](https://github.com/khasky/kanbonk/commit/d7a457ed156fe7cbdbac55595f3c27256bc7cd79))
