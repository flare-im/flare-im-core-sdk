import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { MediaApi } from "../../../generated/api/modules/media";
import { sanitizeDownloadFileName, uniqueDownloadName, withExtensionFor, type DirectoryHandleLike } from "./browserDownload";
import { WebMediaApi } from "./WebMediaApi";
import { createWasmIndexedDbStorageHost } from "../idbWasmStorageHost";

const pickedSave = vi.hoisted(() => ({
  result: undefined as { directory: string; fileName: string } | undefined,
  records: new Map<string, { directory: string; fileName: string }>(),
  presence: "present" as "present" | "missing" | "unknown",
}));

vi.mock("./browserDownload", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./browserDownload")>();
  return {
    ...actual,
    saveBlobToPickedDirectory: vi.fn(async () => pickedSave.result),
    recordSavedDownload: vi.fn(async (key: string, record: { directory: string; fileName: string }) => {
      pickedSave.records.set(key, record);
    }),
    savedDownloadRecord: vi.fn(async (key: string) => pickedSave.records.get(key)),
    forgetSavedDownload: vi.fn(async (key: string) => {
      pickedSave.records.delete(key);
    }),
    savedDownloadPresence: vi.fn(async () => pickedSave.presence),
  };
});

class MockCache {
  readonly entries = new Map<string, Response>();
  async match(key: Request | string): Promise<Response | undefined> {
    const hit = this.entries.get(typeof key === "string" ? key : key.url);
    return hit?.clone();
  }
  async put(key: string, response: Response): Promise<void> {
    this.entries.set(key, response);
  }
  async delete(key: string): Promise<boolean> {
    return this.entries.delete(key);
  }
  async keys(): Promise<Request[]> {
    return [...this.entries.keys()].map((url) => new Request(url));
  }
}

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 1, 2, 3, 4]);
const ORIGINAL_PNG = Uint8Array.from(Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aIZ8AAAAASUVORK5CYII=",
  "base64",
));

function innerApi(): MediaApi {
  return {
    getTempDownloadUrl: vi.fn(async ({ fileId }: Record<string, unknown>) => ({
      url: `https://media.example/attach/${String(fileId)}?sig=1`,
    })),
    resolveMediaAccess: vi.fn(async ({ fileId }: Record<string, unknown>) => ({
      source: "remote",
      remote: { url: `https://media.example/view/${String(fileId)}?sig=1` },
    })),
  } as unknown as MediaApi;
}

