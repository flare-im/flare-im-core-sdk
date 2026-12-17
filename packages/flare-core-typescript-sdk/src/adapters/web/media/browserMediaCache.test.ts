import { createWasmIndexedDbStorageHost } from "../idbWasmStorageHost";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IDBFactory, IDBKeyRange } from "fake-indexeddb";

import {
  BrowserMediaDisplayUrls,
  browserMediaCacheStats,
  cacheBrowserMediaBlob,
  setBrowserMediaCacheMaxBytes,
  clearBrowserMediaCache,
  isBrowserMediaCacheAvailable,
  readBrowserMediaBlob,
  revokeBrowserMediaBlobUrl,
} from "./browserMediaCache";
import { readIndex } from "./media-cache-index";
import { WebMediaApi } from "./WebMediaApi";
import type { MediaApi } from "../../../generated/api/modules/media";
import { recordSavedDownload, savedDownloadRecord } from "./browserDownload";

type StoredEntry = {
  key: string;
  response: Response;
};

class MockCache {
  readonly entries = new Map<string, StoredEntry>();

  async match(key: Request | string): Promise<Response | undefined> {
    const normalized = typeof key === "string" ? key : key.url;
    return this.entries.get(normalized)?.response.clone();
  }

  async put(key: string, response: Response): Promise<void> {
    this.entries.set(key, { key, response });
  }

  async delete(key: string): Promise<boolean> {
    return this.entries.delete(key);
  }

  async keys(): Promise<Request[]> {
    return [...this.entries.keys()].map((url) => new Request(url));
  }
}

