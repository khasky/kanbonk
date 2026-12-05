// Exports an open Trello board with its files as one ZIP archive that Kanbonk imports.
// Runs as a content script on trello.com, so requests carry the signed-in Trello session. The build bundles it with
// Kanbonk's own ZIP writer: files are kept as Blobs, which the browser may hold on disk, and the archive refers to
// them instead of copying them, so a board of any size fits.
import { crc32Update, zipBlob } from "../../src/backup/zipStream";

const maxImageBytes = 25 * 1024 * 1024;
const imageExtensions = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};
const encoder = new TextEncoder();

// Localized text from _locales; falls back to the English text where chrome.i18n is unavailable (tests).
function t(key, fallback, ...values) {
  const text = globalThis.chrome?.i18n?.getMessage?.(key, values.map(String));
  return text || fallback.replace(/\$(\d)/g, (_, index) => String(values[index - 1]));
}

/** Reads a response body piece by piece into a Blob, with its CRC-32; `onBytes` hears every piece. */
async function readBody(response, onBytes = () => {}) {
  const chunks = [];
  let crc = 0;
  const reader = response.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    crc = crc32Update(crc, value);
    chunks.push(value);
    onBytes(value.length);
  }
  return { data: new Blob(chunks), crc };
}

const safeName = (value, fallback) =>
  String(value || fallback)
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, "_")
    .trim()
    .slice(0, 120) || fallback;