describe("WebMediaApi downloads", () => {
  let cache: MockCache;
  let anchors: Array<{ href: string; download: string; clicked: boolean }>;
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    pickedSave.result = undefined;
    pickedSave.records.clear();
    pickedSave.presence = "present";
    cache = new MockCache();
    anchors = [];
    vi.stubGlobal("caches", {
      open: vi.fn(async () => cache),
      delete: vi.fn(async name => {
        if (name !== "flare-im-media-v2") return false;
        cache.entries.clear();
        return true;
      }),
    });
    vi.stubGlobal(
      "fetch",
      vi.fn(async () =>
        new Response(PNG, {
          status: 200,
          headers: { "content-type": "image/png", "content-length": String(PNG.byteLength) },
        }),
      ),
    );
    vi.stubGlobal("document", {
      createElement: () => {
        const anchor = { href: "", download: "", rel: "", style: {}, clicked: false, click() { this.clicked = true; }, remove() {} };
        anchors.push(anchor);
        return anchor;
      },
      body: { appendChild: () => undefined },
    });
    URL.createObjectURL = vi.fn(() => "blob:saved") as typeof URL.createObjectURL;
    URL.revokeObjectURL = vi.fn() as typeof URL.revokeObjectURL;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    globalThis.fetch = originalFetch;
  });

  it("saves through the browser, caches the picture, then serves the second save from cache", async () => {
    const inner = innerApi();
    const api = WebMediaApi.fromInner(inner);

    const first = await api.downloadToUserDirectory({ fileId: "f1", fileName: "截图.png" });
    expect(first).toMatchObject({ savedVia: "browser", fileName: "截图.png", sizeBytes: PNG.byteLength, fromCache: false, downloadKey: "f1" });
    expect(anchors).toHaveLength(1);
    expect(anchors[0]).toMatchObject({ href: "blob:saved", download: "截图.png", clicked: true });
    expect(inner.getTempDownloadUrl).toHaveBeenCalledTimes(1);

    // Caching the finished download happens right after; let it land.
    await new Promise((resolve) => setTimeout(resolve, 0));
    const second = await api.downloadToUserDirectory({ fileId: "f1", fileName: "截图.png" });
    const unnamed = await api.downloadToUserDirectory({ fileId: "f1", fileName: "IMG_1" });
    expect(unnamed.fileName).toBe("IMG_1.png");
    expect(second.fromCache).toBe(true);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["application/octet-stream", "original"],
    ["image/jpeg", "original.jpg"],
  ])("saves the original PNG with its real suffix with %s", async (type, fileName) => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(ORIGINAL_PNG, { headers: { "content-type": type } })));
    const api = WebMediaApi.fromInner(innerApi());
    const request = { fileId: "original", fileName, messageId: "image-message", requireImage: true };
    const saved = await api.downloadToUserDirectory(request);
    expect(saved).toMatchObject({ savedVia: "browser", fileName: "original.png", fromCache: false });
    const exported = vi.mocked(URL.createObjectURL).mock.calls[0][0] as Blob;
    expect(exported.type).toBe("image/png");
    expect(new Uint8Array(await exported.arrayBuffer())).toEqual(ORIGINAL_PNG);
    expect(anchors[0]).toMatchObject({ href: "blob:saved", download: "original.png", clicked: true });
    await new Promise((resolve) => setTimeout(resolve, 0));
    const cached = await api.downloadToUserDirectory(request);
    expect(cached).toMatchObject({ fileName: "original.png", fromCache: true });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("refuses non-image and unreadable responses for image saves without dispatching an anchor", async () => {
    const api = WebMediaApi.fromInner(innerApi());
    const request = { sourceUrl: "https://media.example/original", fileName: "IMG_1", requireImage: true };
    vi.stubGlobal("fetch", vi.fn(async () => new Response("<html>expired</html>", {
      headers: { "content-type": "image/png" },
    })));
    await expect(api.downloadToUserDirectory(request)).rejects.toThrow();
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); }));
    await expect(api.downloadToUserDirectory(request)).rejects.toThrow();
    expect(anchors).toHaveLength(0);
  });

  it("keeps SVG source bytes and rejects native paths in the web download API", async () => {
    const svg = '<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>';
    vi.stubGlobal("fetch", vi.fn(async () => new Response(svg, { headers: { "content-type": "text/plain" } })));
    const api = WebMediaApi.fromInner(innerApi());
    const request = { sourceUrl: "https://media.example/original", fileName: "IMG_1", requireImage: true };
    await expect(api.downloadToUserDirectory({ ...request, targetDirectory: "/tmp/stage" })).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
    expect(await api.downloadToUserDirectory(request)).toMatchObject({ fileName: "IMG_1.svg" });
    const exported = vi.mocked(URL.createObjectURL).mock.calls[0][0] as Blob;
    expect(exported.type).toBe("image/svg+xml");
    expect(await exported.text()).toBe(svg);
  });

  it("writes into the picked folder when the browser allows it", async () => {
    pickedSave.result = { directory: "Flare 下载", fileName: "报告 (1).pdf" };
    const api = WebMediaApi.fromInner(innerApi());
    const saved = await api.downloadToUserDirectory({ fileId: "f2", fileName: "报告.pdf" });
    expect(saved).toMatchObject({
      savedVia: "directory",
      directory: "Flare 下载",
      fileName: "报告 (1).pdf",
      path: "Flare 下载/报告 (1).pdf",
    });
    expect(anchors).toHaveLength(0);
  });

  it("keeps the message reference when obtaining a recipient's download URL", async () => {
    const inner = innerApi();
    await WebMediaApi.fromInner(inner).downloadToUserDirectory({
      fileId: "shared", messageId: "incoming", conversationId: "chat-1", messageSeq: 9,
    });
    expect(inner.getTempDownloadUrl).toHaveBeenCalledWith(expect.objectContaining({
      fileId: "shared", messageId: "incoming", conversationId: "chat-1", messageSeq: 9,
    }));
  });

  it("remembers a file saved into the picked folder until it is gone", async () => {
    pickedSave.result = { directory: "Flare 下载", fileName: "报告.pdf" };
    const api = WebMediaApi.fromInner(innerApi());
    await api.downloadToUserDirectory({ fileId: "f4", fileName: "报告.pdf" });

    expect(await api.getUserDownloadSavedPath({ downloadKey: "f4" })).toMatchObject({
      path: "Flare 下载/报告.pdf",
      fileName: "报告.pdf",
      verified: true,
    });

    // The browser will not let the page look: the record stands, unverified.
    pickedSave.presence = "unknown";
    expect(await api.getUserDownloadSavedPath({ downloadKey: "f4" })).toMatchObject({ path: "Flare 下载/报告.pdf", verified: false });

    // The user deleted it: the record goes, and the next lookup finds nothing either.
    pickedSave.presence = "missing";
    expect(await api.getUserDownloadSavedPath({ downloadKey: "f4" })).toEqual({});
    pickedSave.presence = "present";
    expect(await api.getUserDownloadSavedPath({ downloadKey: "f4" })).toEqual({});
  });

  it("does not track a file the browser saved through its own download flow", async () => {
    pickedSave.records.set("f5", { directory: "Flare 下载", fileName: "old.png" });
    const api = WebMediaApi.fromInner(innerApi());
    await api.downloadToUserDirectory({ fileId: "f5", fileName: "新.png" });
    expect(await api.getUserDownloadSavedPath({ downloadKey: "f5" })).toEqual({});
  });

  it("falls back to the browser downloading the attachment URL when it cannot be read (CORS)", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("Failed to fetch"); }));
    const api = WebMediaApi.fromInner(innerApi());
    const saved = await api.downloadToUserDirectory({ fileId: "f3", fileName: "a.zip" });
    expect(saved).toMatchObject({ savedVia: "browser", sizeBytes: 0 });
    expect(anchors[0]?.href).toBe("https://media.example/attach/f3?sig=1");
  });

  it("hands a 10 GiB attachment URL to the browser without buffering the response", async () => {
    const cancel = vi.fn();
    const read = vi.fn();
    const size = 10 * 1024 ** 3;
    vi.stubGlobal("fetch", vi.fn(async () => ({
      ok: true,
      headers: new Headers({ "content-length": String(size) }),
      body: { cancel: async () => cancel(), getReader: read },
    })));

    const saved = await WebMediaApi.fromInner(innerApi()).downloadToUserDirectory({
      fileId: "large", fileName: "large.bin", messageId: "received",
    });

    expect(saved).toMatchObject({ savedVia: "browser", fileName: "large.bin" });
    expect(cancel).toHaveBeenCalledOnce();
    expect(read).not.toHaveBeenCalled();
    expect(anchors[0]).toMatchObject({ href: "https://media.example/attach/large?sig=1", clicked: true });
  });

  it("can be cancelled by download key", async () => {
    let release: () => void = () => undefined;
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url: string, init: RequestInit) =>
          new Promise<Response>((_, reject) => {
            init.signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")));
            release = () => reject(new Error("never"));
          }),
      ),
    );
    const api = WebMediaApi.fromInner(innerApi());
    const pending = api.downloadToUserDirectory({ fileId: "f4", fileName: "big.mp4", downloadKey: "k4" });
    await new Promise((resolve) => setTimeout(resolve, 0));
    await expect(api.cancelUserFileDownload({ downloadKey: "k4" })).resolves.toBe(true);
    await expect(pending).rejects.toThrow();
    expect(anchors).toHaveLength(0);
    release();
    await expect(api.cancelUserFileDownload({ downloadKey: "k4" })).resolves.toBe(false);
  });

  it("never caches on a read; cacheRemoteMedia downloads a file once, keeps it and shows it from memory", async () => {
    const inner = innerApi();
    const api = WebMediaApi.fromInner(inner);
    await api.resolveMediaAccess({ fileId: "p1" });
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(globalThis.fetch).not.toHaveBeenCalled();
    expect(api.cachedDisplayUrl("p1")).toBeUndefined();

    const [a, b] = await Promise.all([
      api.cacheRemoteMedia({ fileId: "p1" }),
      api.cacheRemoteMedia({ fileId: "p1" }),
    ]);
    expect(a.localPath).toBe("blob:saved");
    expect(b.localPath).toBe("blob:saved");
    expect(a.sizeBytes).toBe(PNG.byteLength);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    await vi.waitFor(() => expect(cache.entries.size).toBe(1));
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    // A remount answers at once, and a later fill reads neither the network nor a second blob.
    expect(api.cachedDisplayUrl("p1")).toBe("blob:saved");
    expect(await api.resolveDisplayUrl({ fileId: "p1" })).toBe("blob:saved");
    await api.cacheRemoteMedia({ fileId: "p1", conversationId: "c1", messageSeq: 3 });
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(inner.resolveMediaAccess).toHaveBeenCalledTimes(2);
    expect(URL.createObjectURL).toHaveBeenCalledTimes(1);
    // The address it hands out stays valid until the cache is cleared.
    api.revokeDisplayUrl("blob:saved");
    expect(URL.revokeObjectURL).not.toHaveBeenCalled();
    await api.clearMediaCache();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:saved");
    expect(api.cachedDisplayUrl("p1")).toBeUndefined();
  });

  it("revokes the recalled file's address before forgetting it and removes only its stored bytes", async () => {
    const api = WebMediaApi.fromInner(innerApi());
    vi.mocked(URL.createObjectURL).mockReturnValueOnce("blob:recalled");
    await api.cacheRemoteMedia({ fileId: "a" });
    await api.cacheRemoteMedia({ fileId: "b" });
    await vi.waitFor(() => expect(cache.entries.size).toBe(2));
    vi.mocked(URL.revokeObjectURL).mockImplementationOnce(() => {
      expect(api.cachedDisplayUrl("a")).toBe("blob:recalled");
    });

    createWasmIndexedDbStorageHost().invalidateMediaCache({ userId: "account-a", fileId: " a " });
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:recalled");
    expect(api.cachedDisplayUrl("a")).toBeUndefined();
    expect(api.cachedDisplayUrl("b")).toBe("blob:saved");
    expect(await api.getMediaCacheStats()).toMatchObject({ entryCount: 1, totalBytes: PNG.byteLength });
    expect([...cache.entries.keys()]).toEqual(["https://flare-im.local/media/file/b"]);
  });

  it.each(["recall", "clear"])("does not restore a late download after %s", async (action) => {
    const api = WebMediaApi.fromInner(innerApi());
    let finish!: (response: Response) => void;
    vi.mocked(fetch).mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
    const fill = api.cacheRemoteMedia({ fileId: "late" });
    await vi.waitFor(() => expect(finish).toBeDefined());
    if (action === "recall") createWasmIndexedDbStorageHost().invalidateMediaCache({ userId: "account-a", fileId: "late" });
    else await api.clearMediaCache();
    // A completed fetch can still deliver its body after cancellation.
    finish(new Response(PNG));
    await expect(fill).rejects.toMatchObject({ name: "AbortError" });
    expect(api.cachedDisplayUrl("late")).toBeUndefined();
    expect(await api.getMediaCacheStats()).toMatchObject({ totalBytes: 0, entryCount: 0 });
    expect(cache.entries.size).toBe(0);
    // A later, independently authorized request can keep this file again.
    await expect(api.cacheRemoteMedia({ fileId: "late" })).resolves.toMatchObject({ localPath: "blob:saved" });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("does not reopen a cleared cache or show a copy from a pending read", async () => {
    const api = WebMediaApi.fromInner(innerApi());
    let finish!: () => void;
    vi.spyOn(cache, "match").mockImplementationOnce(() => new Promise((resolve) => {
      finish = () => resolve(new Response(PNG));
    }));
    const display = api.resolveDisplayUrl({ fileId: "reading" });
    await vi.waitFor(() => expect(finish).toBeDefined());
    await api.clearMediaCache();
    finish();
    await expect(display).rejects.toMatchObject({ name: "AbortError" });
    expect(api.cachedDisplayUrl("reading")).toBeUndefined();
    expect(caches.open).toHaveBeenCalledTimes(1);
  });

  it("orders removal after an already started storage write without delaying display", async () => {
    const api = WebMediaApi.fromInner(innerApi());
    let finish!: () => void;
    const put = cache.put.bind(cache);
    vi.spyOn(cache, "put").mockImplementationOnce((key, response) => new Promise((resolve) => {
      finish = () => resolve(put(key, response));
    }));
    await expect(api.cacheRemoteMedia({ fileId: "writing" })).resolves.toMatchObject({ localPath: "blob:saved" });
    await vi.waitFor(() => expect(finish).toBeDefined());
    createWasmIndexedDbStorageHost().invalidateMediaCache({ userId: "account-a", fileId: "writing" });
    expect(api.cachedDisplayUrl("writing")).toBeUndefined();
    await Promise.resolve();
    finish();
    expect(await api.getMediaCacheStats()).toMatchObject({ entryCount: 0 });
    expect(cache.entries.size).toBe(0);
  });

  it("does not make another picture wait for an unrelated slow put", async () => {
    const api = WebMediaApi.fromInner(innerApi());
    let finish!: () => void;
    const put = cache.put.bind(cache);
    vi.spyOn(cache, "put").mockImplementationOnce((key, response) => new Promise((resolve) => {
      finish = () => resolve(put(key, response));
    }));
    await api.cacheRemoteMedia({ fileId: "slow" });
    await vi.waitFor(() => expect(finish).toBeDefined());
    const other = api.cacheRemoteMedia({ fileId: "other" });
    try {
      await vi.waitFor(() => expect(api.cachedDisplayUrl("other")).toBeDefined());
    } finally {
      finish();
      await other;
      await api.clearMediaCache();
    }
  });

  it("counts a synchronous remount as use when deciding which persistent copy to evict", async () => {
    vi.stubGlobal("navigator", { storage: { estimate: async () => ({ quota: 80 }) } });
    const api = WebMediaApi.fromInner(innerApi());
    await api.cacheRemoteMedia({ fileId: "first" });
    await api.cacheRemoteMedia({ fileId: "second" });
    expect(api.cachedDisplayUrl("first")).toBe("blob:saved");
    await api.cacheRemoteMedia({ fileId: "third" });
    expect(await api.getMediaCacheStats()).toMatchObject({ totalBytes: 16, entryCount: 2 });
    expect([...cache.entries.keys()]).toEqual(["https://flare-im.local/media/file/first", "https://flare-im.local/media/file/third"]);
    await api.clearMediaCache();
    expect(cache.entries.size).toBe(0);
    expect(await api.getMediaCacheStats()).toMatchObject({ totalBytes: 0, entryCount: 0 });
  });

  it("downloads four files at once and lets the newest waiting one go next", async () => {
    const started: string[] = [];
    const finish = new Map<string, () => void>();
    vi.mocked(globalThis.fetch).mockImplementation((url) => {
      const fileId = new URL(String(url)).pathname.split("/").pop()!;
      started.push(fileId);
      return new Promise((resolve) => finish.set(fileId, () => resolve(new Response(PNG, { status: 200 }))));
    });
    const api = WebMediaApi.fromInner(innerApi());
    const fills = ["a", "b", "c", "d", "e", "f"].map((fileId) => api.cacheRemoteMedia({ fileId }));
    await vi.waitFor(() => expect(started).toEqual(["a", "b", "c", "d"]));
    finish.get("a")!();
    await vi.waitFor(() => expect(started).toEqual(["a", "b", "c", "d", "f"]));
    for (const fileId of ["b", "c", "d", "f"]) finish.get(fileId)!();
    await vi.waitFor(() => expect(started).toHaveLength(6));
    finish.get("e")!();
    await expect(Promise.all(fills)).resolves.toHaveLength(6);
  });

  it("answers a copy kept by an earlier page from Cache Storage without the network", async () => {
    await WebMediaApi.fromInner(innerApi()).cacheRemoteMedia({ fileId: "p2" });
    await vi.waitFor(() => expect(cache.entries.size).toBe(1));
    vi.mocked(globalThis.fetch).mockClear();
    const inner = innerApi();
    const reloaded = WebMediaApi.fromInner(inner);
    expect(reloaded.cachedDisplayUrl("p2")).toBeUndefined();
    expect((await reloaded.cacheRemoteMedia({ fileId: "p2" })).localPath).toBe("blob:saved");
    expect(globalThis.fetch).not.toHaveBeenCalled();
    expect(inner.resolveMediaAccess).not.toHaveBeenCalled();
    expect(reloaded.cachedDisplayUrl("p2")).toBe("blob:saved");
  });

  it("refuses to cache a file over 32 MiB", async () => {
    vi.mocked(globalThis.fetch).mockImplementationOnce(async () =>
      new Response(PNG, { status: 200, headers: { "content-length": String(32 * 1024 * 1024 + 1) } }),
    );
    const api = WebMediaApi.fromInner(innerApi());
    await expect(api.cacheRemoteMedia({ fileId: "v1" })).rejects.toMatchObject({ code: "resourceExhausted" });
    expect(cache.entries.size).toBe(0);
  });

  it("reports the browser-managed location and refuses a named folder", async () => {
    const api = WebMediaApi.fromInner(innerApi());
    await expect(api.getUserDownloadDirectory()).resolves.toMatchObject({
      isCustom: false,
      managedByBrowser: true,
    });
    await expect(api.setUserDownloadDirectory({ directory: "/Users/me/Downloads" })).rejects.toThrow();
  });
});

