import { unzipBlob } from "../../backup/zipStream";
import { t } from "../../i18n";
import { object, string } from "./records";

export function backgroundEntry(files: Record<string, Blob>, trelloId: string): [string, Blob] | undefined {
  const entries = Object.entries(files).filter(
    ([path]) => path.startsWith(`background/${trelloId}/`) && !path.endsWith("/"),
  );
  return entries.length === 1 ? entries[0] : undefined;
}

export function backgroundMimeType(path: string): string {
  const extension = path.split(".").slice(-1)[0]?.toLowerCase();
  return (
    (
      {
        png: "image/png",
        jpg: "image/jpeg",
        jpeg: "image/jpeg",
        webp: "image/webp",
        gif: "image/gif",
        avif: "image/avif",
        svg: "image/svg+xml",
      } as Record<string, string>
    )[extension ?? ""] ?? "image/jpeg"
  );
}

/** Written into every part by the Kanbonk Trello Import extension. */
const exportManifestName = "kanbonk-export.json";

const exportReportNames = new Set([exportManifestName, "failed-files.txt", "failed-attachments.txt"]);

interface ExportManifest {
  exportId: string;
  boardId: string;
  part: number;
  parts?: number;
}

export async function exportManifest(files: Record<string, Blob>): Promise<ExportManifest | undefined> {
  if (!files[exportManifestName]) return undefined;
  const value = object(JSON.parse(await files[exportManifestName].text()));
  if (
    value.format !== "kanbonk-trello-export" ||
    !string(value.exportId) ||
    !string(value.boardId) ||
    !Number.isSafeInteger(value.part) ||
    (value.parts !== undefined && !Number.isSafeInteger(value.parts))
  )
    throw new Error(t("trello.invalidManifest"));
  return {
    exportId: string(value.exportId),
    boardId: string(value.boardId),
    part: value.part as number,
    parts: value.parts as number | undefined,
  };
}

/** Whether a ZIP entry is a Trello board JSON: an object with an id, a name, lists and cards. */
async function isBoardJson(data: Blob): Promise<boolean> {
  try {
    const value = object(JSON.parse(await data.text()));
    return Boolean(string(value.id) && string(value.name) && Array.isArray(value.lists) && Array.isArray(value.cards));
  } catch {
    return false;
  }
}

export async function attachmentEntries(files: Record<string, Blob>): Promise<Array<[string, Blob]>> {
  const entries: Array<[string, Blob]> = [];
  for (const [path, data] of Object.entries(files)) {
    if (
      path.endsWith("/") ||
      path.startsWith("background/") ||
      path.startsWith("stickers/") ||
      exportReportNames.has(path)
    )
      continue;
    if (path.startsWith("attachments/") || !path.toLowerCase().endsWith(".json") || !(await isBoardJson(data)))
      entries.push([path, data]);
  }
  return entries;
}

async function boardJsonEntries(files: Record<string, Blob>): Promise<Array<[string, Blob]>> {
  const entries: Array<[string, Blob]> = [];
  for (const [path, data] of Object.entries(files))
    if (
      path.toLowerCase().endsWith(".json") &&
      !path.startsWith("attachments/") &&
      !path.startsWith("background/") &&
      (await isBoardJson(data))
    )
      entries.push([path, data]);
  return entries;
}

export function matchingZipEntries(
  entries: Array<[string, Blob]>,
  trelloId: string,
  name: string,
  uniqueName: boolean,
  expectedSize: number,
): Array<[string, Blob]> {
  const byId = trelloId ? entries.filter(([path]) => path.split("/").includes(trelloId)) : [];
  const candidates = byId.length
    ? byId
    : uniqueName
      ? entries.filter(([path]) => !/^attachments\/[^/]+\//.test(path) && path.split("/").slice(-1)[0] === name)
      : [];
  return candidates.filter(([, data]) => !expectedSize || data.size === expectedSize);
}

/** Lists the ZIP's files without reading them into memory, so an export of any size can be imported. */
export async function readZip(zipFile: File, filter?: (path: string) => boolean): Promise<Record<string, Blob>> {
  try {
    return Object.fromEntries(await unzipBlob(zipFile, filter));
  } catch {
    throw new Error(t("trello.zipUnreadable", { name: zipFile.name }));
  }
}

export const zipList = (zipFiles?: File | File[]) =>
  zipFiles === undefined ? [] : Array.isArray(zipFiles) ? zipFiles : [zipFiles];

/**
 * Reads the board JSON and the part manifests of the chosen ZIPs without unpacking the files in them.
 * Parts made by the extension must come from one export and all be present; older ZIPs have no manifest.
 */
export async function readTrelloExport(zipFiles: File[]): Promise<{ json?: unknown; boardId: string }> {
  const boards: unknown[] = [];
  const manifests: ExportManifest[] = [];
  for (const zipFile of zipFiles) {
    const files = await readZip(
      zipFile,
      (path) => path.toLowerCase().endsWith(".json") && !/^(attachments|background|stickers)\//.test(path),
    );
    const manifest = await exportManifest(files);
    if (manifest) manifests.push(manifest);
    for (const [, data] of await boardJsonEntries(files)) boards.push(JSON.parse(await data.text()));
  }
  if (boards.length > 1) throw new Error(t("trello.severalBoardsInParts"));
  if (manifests.length) {
    if (manifests.some((item) => item.exportId !== manifests[0].exportId))
      throw new Error(t("trello.differentExports"));
    const parts = manifests.find((item) => item.parts)?.parts;
    const present = new Set(manifests.map((item) => item.part));
    const missing = parts
      ? Array.from({ length: parts }, (_, index) => index + 1).filter((part) => !present.has(part))
      : [];
    if (!parts) throw new Error(t("trello.lastPartMissing"));
    if (missing.length) throw new Error(t("trello.partsMissing", { parts: missing.join(", ") }));
  }
  return { json: boards[0], boardId: string(object(boards[0]).id) || manifests[0]?.boardId || "" };
}

export async function trelloBoardIdInZip(files: Record<string, Blob>): Promise<string> {
  const boardIds: string[] = [];
  for (const [, data] of await boardJsonEntries(files)) boardIds.push(string(object(JSON.parse(await data.text())).id));
  if (boardIds.length > 1) throw new Error(t("trello.severalBoardsInZip"));
  return boardIds[0] ?? "";
}
