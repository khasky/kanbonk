import { t } from "../i18n";

/**
 * `key` in the extension's manifest pins the first ID for unpacked builds. Every store assigns an ID of its own: add it
 * here once the first package is uploaded (docs/releasing.md).
 */
const extensionIds = [
  "cnmanboceimmaaghiefjagbfaajfgcmh", // unpacked
  "lfhkknbhnlnbkdldjcjhpajngjafagcp", // Edge Add-ons
  "adhfhpgpijbngnfpbegkndfjokacbjlc", // Opera add-ons
];
let extensionId = extensionIds[0];

interface BridgeReply {
  ok: boolean;
  status?: number;
  data?: string;
  mimeType?: string;
  offset?: number;
  total?: number;
  actions?: unknown[];
  complete?: boolean;
  nextBefore?: string;
  error?: string;
}

interface ChromeRuntime {
  lastError?: { message: string };
  sendMessage: (id: string, message: unknown, callback: (reply?: BridgeReply) => void) => void;
}

function runtime(): ChromeRuntime | undefined {
  return (globalThis as typeof globalThis & { chrome?: { runtime?: ChromeRuntime } }).chrome?.runtime;
}

/**
 * Firefox has no externally_connectable: there the extension's relay.js, a content script on this page, carries the
 * request. No reply within `timeout` means no extension is listening.
 */
function relay(message: unknown, timeout: number): Promise<BridgeReply> {
  const id = crypto.randomUUID();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      window.removeEventListener("message", listen);
      reject(new Error(t("trello.extensionNotInstalled")));
    }, timeout);
    function listen(event: MessageEvent) {
      if (event.source !== window || event.data?.source !== "kanbonk-trello-reply" || event.data.id !== id) return;
      clearTimeout(timer);
      window.removeEventListener("message", listen);
      if (event.data.reply) resolve(event.data.reply as BridgeReply);
      else reject(new Error(t("trello.extensionNoResponse")));
    }
    window.addEventListener("message", listen);
    window.postMessage({ source: "kanbonk-trello-request", id, message }, window.location.origin);
  });
}

function request(message: unknown, timeout = 120_000): Promise<BridgeReply> {
  const bridge = runtime();
  if (!bridge?.sendMessage) return relay(message, timeout);
  return new Promise((resolve, reject) => {
    bridge.sendMessage(extensionId, message, (reply) => {
      if (bridge.lastError) reject(new Error(bridge.lastError.message));
      else if (!reply) reject(new Error(t("trello.extensionNoResponse")));
      else resolve(reply);
    });
  });
}

export async function trelloBridgeAvailable(): Promise<boolean> {
  // The relay of the Firefox build needs no ID, so one try is enough there.
  for (const id of runtime()?.sendMessage ? extensionIds : extensionIds.slice(0, 1)) {
    extensionId = id;
    try {
      if ((await request({ type: "probe" }, 2000)).ok) return true;
    } catch {
      // Not installed under this ID.
    }
  }
  return false;
}

export async function downloadTrelloComments(boardId: string): Promise<unknown[]> {
  const actions: unknown[] = [];
  let before = "";
  while (true) {
    const reply = await request({ type: "comments", boardId, before });
    if (!reply.ok || !Array.isArray(reply.actions) || reply.actions.length > 1000)
      throw new Error(reply.error ?? t("trello.commentsFetchFailed"));
    actions.push(...reply.actions);
    if (reply.complete === true) return actions;
    if (reply.actions.length !== 1000 || !reply.nextBefore || reply.nextBefore === before)
      throw new Error(t("trello.commentsIncomplete"));
    before = reply.nextBefore;
  }
}

export async function downloadTrelloAttachment(url: string): Promise<Blob> {
  const parts: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  let total: number | undefined;
  let mimeType = "application/octet-stream";
  do {
    const reply = await request({ type: "download", url, offset });
    if (!reply.ok || !reply.data) throw new Error(reply.error ?? t("trello.attachmentFetchFailed"));
    const binary = atob(reply.data);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    if (
      !Number.isSafeInteger(reply.total) ||
      !reply.total ||
      reply.offset !== offset ||
      offset + bytes.length > reply.total ||
      (total !== undefined && reply.total !== total) ||
      !bytes.length
    )
      throw new Error(t("trello.invalidAttachmentChunk"));
    total = reply.total;
    mimeType = reply.mimeType || mimeType;
    parts.push(bytes);
    offset += bytes.length;
  } while (offset < total);
  return new Blob(parts, { type: mimeType });
}
