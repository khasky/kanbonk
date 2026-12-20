import { afterEach, beforeEach, expect, it, vi } from "vitest";

beforeEach(() => vi.resetModules());
afterEach(() => vi.unstubAllGlobals());

/** platform.ts reads the page address when it loads, so every case loads it anew. */
async function consentOn(protocol: string, manifest: object, granted = true) {
  const request = vi.fn(async () => granted);
  vi.stubGlobal("window", { location: { protocol } });
  vi.stubGlobal("navigator", { userAgent: "" });
  vi.stubGlobal("chrome", { runtime: { getManifest: () => manifest }, permissions: { request } });
  const { dataConsent } = await import("../src/lib/platform");
  return { answer: await dataConsent(["personalCommunications"]), request };
}

const firefox = { browser_specific_settings: { gecko: {} } };

it("asks Firefox for consent and returns the user's answer", async () => {
  const accepted = await consentOn("moz-extension:", firefox);
  expect(accepted.answer).toBe(true);
  expect(accepted.request).toHaveBeenCalledWith({ data_collection: ["personalCommunications"] });
  vi.resetModules();
  expect((await consentOn("moz-extension:", firefox, false)).answer).toBe(false);
});

it("does not ask in Chromium browsers or on a web page", async () => {
  for (const [protocol, manifest] of [
    ["chrome-extension:", {}],
    ["https:", firefox],
  ] as const) {
    vi.resetModules();
    const { answer, request } = await consentOn(protocol, manifest);
    expect(answer).toBe(true);
    expect(request).not.toHaveBeenCalled();
  }
});
