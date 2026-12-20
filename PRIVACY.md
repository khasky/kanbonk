# Privacy Policy

This policy covers the two Kanbonk browser extensions, **Kanbonk** and **Kanbonk Trello Import**. The web, desktop and mobile versions of Kanbonk run the same code as the Kanbonk extension and treat data the same way.

## The short version

The developer receives no data from either extension: no boards, no files, no names, no keys, no usage statistics, no error reports. There is no Kanbonk account and no Kanbonk server.

## Kanbonk

Workspaces, boards, cards, comments, attachments and settings are stored in the browser's own storage on your device. They are not encrypted there, so anyone who can use your browser profile can read them. Automatic backups, when you turn them on, are saved to your downloads folder or a folder you choose.

Data leaves your device only when you use one of these features:

| Feature | Who receives the data | What they receive |
| --- | --- | --- |
| Sync over Wi-Fi | Your other device, through a relay on your own network | Boards, files and the name of your device, encrypted so that the relay cannot read them |
| Sync over the internet | Your other device, directly | The same, encrypted in transit. Public STUN servers run by Google and Cloudflare see your IP address, which lets the devices find each other |
| Sync by file | Whoever you give the file to | An encrypted file that only your trusted device can open |
| AI assistant | The AI provider you connect: Anthropic, OpenAI, Google or a server you name | Your own API key and the text the action needs: the text you pasted, or the board's document and its cards' titles, lists, dates and descriptions. Attachments and comments are never sent |

The AI assistant is off until you enter a key, and sends something only when you press one of its buttons. The key is stored in the browser's storage on your device and is left out of sync and backups. What the provider does with a request is covered by its own privacy policy.

In Firefox the browser asks for your consent the first time you connect an AI provider or another device.

## Kanbonk Trello Import

The extension runs on `trello.com` with the Trello session you are signed in to. When you press **Export board**, it reads the open board (its cards, comments, members and attachments) from Trello and saves it as a ZIP archive on your device.

It also answers requests from a Kanbonk page that you run on your own computer (`localhost` or `127.0.0.1`), which can ask it for the comments and attachments of a board you are importing. It accepts requests from no other site.

It stores nothing, and sends nothing to the developer or to anyone else. It does not see your Trello password.

## What neither extension does

- It does not sell your data or transfer it to third parties, other than the recipients you choose above.
- It does not use your data for advertising, profiling, or to determine creditworthiness.
- It has no analytics, trackers or ads.
- It loads no code from the internet.

The use of information received through browser permissions complies with the Chrome Web Store User Data Policy, including the Limited Use requirements.

## Deleting your data

Removing the Kanbonk extension deletes its data from the browser. Backups and exported archives are ordinary files that you delete yourself. Data on another synced device stays there until you delete it on that device.

## Changes and contact

A change to this policy is a change to this file, and its history is public in the repository. Questions go to the [issue tracker](https://github.com/khasky/kanbonk/issues).

Kanbonk is an independent project, not affiliated with Atlassian or Trello.