describe("browserMediaCache", () => {
  let cache: MockCache;
  const originalCaches = globalThis.caches;
  const originalFetch = globalThis.fetch;
  const originalCreateObjectUrl = URL.createObjectURL;
  const originalRevokeObjectUrl = URL.revokeObjectURL;

  beforeEach(() => {
    cache = new MockCache();
    vi.stubGlobal("indexedDB", new IDBFactory());
    vi.stubGlobal("IDBKeyRange", IDBKeyRange);
    vi.stubGlobal("caches", {
      open: vi.fn(async () => cache),
      delete: vi.fn(async () => { cache.entries.clear(); return true; }),
    });
    vi.stubGlobal("fetch", vi.fn(async () => new Response("hello-bytes", { status: 200 })));
    URL.createObjectURL = vi.fn(() => "blob:mock-url") as typeof URL.createObjectURL;
    URL.revokeObjectURL = vi.fn() as typeof URL.revokeObjectURL;
  });

  afterEach(() => {
    globalThis.caches = originalCaches;
    globalThis.fetch = originalFetch;
    URL.createObjectURL = originalCreateObjectUrl;
    URL.revokeObjectURL = originalRevokeObjectUrl;
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("reports cache availability when caches global exists", () => {
    expect(isBrowserMediaCacheAvailable()).toBe(true);
  });

  it("keeps bytes under the file id and reads them back", async () => {
    expect(await cacheBrowserMediaBlob("file-1", new Blob(["hello-bytes"], { type: "image/png" }))).toBe(true);
    const blob = await readBrowserMediaBlob("file-1");
    expect(await blob?.text()).toBe("hello-bytes");
    expect(await readBrowserMediaBlob("file-2")).toBeUndefined();
  });

  it("returns cache stats for stored entries", async () => {
    await cacheBrowserMediaBlob("file-3", new Blob(["a"]));
    const stats = await browserMediaCacheStats();
    expect(stats.entryCount).toBe(1);
    expect(stats.maxBytes).toBe(1024 ** 3);
    expect(stats.cacheApiAvailable).toBe(true);
    expect(stats.effectiveRoot).toContain("flare-im-media-v1");
  });

  it("evicts the least recently read bytes under the browser budget, even across a reload", async () => {
    vi.stubGlobal("navigator", { storage: { estimate: async () => ({ quota: 20, usage: 0 }) } });
    const bytes = new Blob(["ab"]);
    await Promise.all([cacheBrowserMediaBlob("a", bytes), cacheBrowserMediaBlob("b", bytes)]);
    expect(await readBrowserMediaBlob("a")).toBeDefined();
    expect(await browserMediaCacheStats()).toMatchObject({ totalBytes: 4, maxBytes: 4 });
    vi.resetModules();
    const reloaded = await import("./browserMediaCache");
    await reloaded.cacheBrowserMediaBlob("c", bytes);
    expect(await reloaded.readBrowserMediaBlob("a")).toBeDefined();
    expect(await reloaded.readBrowserMediaBlob("b")).toBeUndefined();
    expect(await reloaded.readBrowserMediaBlob("c")).toBeDefined();
    expect(await reloaded.browserMediaCacheStats()).toMatchObject({ entryCount: 2, totalBytes: 4 });
  });

  it("indexes a headerless stored entry once and enforces a reduced quota even if the next file cannot fit", async () => {
    const key = "https://flare-im.local/media/sent";
    await cache.put(key, new Response(new Uint8Array(6)));
    const lookup = vi.spyOn(cache, "match");
    vi.stubGlobal("navigator", { storage: { estimate: async () => { throw new Error("denied"); } } });
    expect(await browserMediaCacheStats()).toMatchObject({ totalBytes: 6, maxBytes: 1024 ** 3 });
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 1, totalBytes: 6 });
    expect(lookup).toHaveBeenCalledTimes(1);
    vi.stubGlobal("navigator", { storage: { estimate: async () => ({ quota: 100, usage: 98 }) } });
    expect(await cacheBrowserMediaBlob("huge", new Blob(["four"]))).toBe(false);
    expect(cache.entries.size).toBe(0);
  });

  it("applies the configured limit immediately and clears media without erasing download records or the limit", async () => {
    const api = WebMediaApi.fromInner({} as MediaApi);
    await recordSavedDownload("a", { directory: "files", fileName: "a.png" });
    await cacheBrowserMediaBlob("a", new Blob(["old"]));
    await cacheBrowserMediaBlob("b", new Blob(["bb"]));
    await api.setMediaCacheMaxBytes({ maxBytes: 2 });
    expect(await api.getMediaCacheStats()).toMatchObject({ totalBytes: 2, maxBytes: 2, maxBytesIsDefault: false });
    expect(await cacheBrowserMediaBlob("huge", new Blob(["big"]))).toBe(false);
    expect(await readBrowserMediaBlob("b")).toBeDefined();
    await api.clearMediaCache();
    expect(await savedDownloadRecord("a")).toEqual({ directory: "files", fileName: "a.png" });
    expect(await api.getMediaCacheStats()).toMatchObject({ totalBytes: 0, maxBytes: 2 });
    await api.setMediaCacheMaxBytes({ maxBytes: 0 });
    expect(await api.getMediaCacheStats()).toMatchObject({ maxBytes: 1024 ** 3, maxBytesIsDefault: true });
    await expect(api.setMediaCacheMaxBytes({ maxBytes: -1 })).rejects.toMatchObject({ code: "invalidParameter" });
  });

  it("admits sent pictures through the same capacity controller", async () => {
    await setBrowserMediaCacheMaxBytes(4);
    const host = createWasmIndexedDbStorageHost();
    await host.cacheSentPicture({ userId: "account-a", fileId: "first", bytes: new Uint8Array([1, 2, 3]), mimeType: "image/png" });
    await host.cacheSentPicture({ userId: "account-a", fileId: "second", bytes: new Uint8Array([4, 5, 6]), mimeType: "image/png" });
    expect(await readBrowserMediaBlob("first")).toBeUndefined();
    const second = await readBrowserMediaBlob("second");
    expect(second?.type).toBe("image/png");
    expect(new Uint8Array(await second!.arrayBuffer())).toEqual(new Uint8Array([4, 5, 6]));
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 1, totalBytes: 3, maxBytes: 4 });
    host.invalidateMediaCache({ userId: "account-a", fileId: "second" });
    expect(await readBrowserMediaBlob("second")).toBeUndefined();
    expect((await readIndex()).size).toBe(0);
  });

  it("diagnoses cleanup failures without throwing to the storage host caller", async () => {
    const host = createWasmIndexedDbStorageHost();
    await cacheBrowserMediaBlob("file", new Blob(["a"]));
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    vi.spyOn(cache, "delete").mockRejectedValueOnce(new Error("unavailable"));
    expect(host.invalidateMediaCache({ userId: "account-a", fileId: "file" })).toBeUndefined();
    await vi.waitFor(() => expect(warning).toHaveBeenCalledWith("Browser media cache invalidation failed", "Error"));
    host.invalidateMediaCache({ userId: "account-a", fileId: "file" });
    expect(await readBrowserMediaBlob("file")).toBeUndefined();
  });

  it("clears cache namespace", async () => {
    await cacheBrowserMediaBlob("file-4", new Blob(["a"]));
    await clearBrowserMediaCache();
    expect(globalThis.caches.delete).toHaveBeenCalledWith("flare-im-media-v1");
  });

  it("holds one address per file and revokes the least recently shown past its limit", () => {
    let n = 0;
    URL.createObjectURL = vi.fn(() => `blob:${++n}`) as typeof URL.createObjectURL;
    const urls = new BrowserMediaDisplayUrls(2);
    expect(urls.show("a", new Blob(["a"]))).toBe("blob:1");
    expect(urls.show("a", new Blob(["a"]))).toBe("blob:1");
    urls.show("b", new Blob(["b"]));
    expect(urls.get("a")).toBe("blob:1");
    urls.show("c", new Blob(["c"]));
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:2");
    expect(urls.get("b")).toBeUndefined();
    expect(urls.owns("blob:1") && urls.owns("blob:3")).toBe(true);
    expect(urls.held("c")?.url).toBe("blob:3");
    urls.clear();
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(3);
    expect(urls.get("a")).toBeUndefined();
  });

  it("revokes blob urls only", () => {
    revokeBrowserMediaBlobUrl("blob:mock");
    revokeBrowserMediaBlobUrl("https://example.com/a");
    expect(URL.revokeObjectURL).toHaveBeenCalledTimes(1);
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:mock");
  });
});
