// A ZIP of stored (uncompressed) entries built as a Blob of references to the files' own Blobs, so an archive of any
// size is never copied into memory: the browser streams it to disk when it is saved. Zip64 records are added only
// where a size, an offset or the entry count does not fit the classic fields.

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

/** Feeds every chunk of the blob to the callbacks, reading it piece by piece. */
export async function readChunks(blob: Blob, onChunk: (chunk: Uint8Array) => void): Promise<void> {
  const reader = blob.stream().getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    onChunk(value);
  }
}

export function crc32Update(crc: number, chunk: Uint8Array): number {
  let c = ~crc;
  for (let i = 0; i < chunk.length; i++) c = CRC_TABLE[(c ^ chunk[i]) & 0xff] ^ (c >>> 8);
  return ~c >>> 0;
}

export interface ZipEntry {
  name: string;
  data: Blob;
  /** The CRC-32 of `data`, when the caller has already read it; otherwise it is computed here. */
  crc?: number;
}

const MAX32 = 0xffffffff;
const MAX16 = 0xffff;
const encoder = new TextEncoder();

function header(size: number, fill: (view: DataView) => void): Uint8Array<ArrayBuffer> {
  const bytes = new Uint8Array(size);
  fill(new DataView(bytes.buffer));
  return bytes;
}

function zip64Extra(values: number[]): Uint8Array<ArrayBuffer> {
  return header(4 + values.length * 8, (view) => {
    view.setUint16(0, 1, true);
    view.setUint16(2, values.length * 8, true);
    for (const [index, value] of values.entries()) view.setBigUint64(4 + index * 8, BigInt(value), true);
  });
}

export async function zipBlob(entries: ZipEntry[]): Promise<Blob> {
  const parts: BlobPart[] = [];
  const central: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  for (const entry of entries) {
    let crc = entry.crc;
    if (crc === undefined) {
      let running = 0;
      await readChunks(entry.data, (chunk) => {
        running = crc32Update(running, chunk);
      });
      crc = running;
    }
    const name = encoder.encode(entry.name);
    const size = entry.data.size;
    const bigSize = size >= MAX32;
    const bigOffset = offset >= MAX32;
    const localExtra = bigSize ? zip64Extra([size, size]) : new Uint8Array();
    const local = header(30, (view) => {
      view.setUint32(0, 0x04034b50, true);
      view.setUint16(4, bigSize ? 45 : 20, true);
      view.setUint16(6, 0x0800, true);
      view.setUint16(10, time, true);
      view.setUint16(12, date, true);
      view.setUint32(14, crc, true);
      view.setUint32(18, bigSize ? MAX32 : size, true);
      view.setUint32(22, bigSize ? MAX32 : size, true);
      view.setUint16(26, name.length, true);
      view.setUint16(28, localExtra.length, true);
    });
    parts.push(local, name, localExtra, entry.data);
    const centralExtra =
      bigSize || bigOffset
        ? zip64Extra([...(bigSize ? [size, size] : []), ...(bigOffset ? [offset] : [])])
        : new Uint8Array();
    central.push(
      header(46, (view) => {
        view.setUint32(0, 0x02014b50, true);
        view.setUint16(4, 45, true);
        view.setUint16(6, bigSize || bigOffset ? 45 : 20, true);
        view.setUint16(8, 0x0800, true);
        view.setUint16(12, time, true);
        view.setUint16(14, date, true);
        view.setUint32(16, crc, true);
        view.setUint32(20, bigSize ? MAX32 : size, true);
        view.setUint32(24, bigSize ? MAX32 : size, true);
        view.setUint16(28, name.length, true);
        view.setUint16(30, centralExtra.length, true);
        view.setUint32(42, bigOffset ? MAX32 : offset, true);
      }),
      name,
      centralExtra,
    );
    offset += local.length + name.length + localExtra.length + size;
  }
  const centralSize = central.reduce((sum, item) => sum + item.length, 0);
  for (const item of central) parts.push(item);
  const count = entries.length;
  const zip64 = count >= MAX16 || offset >= MAX32 || centralSize >= MAX32;
  if (zip64) {
    const recordOffset = offset + centralSize;
    parts.push(
      header(56, (view) => {
        view.setUint32(0, 0x06064b50, true);
        view.setBigUint64(4, 44n, true);
        view.setUint16(12, 45, true);
        view.setUint16(14, 45, true);
        view.setBigUint64(24, BigInt(count), true);
        view.setBigUint64(32, BigInt(count), true);
        view.setBigUint64(40, BigInt(centralSize), true);
        view.setBigUint64(48, BigInt(offset), true);
      }),
      header(20, (view) => {
        view.setUint32(0, 0x07064b50, true);
        view.setBigUint64(8, BigInt(recordOffset), true);
        view.setUint32(16, 1, true);
      }),
    );
  }
  parts.push(
    header(22, (view) => {
      view.setUint32(0, 0x06054b50, true);
      view.setUint16(8, zip64 ? MAX16 : count, true);
      view.setUint16(10, zip64 ? MAX16 : count, true);
      view.setUint32(12, zip64 ? MAX32 : centralSize, true);
      view.setUint32(16, zip64 ? MAX32 : offset, true);
    }),
  );
  return new Blob(parts, { type: "application/zip" });
}