describe("browser download names", () => {
  it("adds an extension from the type when the name has none", () => {
    expect(withExtensionFor("IMG_20260927", "image/png")).toBe("IMG_20260927.png");
    expect(withExtensionFor("报告.pdf", "application/octet-stream")).toBe("报告.pdf");
    expect(withExtensionFor("blob", "application/octet-stream")).toBe("blob");
  });

  it("sanitizes like the native core", () => {
    expect(sanitizeDownloadFileName("../../etc/passwd")).toBe("passwd");
    expect(sanitizeDownloadFileName("a?b:c.txt")).toBe("a_b_c.txt");
    expect(sanitizeDownloadFileName(" .. ")).toBe("download");
  });

  it("numbers duplicates in the picked folder", async () => {
    const existing = new Set(["a.png", "a (1).png"]);
    const dir: DirectoryHandleLike = {
      kind: "directory",
      name: "d",
      getFileHandle: async (name) => {
        if (!existing.has(name)) throw new DOMException("missing", "NotFoundError");
        return { createWritable: async () => ({ write: async () => undefined, close: async () => undefined }) };
      },
    };
    await expect(uniqueDownloadName(dir, "a.png")).resolves.toBe("a (2).png");
    await expect(uniqueDownloadName(dir, "b.png")).resolves.toBe("b.png");
  });
});
