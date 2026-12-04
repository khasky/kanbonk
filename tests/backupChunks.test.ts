import { expect, it, vi } from "vitest";

const calls: { size: number; first: string; last: string; name: string }[] = [];
vi.mock("@tauri-apps/api/core", () => ({
  invoke: async (_command: string, data: Uint8Array, options: { headers: Record<string, string> }) => {
    calls.push({
      size: data.length,
      first: options.headers["x-first"],
      last: options.headers["x-last"],
      name: decodeURIComponent(options.headers["x-name"]),
    });
  },
}));

it("sends a desktop backup in chunks, marking the first and the last", async () => {
  const { folderDestination } = await import("../src/lib/platform");
  const destination = await folderDestination({ kind: "path", path: "C:/backups" }, false);
  const mb = new Uint8Array(1024 * 1024);
  await destination.write("kanbonk-auto-x-1of1.zip", new Blob(Array.from({ length: 70 }, () => mb)));
  expect(calls).toEqual([
    { size: 32 * 1024 * 1024, first: "1", last: "0", name: "kanbonk-auto-x-1of1.zip" },
    { size: 32 * 1024 * 1024, first: "0", last: "0", name: "kanbonk-auto-x-1of1.zip" },
    { size: 6 * 1024 * 1024, first: "0", last: "1", name: "kanbonk-auto-x-1of1.zip" },
  ]);
  calls.length = 0;
  await destination.write("kanbonk-auto-empty-1of1.zip", new Blob([]));
  expect(calls).toEqual([{ size: 0, first: "1", last: "1", name: "kanbonk-auto-empty-1of1.zip" }]);
});
