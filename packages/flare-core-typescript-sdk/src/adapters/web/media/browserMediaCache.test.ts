import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  BrowserMediaDisplayUrls,
  browserMediaCacheStats,
  cacheBrowserMediaBlob,
  clearBrowserMediaCache,
  isBrowserMediaCacheAvailable,
  readBrowserMediaBlob,
  revokeBrowserMediaBlobUrl,
} from "./browserMediaCache";

type StoredEntry = {
  key: string;
  response: Response;
};

class MockCache {
  readonly entries = new Map<string, StoredEntry>();

  async match(key: Request | string): Promise<Response | undefined> {
    const normalized = typeof key === "string" ? key : key.url;
    return this.entries.get(normalized)?.response;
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
    vi.stubGlobal("caches", {
      open: vi.fn(async () => cache),
      delete: vi.fn(async () => true),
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
    expect(stats.cacheApiAvailable).toBe(true);
    expect(stats.effectiveRoot).toContain("flare-im-media-v1");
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
