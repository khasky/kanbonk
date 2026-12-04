import { expect, it } from "vitest";
import { strFromU8, unzipSync } from "fflate";
import { unzipBlob, zipBlob } from "../src/backup/zipStream";

it("writes a ZIP that other readers open and reads it back by reference", async () => {
  const archive = await zipBlob([
    { name: "a.txt", data: new Blob(["hello"]) },
    { name: "files/ü.bin", data: new Blob([new Uint8Array([0, 1, 2, 255])]) },
  ]);
  const other = unzipSync(new Uint8Array(await archive.arrayBuffer()));
  expect(strFromU8(other["a.txt"])).toBe("hello");
  expect([...other["files/ü.bin"]]).toEqual([0, 1, 2, 255]);
  const entries = await unzipBlob(archive);
  expect(await entries.get("a.txt")?.text()).toBe("hello");
  expect([...new Uint8Array(await entries.get("files/ü.bin")!.arrayBuffer())]).toEqual([0, 1, 2, 255]);
});

it("adds Zip64 records when the entries do not fit the classic directory", async () => {
  const entries = Array.from({ length: 0x10000 }, (_, index) => ({ name: `${index}`, data: new Blob([`${index}`]) }));
  const archive = await zipBlob(entries);
  const tail = new DataView(await archive.slice(archive.size - 22).arrayBuffer());
  expect(tail.getUint16(10, true)).toBe(0xffff);
  // Read it the way a file from disk is read: one flat Blob, not the thousands of parts it was built from.
  const read = await unzipBlob(new Blob([await archive.arrayBuffer()]));
  expect(read.size).toBe(0x10000);
  expect(await read.get("65535")?.text()).toBe("65535");
}, 30_000);

it("reads deflated entries made by other tools", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const archive = new Blob([new Uint8Array(zipSync({ "x.txt": strToU8("x".repeat(1000)) }, { level: 9 }))]);
  expect(await (await unzipBlob(archive)).get("x.txt")?.text()).toBe("x".repeat(1000));
});
