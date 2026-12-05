import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { strFromU8, unzipSync } from "fflate";
import { parseTrelloBoard, readTrelloExport, restoreTrelloAttachments } from "../src/trello/import";
import { zipBlob } from "../src/backup/zipStream";
import { saveAttachment } from "../src/lib/storage";
import { exportBoard } from "../extensions/trello-import/exporter.js";

vi.mock("../src/lib/storage", () => ({
  saveAttachment: vi.fn(async () => {}),
  loadAttachment: vi.fn(async () => undefined),
}));

type Reply = { status?: number; body?: unknown; bytes?: string; type?: string };
type ExportResult = { name: string; files: number; total: number; failures: string[]; warnings: string[] };

/** Runs the extension exporter against a fake Trello that answers by URL, collecting the saved archive. */
async function runExport(routes: (url: string) => Reply) {
  const saved: Array<{ name: string; blob: Blob; files: Record<string, Uint8Array> }> = [];
  const savedBytes: number[] = [];
  const fetch = async (url: string | URL) => {
    const reply = routes(String(url));
    const body = reply.body === undefined ? (reply.bytes ?? "") : JSON.stringify(reply.body);
    return new Response(body, { status: reply.status ?? 200, headers: { "content-type": reply.type ?? "" } });
  };
  const result: ExportResult = await exportBoard({
    fetch,
    shortLink: "abc123",
    now: () => new Date("2026-11-20T10:00:00Z"),
    progress: (state: { step: string; savedBytes?: number }) => {
      if (state.step === "saving") savedBytes.push(state.savedBytes ?? -1);
    },
    save: async (blob: Blob, name: string, onProgress: (bytes: number) => void) => {
      saved.push({ name, blob, files: unzipSync(new Uint8Array(await blob.arrayBuffer())) });
      onProgress(blob.size);
    },
  });
  return { result, saved, savedBytes };
}

const attachment = (id: string, name: string, size: number) => ({
  id,
  name,
  bytes: size,
  isUpload: true,
  url: `https://trello.com/1/cards/card-1/attachments/${id}/download/${encodeURIComponent(name)}`,
});

function trello(
  board: Record<string, unknown>,
  files: Record<string, Reply> = {},
  extra: (url: string) => Reply | undefined = () => undefined,
) {
  return (url: string): Reply => {
    const handled = extra(url);
    if (handled) return handled;
    if (url === "/b/abc123.json") return { body: board };
    if (url.includes("/actions?")) return { body: [] };
    if (url.includes("/cards?"))
      return { body: (board.cards as Array<{ id: string }>).map((card) => ({ id: card.id, stickers: [] })) };
    const file = Object.entries(files).find(([key]) => url.includes(key));
    return file ? file[1] : { status: 404 };
  };
}