async function bytesAt(blob: Blob, start: number, end: number): Promise<DataView> {
  return new DataView(await blob.slice(start, end).arrayBuffer());
}

/**
 * Lists a ZIP's entries as Blobs, reading only its directory: a stored entry is a slice of the archive and a deflated
 * one is inflated as a stream. `filter` skips entries by name before anything of them is read. Throws on anything
 * that is not a readable ZIP.
 */
export async function unzipBlob(archive: Blob, filter?: (name: string) => boolean): Promise<Map<string, Blob>> {
  const tailStart = Math.max(0, archive.size - (22 + MAX16));
  const tail = await bytesAt(archive, tailStart, archive.size);
  let end = -1;
  for (let i = tail.byteLength - 22; i >= 0; i--)
    if (tail.getUint32(i, true) === 0x06054b50) {
      end = i;
      break;
    }
  if (end < 0) throw new Error("No ZIP directory");
  let count = tail.getUint16(end + 10, true);
  let centralSize = tail.getUint32(end + 12, true);
  let centralOffset = tail.getUint32(end + 16, true);
  if (count === MAX16 || centralSize === MAX32 || centralOffset === MAX32) {
    const locatorAt = tailStart + end - 20;
    const locator = await bytesAt(archive, locatorAt, locatorAt + 20);
    if (locator.getUint32(0, true) !== 0x07064b50) throw new Error("No Zip64 locator");
    const recordAt = Number(locator.getBigUint64(8, true));
    const record = await bytesAt(archive, recordAt, recordAt + 56);
    if (record.getUint32(0, true) !== 0x06064b50) throw new Error("No Zip64 directory");
    count = Number(record.getBigUint64(32, true));
    centralSize = Number(record.getBigUint64(40, true));
    centralOffset = Number(record.getBigUint64(48, true));
  }
  const dir = await bytesAt(archive, centralOffset, centralOffset + centralSize);
  const decoder = new TextDecoder();
  const result = new Map<string, Blob>();
  // Local headers lie in archive order, so one read of a window serves the many small entries that follow.
  let window: { start: number; view: DataView } = { start: 0, view: new DataView(new ArrayBuffer(0)) };
  const localHeader = async (offset: number) => {
    if (offset < window.start || offset + 30 > window.start + window.view.byteLength)
      window = { start: offset, view: await bytesAt(archive, offset, offset + 1024 * 1024) };
    return new DataView(window.view.buffer, offset - window.start, 30);
  };
  let at = 0;
  for (let index = 0; index < count; index++) {
    if (dir.getUint32(at, true) !== 0x02014b50) throw new Error("Broken ZIP directory");
    const method = dir.getUint16(at + 10, true);
    let compressed = dir.getUint32(at + 20, true);
    let size = dir.getUint32(at + 24, true);
    const nameLength = dir.getUint16(at + 28, true);
    const extraLength = dir.getUint16(at + 30, true);
    const commentLength = dir.getUint16(at + 32, true);
    let local = dir.getUint32(at + 42, true);
    const name = decoder.decode(new Uint8Array(dir.buffer, dir.byteOffset + at + 46, nameLength));
    for (let extra = at + 46 + nameLength; extra < at + 46 + nameLength + extraLength; ) {
      const id = dir.getUint16(extra, true);
      const length = dir.getUint16(extra + 2, true);
      if (id === 1) {
        let field = extra + 4;
        const next = () => {
          const value = Number(dir.getBigUint64(field, true));
          field += 8;
          return value;
        };
        if (size === MAX32) size = next();
        if (compressed === MAX32) compressed = next();
        if (local === MAX32) local = next();
      }
      extra += 4 + length;
    }
    at += 46 + nameLength + extraLength + commentLength;
    if (filter && !filter(name)) continue;
    const head = await localHeader(local);
    if (head.getUint32(0, true) !== 0x04034b50) throw new Error("Broken ZIP entry");
    const start = local + 30 + head.getUint16(26, true) + head.getUint16(28, true);
    const raw = archive.slice(start, start + compressed);
    if (name.endsWith("/")) continue;
    if (method === 0) result.set(name, raw);
    else if (method === 8)
      result.set(name, await new Response(raw.stream().pipeThrough(new DecompressionStream("deflate-raw"))).blob());
    else throw new Error(`Unsupported ZIP method ${method}`);
    if (result.get(name)!.size !== size) throw new Error("Broken ZIP entry");
  }
  return result;
}