async function readJson(fetch, url) {
  const response = await fetch(url, { credentials: "include" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function readImage(fetch, value, credentials) {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error(t("errorInvalidUrl", "Invalid URL"));
  const response = await fetch(url, { credentials: credentials(url) });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const extension = imageExtensions[response.headers.get("content-type")?.split(";")[0] ?? ""];
  if (!extension) throw new Error(t("errorUnknownImageType", "Unknown image type"));
  const body = await readBody(response);
  if (!body.data.size || body.data.size > maxImageBytes)
    throw new Error(t("errorInvalidImageSize", "Invalid image size"));
  return { ...body, extension };
}

/** The archive's file name for a board, without the extension. */
export function exportName(boardName) {
  return `${safeName(boardName, "Trello board")} - Kanbonk export`;
}

/**
 * Downloads the board JSON (with the full comment history, workspace name and stickers) and every uploaded file,
 * and hands one ZIP archive to save(blob, name). The archive carries kanbonk-export.json and lists failed files.
 */
export async function exportBoard({ fetch, shortLink, save, progress = () => {}, signal, now = () => new Date() }) {
  const cancelled = () => {
    if (signal?.aborted) throw new Error(t("exportCancelled", "Export cancelled."));
  };
  progress({ step: "board" });
  const board = await readJson(fetch, `/b/${encodeURIComponent(shortLink)}.json`);
  const warnings = [];
  if (board.idOrganization) {
    try {
      const details = await readJson(
        fetch,
        `/1/boards/${encodeURIComponent(board.id)}?fields=idOrganization&organization=true&organization_fields=displayName`,
      );
      if (details.organization?.id === board.idOrganization && details.organization.displayName)
        board.kanbonkOrganizationName = details.organization.displayName;
    } catch (error) {
      warnings.push(t("warningWorkspaceName", "Workspace name: $1", error));
    }
  }
  cancelled();
  progress({ step: "comments", count: 0 });
  try {
    const comments = [];
    let before = "";
    while (true) {
      const page = await readJson(
        fetch,
        `/1/boards/${encodeURIComponent(board.id)}/actions?filter=commentCard&limit=1000${before ? `&before=${encodeURIComponent(before)}` : ""}`,
      );
      if (!Array.isArray(page)) throw new Error(t("errorInvalidTrelloResponse", "Invalid Trello response"));
      comments.push(...page);
      progress({ step: "comments", count: comments.length });
      if (page.length < 1000) break;
      const last = page.at(-1)?.id;
      if (!last || last === before)
        throw new Error(t("errorCommentHistoryStuck", "Could not continue the comment history"));
      before = last;
      cancelled();
    }
    board.kanbonkComments = comments;
    board.kanbonkCommentsComplete = true;
  } catch (error) {
    warnings.push(t("warningCommentHistory", "Comment history is limited to the last 1000 actions: $1", error));
  }
  cancelled();
  progress({ step: "stickers" });
  try {
    const cards = await readJson(
      fetch,
      `/1/boards/${encodeURIComponent(board.id)}/cards?filter=all&fields=id&stickers=true&limit=1000`,
    );
    if (!Array.isArray(cards)) throw new Error(t("errorInvalidTrelloResponse", "Invalid Trello response"));
    const byId = new Map(cards.map((card) => [card.id, card.stickers]));
    for (const card of board.cards || []) {
      if (!byId.has(card.id))
        byId.set(card.id, await readJson(fetch, `/1/cards/${encodeURIComponent(card.id)}/stickers`));
      card.stickers = byId.get(card.id);
    }
  } catch (error) {
    warnings.push(t("warningStickers", "Stickers: $1", error));
  }

  const files = [];
  if (board.prefs?.backgroundImage)
    files.push({
      kind: "background",
      label: t("labelBoardBackground", "Board background"),
      url: board.prefs.backgroundImage,
      bytes: 0,
    });
  for (const sticker of (board.cards || []).flatMap((card) => card.stickers || []))
    if (sticker.id && sticker.imageUrl)
      files.push({
        kind: "sticker",
        label: t("labelSticker", "Sticker $1", sticker.image || sticker.id),
        id: sticker.id,
        url: sticker.imageUrl,
        bytes: 0,
      });
  for (const attachment of (board.cards || []).flatMap((card) => card.attachments || [])) {
    if (attachment.isUpload !== false && attachment.url)
      files.push({
        kind: "attachment",
        label: attachment.name || attachment.id,
        id: attachment.id,
        name: attachment.name,
        url: attachment.url,
        bytes: Number(attachment.bytes) || 0,
      });
  }
  const totalBytes = files.reduce((sum, file) => sum + file.bytes, 0);

  const exportId = `${board.id}-${now().getTime().toString(36)}`;
  const failures = [];
  const entries = [{ name: "board.json", data: new Blob([encoder.encode(JSON.stringify(board))]) }];
  let done = 0;
  let downloadedBytes = 0;
  const report = (current) =>
    progress({ step: "files", done, total: files.length, downloadedBytes, totalBytes, current });

  for (const file of files) {
    cancelled();
    report(file.label);
    try {
      if (file.kind === "attachment") {
        const url = new URL(file.url);
        if (url.protocol !== "https:" || url.hostname !== "trello.com")
          throw new Error(t("errorInvalidUrl", "Invalid URL"));
        const response = await fetch(url, { credentials: "include", signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        if (response.headers?.get("content-type")?.startsWith("text/html"))
          throw new Error(t("errorPageInsteadOfFile", "Trello returned a page instead of the file; sign in again"));
        const start = downloadedBytes;
        try {
          const body = await readBody(response, (bytes) => {
            downloadedBytes += bytes;
            report(file.label);
          });
          entries.push({ name: `attachments/${file.id}/${safeName(file.name, "file")}`, ...body });
        } catch (error) {
          downloadedBytes = start;
          throw error;
        }
      } else if (file.kind === "sticker") {
        const image = await readImage(fetch, file.url, (url) => (url.hostname === "trello.com" ? "include" : "omit"));
        entries.push({ name: `stickers/${file.id}/image.${image.extension}`, data: image.data, crc: image.crc });
        downloadedBytes += image.data.size;
      } else {
        const image = await readImage(fetch, file.url, () => "omit");
        entries.push({
          name: `background/${board.id}/background.${image.extension}`,
          data: image.data,
          crc: image.crc,
        });
        downloadedBytes += image.data.size;
      }
    } catch (error) {
      if (signal?.aborted) throw new Error(t("exportCancelled", "Export cancelled."));
      failures.push(`${file.label}: ${String(error)}`);
    }
    done++;
  }
  report();

  const manifest = {
    format: "kanbonk-trello-export",
    version: 1,
    exportId,
    boardId: board.id,
    boardName: board.name,
    part: 1,
    parts: 1,
    createdAt: now().toISOString(),
  };
  entries.unshift({ name: "kanbonk-export.json", data: new Blob([JSON.stringify(manifest, null, 2)]) });
  if (failures.length) entries.push({ name: "failed-files.txt", data: new Blob([failures.join("\n")]) });
  const name = `${exportName(board.name)}.zip`;
  const archive = await zipBlob(entries);
  cancelled();
  await save(archive, name, (savedBytes) => progress({ step: "saving", savedBytes, totalBytes: archive.size }));
  return {
    name,
    files: files.length - failures.length,
    total: files.length,
    failures,
    warnings,
    boardName: board.name,
  };
}

globalThis.kanbonkExportBoard = exportBoard;
globalThis.kanbonkExportName = exportName;