describe("Trello export extension", () => {
  beforeEach(() => {
    vi.mocked(saveAttachment)
      .mockReset()
      .mockImplementation(async () => {});
  });

  it("saves the board and every file in one archive and reports the saving", async () => {
    const files = [attachment("a1", "a.bin", 600), attachment("a2", "big.bin", 1500)];
    const board = {
      id: "board-1",
      name: "Servers: Killing Floor",
      lists: [],
      cards: [{ id: "card-1", attachments: files }],
    };
    const { result, saved, savedBytes } = await runExport(
      trello(board, Object.fromEntries(files.map((file) => [file.id, { bytes: "x".repeat(file.bytes) }]))),
    );
    expect(result).toMatchObject({
      name: "Servers_ Killing Floor - Kanbonk export.zip",
      files: 2,
      total: 2,
      failures: [],
    });
    expect(saved.map((item) => item.name)).toEqual(["Servers_ Killing Floor - Kanbonk export.zip"]);
    expect(JSON.parse(strFromU8(saved[0].files["kanbonk-export.json"]))).toMatchObject({ part: 1, parts: 1 });
    expect(files.map((file) => saved[0].files[`attachments/${file.id}/${file.name}`]?.length)).toEqual([600, 1500]);
    expect(savedBytes).toEqual([saved[0].blob.size]);
  });

  it("keeps the full comment history, the workspace name, stickers and the background in the board", async () => {
    const sticker = {
      id: "sticker-1",
      image: "check",
      imageUrl: "https://d2k1ftgv7pobq7.cloudfront.net/images/stickers/check.png",
    };
    const board = {
      id: "board-1",
      name: "Board",
      idOrganization: "org-1",
      prefs: { backgroundImage: "https://images.example.com/background.png" },
      lists: [],
      cards: [{ id: "card-1", attachments: [] }],
    };
    const { saved } = await runExport(
      trello(board, {}, (url) => {
        if (url.includes("/1/boards/board-1?"))
          return { body: { organization: { id: "org-1", displayName: "Workspace" } } };
        if (url.includes("/actions?"))
          return {
            body: url.includes("before=")
              ? [{ id: "older", type: "commentCard" }]
              : Array.from({ length: 1000 }, (_, index) => ({ id: `action-${index}`, type: "commentCard" })),
          };
        if (url.includes("/cards?")) return { body: [{ id: "card-1", stickers: [sticker] }] };
        if (url.endsWith("check.png")) return { bytes: "sticker bytes", type: "image/png" };
        if (url.endsWith("background.png")) return { bytes: "background bytes", type: "image/png" };
      }),
    );
    expect(saved).toHaveLength(1);
    const exported = JSON.parse(strFromU8(saved[0].files["board.json"]));
    expect(exported).toMatchObject({ kanbonkOrganizationName: "Workspace", kanbonkCommentsComplete: true });
    expect(exported.kanbonkComments).toHaveLength(1001);
    expect(exported.cards[0].stickers[0]).toMatchObject(sticker);
    expect(strFromU8(saved[0].files["stickers/sticker-1/image.png"])).toBe("sticker bytes");
    expect(strFromU8(saved[0].files["background/board-1/background.png"])).toBe("background bytes");
  });

  it("lists files that could not be downloaded in the archive", async () => {
    const board = {
      id: "board-1",
      name: "Board",
      lists: [],
      cards: [{ id: "card-1", attachments: [attachment("ok", "ok.txt", 2), attachment("gone", "gone.txt", 4)] }],
    };
    const { result, saved } = await runExport(trello(board, { "/attachments/ok/": { bytes: "ok" } }));
    expect(result.failures).toEqual(["gone.txt: Error: HTTP 404"]);
    expect(strFromU8(saved.at(-1)!.files["failed-files.txt"])).toBe("gone.txt: Error: HTTP 404");
  });

  it("produces an archive that Kanbonk imports, with non-Latin file names", async () => {
    const fixture = JSON.parse(readFileSync(fileURLToPath(new URL("./trello-board.json", import.meta.url)), "utf8"));
    fixture.cards[0].attachments = [
      { ...fixture.cards[0].attachments[0], name: "Отчёт.txt", bytes: 600 },
      { ...attachment("trello-attachment-2", "второй.txt", 700), isUpload: undefined },
    ];
    const { saved } = await runExport(
      trello(fixture, {
        "trello-attachment-1": { bytes: "1".repeat(600) },
        "trello-attachment-2": { bytes: "2".repeat(700) },
      }),
    );
    expect(Object.keys(saved[0].files)).toContain("attachments/trello-attachment-1/Отчёт.txt");
    const archive = [new File([saved[0].blob], saved[0].name)];
    const exported = await readTrelloExport(archive);
    const imported = parseTrelloBoard(exported.json, "workspace-1");
    expect(await restoreTrelloAttachments(imported, archive)).toEqual([]);
    expect(imported.cards[0].attachments.map((item) => [item.name, item.status])).toEqual([
      ["Отчёт.txt", "local"],
      ["второй.txt", "local"],
    ]);
  });

  it("still imports an older export in parts and names the parts that are missing", async () => {
    const manifest = (part: number, parts?: number) =>
      new Blob([JSON.stringify({ format: "kanbonk-trello-export", exportId: "e1", boardId: "b1", part, parts })]);
    const board = new Blob([JSON.stringify({ id: "b1", name: "Board", lists: [], cards: [] })]);
    const parts = [
      new File(
        [
          await zipBlob([
            { name: "kanbonk-export.json", data: manifest(1) },
            { name: "board.json", data: board },
          ]),
        ],
        "part 1.zip",
      ),
      new File([await zipBlob([{ name: "kanbonk-export.json", data: manifest(2, 2) }])], "part 2 (last).zip"),
    ];
    expect((await readTrelloExport(parts)).boardId).toBe("b1");
    await expect(readTrelloExport(parts.slice(0, -1))).rejects.toThrow("last part");
    await expect(readTrelloExport(parts.slice(1))).rejects.toThrow("missing: 1");
  });
});
