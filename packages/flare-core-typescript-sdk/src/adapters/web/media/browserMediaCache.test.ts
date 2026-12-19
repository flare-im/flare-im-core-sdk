import { createWasmIndexedDbStorageHost } from "../idbWasmStorageHost";
import { WebFlareImClient } from "../webFlareImClient";
import { WebProductionBridge } from "../webProductionBridge";
import type { WasmStorageHostCallbacks } from "../idbWasmStorageHost";
import type { CopyPictureSourceRequest } from "./browserMediaSession";
import { FlareSdkException } from "../../../generated/bridge/flareSdkException";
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

const copyOperation = "flare.media.copyable_image";
const copyTarget = { messageId: "visible-picture", imageIndex: 0 };

function coreFixture(partition: string, initialGeneration = "9007199254740992") {
  let accountPartition = partition;
  let sessionGeneration = initialGeneration;
  let readSource!: (request: CopyPictureSourceRequest) => Promise<Uint8Array>;
  let host!: WasmStorageHostCallbacks;
  let emitEvent: ((event: unknown) => void) | undefined;
  let releaseAccount: (() => Promise<void>) | null | undefined;
  let allowed = true;
  let reusePrepared = false;
  let failConnection = false;
  let reportSourceSize = false;
  let currentUserId: string | undefined;
  const snapshots = vi.fn(async () => "{}");
  let fields: Partial<CopyPictureSourceRequest> = {};
  const request = () => ({
    operation: "copySource" as const, accountPartition, sessionGeneration, fileId: "picture",
    conversationId: "visible-chat", messageSeq: "9007199254740993", ...fields,
  });
  const runtime = {
    setStorageHost: (storage: WasmStorageHostCallbacks) => { host = storage; },
    setPictureTranscoder: async (drawer: typeof readSource) => { readSource = drawer; },
    setEventCallback: (callback: (event: unknown) => void) => { emitEvent = callback; },
    invoke: vi.fn(async (operation: string, payload: string) => {
      if (operation === "sdk.login" || operation === "sdk.prepare") {
        const { userId } = JSON.parse(payload);
        if (typeof userId !== "string" || !userId.trim() || userId.trim() !== userId) {
          throw new FlareSdkException("invalidParameter", "invalid account id", operation);
        }
        if (!reusePrepared) {
          await releaseAccount?.();
          releaseAccount = await host.acquireAccountWriter?.({ userId: accountPartition });
          await host.loadSnapshot({ userId: accountPartition });
        }
        currentUserId = userId;
        reusePrepared = false;
        if (operation === "sdk.prepare") return null;
      }
      if (operation === "sdk.login" || operation === "sdk.connect") {
        if (failConnection) {
          failConnection = false;
          throw new FlareSdkException("serviceUnavailable", "link startup failed", operation);
        }
        return null;
      }
      if (operation === "sdk.logout") {
        await releaseAccount?.();
        currentUserId = undefined;
        return null;
      }
      if (operation === "sdk.current_user_id") return { userId: currentUserId };
      if (operation === "media.resolve_access") {
        return { source: "remote", remote: { url: `https://media.example/picture?scope=${encodeURIComponent(accountPartition)}&session=${sessionGeneration}` } };
      }
      if (operation !== copyOperation) throw new Error(`Unexpected fixture operation: ${operation}`);
      if (!allowed) throw new FlareSdkException("permissionDenied", "image is no longer visible", operation);
      const bytes = await readSource(request());
      return {
        pngBase64: Buffer.from(reportSourceSize ? String(bytes.byteLength) : bytes).toString("base64"),
        width: 1, height: 1,
      };
    }),
  };
  const bridge = new WebProductionBridge({
    loadRuntime: async () => ({ runtime: runtime as never }),
    createStorageHost: () => ({
      ...createWasmIndexedDbStorageHost(),
      loadSnapshot: snapshots,
      async acquireAccountWriter() { return async () => {}; },
    }),
  });
  return {
    client: new WebFlareImClient(bridge),
    runtime,
    snapshots,
    reuseOnce() { reusePrepared = true; },
    failConnectionOnce() { failConnection = true; },
    reportSourceSize() { reportSourceSize = true; },
    activate(next: string, generation: string) { accountPartition = next; sessionGeneration = generation; },
    allowCopy(value: boolean) { allowed = value; },
    copyFields(value: Partial<CopyPictureSourceRequest>) { fields = value; },
    invalidatePicture: () => host.invalidateMediaCache?.({ userId: accountPartition, fileId: "picture" }),
    recall: () => {
      allowed = false;
      emitEvent?.({
        channel: "im://message_recalled",
        payload: { conversationId: "visible-chat", serverMsgId: "visible-picture" },
      });
    },
    release: () => releaseAccount?.(),
  };
}

const mebibyte = 1024 ** 2;

function pictureStream(size: number, declared?: number) {
  const block = new Uint8Array(mebibyte);
  const cancel = vi.fn();
  let emitted = 0;
  const stream = new ReadableStream<Uint8Array>({
    pull(controller) {
      if (emitted === size) {
        controller.close();
      } else {
        const chunk = block.subarray(0, size - emitted);
        emitted += chunk.byteLength;
        controller.enqueue(chunk);
      }
    },
    cancel,
  }, { highWaterMark: 0 });
  const headers = new Headers({ "content-type": "image/png" });
  if (declared !== undefined) headers.set("content-length", String(declared));
  return { response: new Response(stream, { headers }), cancel, bytesEmitted: () => emitted };
}

describe("browserMediaCache", () => {
  let cache: MockCache;
  let legacyCache: MockCache;
  const originalCaches = globalThis.caches;
  const originalFetch = globalThis.fetch;
  const originalCreateObjectUrl = URL.createObjectURL;
  const originalRevokeObjectUrl = URL.revokeObjectURL;

  beforeEach(() => {
    cache = new MockCache();
    legacyCache = new MockCache();
    vi.stubGlobal("indexedDB", new IDBFactory());
    vi.stubGlobal("IDBKeyRange", IDBKeyRange);
    vi.stubGlobal("caches", {
      open: vi.fn(async name => name === "flare-im-media-v1" ? legacyCache : cache),
      delete: vi.fn(async name => {
        (name === "flare-im-media-v1" ? legacyCache : cache).entries.clear();
        return true;
      }),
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
    expect(stats.effectiveRoot).toContain("flare-im-media-v2");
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
    const key = "https://flare-im.local/media/file/sent";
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
    expect(globalThis.caches.delete).toHaveBeenCalledWith("flare-im-media-v2");
    expect(globalThis.caches.delete).toHaveBeenCalledWith("flare-im-media-v1");
  });

  it("retires pre-isolation entries and uses only Core-authorized copy fills", async () => {
    await legacyCache.put("https://flare-im.local/media/picture", new Response("retired-bytes"));
    await cacheBrowserMediaBlob("picture", new Blob(["standalone-display-bytes"]));
    expect(legacyCache.entries.size).toBe(0);
    const { client, runtime, allowCopy, copyFields, invalidatePicture } = coreFixture("deploy-a/app-a/account-a");
    await client.prepare({ userId: "account-a" });
    await client.media.cacheRemoteMedia({ fileId: "picture" });
    const calls = () => runtime.invoke.mock.calls.filter(([operation]) => operation === "media.resolve_access");
    expect(calls()).toHaveLength(1);

    const fetch = vi.mocked(globalThis.fetch).mockResolvedValueOnce(new Response("authorized-copy-bytes"));
    const expected = Buffer.from("authorized-copy-bytes").toString("base64");
    await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({ pngBase64: expected });
    await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({ pngBase64: expected });
    expect(fetch).toHaveBeenCalledTimes(2);
    expect(calls()).toHaveLength(2);
    expect(JSON.parse(calls()[1][1])).toMatchObject({
      fileId: "picture", conversationId: "visible-chat", messageSeq: "9007199254740993",
    });

    allowCopy(false);
    const lookups = vi.spyOn(cache, "match");
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "permissionDenied" });
    expect(lookups).not.toHaveBeenCalled();
    allowCopy(true);
    copyFields({ accountPartition: "deploy-a/app-b/account-a" });
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    copyFields({ sessionGeneration: "9007199254740993" });
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    copyFields({ sessionGeneration: undefined });
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    expect(fetch).toHaveBeenCalledTimes(2);

    copyFields({});
    invalidatePicture();
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    fetch.mockResolvedValueOnce(new Response("newly-authorized-copy"));
    await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({
      pngBase64: Buffer.from("newly-authorized-copy").toString("base64"),
    });
    expect(fetch).toHaveBeenCalledTimes(3);
    await client.logout();
  });

  it("authorizes a preview for its own message even if the same file was copied", async () => {
    const { client, runtime, copyFields } = coreFixture("deploy-a/app-a/account-a");
    await client.prepare({ userId: "account-a" });
    const fetch = vi.mocked(globalThis.fetch).mockResolvedValueOnce(new Response("original bytes"));
    await client.media.copyableImage(copyTarget);
    await expect(client.media.copyableImage(copyTarget)).resolves.toHaveProperty("pngBase64");
    expect(fetch).toHaveBeenCalledTimes(1);

    copyFields({ preview: true, messageSeq: "9007199254740994" });
    const invoke = runtime.invoke.getMockImplementation()!;
    runtime.invoke.mockImplementation(async (operation, payload) => {
      if (operation === "media.resolve_access") {
        expect(JSON.parse(payload)).toMatchObject({ fileId: "picture", messageSeq: "9007199254740994" });
        throw new FlareSdkException("permissionDenied", "attachment denied for this message", operation);
      }
      return invoke(operation, payload);
    });
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "permissionDenied" });
    expect(fetch).toHaveBeenCalledTimes(1);
    await client.logout();
  });

  it("keeps same-origin deployments, applications and accounts independent", async () => {
    const fixtures = [
      ["deploy-a/app-a/account-a", "deploy-a/app-a/account-a"],
      ["deploy-b/app-a/account-a", "deploy-b/app-a/account-a"],
      ["deploy-a/app-b/account-a", "deploy-a/app-b/account-a"],
      ["deploy-a/app-a/account-b", "deploy-a/app-a/account-b"],
      // A deployment with an identical opaque store partition still has a separate browser session.
      ["deploy-c/app-a/account-a", "deploy-a/app-a/account-a"],
    ];
    const fetch = vi.mocked(globalThis.fetch);
    for (const [label] of fixtures) fetch.mockResolvedValueOnce(new Response(label));
    const clients = fixtures.map(([, partition]) => coreFixture(partition).client);
    for (const [index, client] of clients.entries()) {
      await client.prepare({ userId: fixtures[index][0].split("/").at(-1)! });
      await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({
        pngBase64: Buffer.from(fixtures[index][0]).toString("base64"),
      });
    }
    expect(fetch).toHaveBeenCalledTimes(fixtures.length);
    for (const [index, client] of clients.entries()) {
      await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({
        pngBase64: Buffer.from(fixtures[index][0]).toString("base64"),
      });
      await client.logout();
    }
    expect(fetch).toHaveBeenCalledTimes(fixtures.length);
  });

  it("keeps caching available after prepare then login or a same-account no-op prepare", async () => {
    const fixture = coreFixture("deploy-a/app-a/account-a");
    const { client, snapshots } = fixture;
    const account = { userId: "account-a" };
    await client.prepare(account);
    await client.media.cacheRemoteMedia({ fileId: "picture" });
    fixture.activate("deploy-a/app-a/account-a", "9007199254740993");
    await client.login(account);
    expect(snapshots).toHaveBeenCalledTimes(2);
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    await expect(client.media.copyableImage(copyTarget)).resolves.toHaveProperty("pngBase64");
    await expect(client.media.cacheRemoteMedia({ fileId: "picture" })).resolves.toHaveProperty("localPath");

    fixture.reuseOnce();
    await client.prepare(account);
    expect(snapshots).toHaveBeenCalledTimes(2);
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    await expect(client.media.copyableImage(copyTarget)).resolves.toHaveProperty("pngBase64");
    await expect(client.media.cacheRemoteMedia({ fileId: "picture" })).resolves.toHaveProperty("localPath");
    await client.logout();
  });

  it("recovers a prepared cache after login's link startup fails and connect retries without a snapshot", async () => {
    const fixture = coreFixture("deploy-a/app-a/account-a");
    const { client, snapshots } = fixture;
    const account = { userId: "account-a" };
    fixture.failConnectionOnce();
    await expect(client.login(account)).rejects.toMatchObject({ code: "serviceUnavailable" });
    expect(snapshots).toHaveBeenCalledTimes(1);
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    await client.connect(account);
    expect(snapshots).toHaveBeenCalledTimes(1);
    await expect(client.media.copyableImage(copyTarget)).resolves.toHaveProperty("pngBase64");
    await expect(client.media.cacheRemoteMedia({ fileId: "picture" })).resolves.toHaveProperty("localPath");
    await client.logout();
    fixture.reuseOnce();
    await client.prepare(account);
    expect(snapshots).toHaveBeenCalledTimes(1);
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
  });

  it("opens a fresh media cache for the still-active Core account after an invalid prepare", async () => {
    const { client, snapshots, runtime } = coreFixture("deploy-a/app-a/account-a");
    await client.prepare({ userId: "account-a" });
    await client.media.cacheRemoteMedia({ fileId: "picture" });
    const invalid = client.prepare({ userId: " " });
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    await expect(invalid).rejects.toMatchObject({ code: "invalidParameter" });
    expect(snapshots).toHaveBeenCalledOnce();
    expect(runtime.invoke).toHaveBeenCalledWith("sdk.current_user_id", "{}", expect.any(Promise));
    await expect(client.media.copyableImage(copyTarget)).resolves.toHaveProperty("pngBase64");
    await expect(client.media.cacheRemoteMedia({ fileId: "picture" })).resolves.toHaveProperty("localPath");
    await client.logout();
  });

  it("revokes the image on the Core recall event without evicting unrelated display media", async () => {
    const fixture = coreFixture("deploy-a/app-a/account-a");
    const { client } = fixture;
    await client.prepare({ userId: "account-a" });
    await client.media.cacheRemoteMedia({ fileId: "picture", messageId: "visible-picture",
      conversationId: "visible-chat", messageSeq: "9007199254740993" });
    await client.media.cacheRemoteMedia({ fileId: "other", messageId: "other-picture",
      conversationId: "visible-chat", messageSeq: "9007199254740994" });
    await client.media.copyableImage(copyTarget);
    fixture.recall();
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    expect(client.media.cachedDisplayUrl("other")).toBe("blob:mock-url");
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "permissionDenied" });
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 1 });
    await client.logout();
  });

  it("revokes old display URLs and discards copy bytes that arrive after switch and same-account relogin", async () => {
    const a = "deploy-a/app-a/account-a";
    const b = "deploy-a/app-a/account-b";
    const fixture = coreFixture(a);
    const { client } = fixture;
    await client.login({ userId: "account-a" });
    await client.media.cacheRemoteMedia({ fileId: "picture" });
    expect(client.media.cachedDisplayUrl("picture")).toBe("blob:mock-url");
    const delivery = Promise.withResolvers<Response>();
    const started = Promise.withResolvers<void>();
    const fetch = vi.mocked(globalThis.fetch).mockImplementationOnce(async () => {
      started.resolve();
      return delivery.promise;
    });
    const old = expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    await started.promise;
    fixture.activate(b, "9007199254740993");
    const switchAccount = client.login({ userId: "account-b" });
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:mock-url");
    await switchAccount;
    fixture.activate(a, "9007199254740994");
    await client.login({ userId: "account-a" });
    expect(client.media.cachedDisplayUrl("picture")).toBeUndefined();
    delivery.resolve(new Response("old-session-bytes"));
    await old;
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 0 });
    fetch.mockResolvedValueOnce(new Response("new-session-bytes"));
    await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({
      pngBase64: Buffer.from("new-session-bytes").toString("base64"),
    });
    await fixture.release();
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 0 });
  });

  it("removes an old cache put that completes after the session is retired", async () => {
    const account = "deploy-a/app-a/account-a";
    const fixture = coreFixture(account);
    const { client } = fixture;
    await client.prepare({ userId: "account-a" });
    const started = Promise.withResolvers<void>();
    const disk = Promise.withResolvers<void>();
    const write = cache.put.bind(cache);
    vi.spyOn(cache, "put").mockImplementationOnce(async (key, response) => {
      started.resolve();
      await disk.promise;
      return write(key, response);
    });
    await client.media.copyableImage(copyTarget);
    await started.promise;
    await client.logout();
    fixture.activate(account, "9007199254740993");
    await client.prepare({ userId: "account-a" });
    disk.resolve();
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 0 });
    expect(cache.entries.size).toBe(0);
    await client.logout();
  });

  it("reads authorized original bytes above the display cap through 64 MiB without caching them", async () => {
    const fixture = coreFixture("deploy-a/app-a/account-a");
    fixture.reportSourceSize();
    const { client } = fixture;
    await client.prepare({ userId: "account-a" });
    const justOverDisplay = 32 * mebibyte + 1;
    const lastCopyByte = 64 * mebibyte;
    const fetch = vi.mocked(globalThis.fetch);
    const display = pictureStream(justOverDisplay, justOverDisplay);
    fetch.mockResolvedValueOnce(display.response);
    await expect(client.media.cacheRemoteMedia({ fileId: "picture" })).rejects.toMatchObject({ code: "resourceExhausted" });
    expect(display.bytesEmitted()).toBe(0);
    expect(display.cancel).toHaveBeenCalledOnce();
    for (const [size, declared] of [[justOverDisplay, justOverDisplay], [lastCopyByte, undefined]] as const) {
      const source = pictureStream(size, declared);
      fetch.mockResolvedValueOnce(source.response);
      await expect(client.media.copyableImage(copyTarget)).resolves.toMatchObject({
        pngBase64: Buffer.from(String(size)).toString("base64"),
      });
      expect(source.bytesEmitted()).toBe(size);
      expect(source.cancel).not.toHaveBeenCalled();
    }
    const oneOver = pictureStream(lastCopyByte + 1);
    fetch.mockResolvedValueOnce(oneOver.response);
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "resourceExhausted" });
    expect(oneOver.bytesEmitted()).toBe(lastCopyByte + 1);
    expect(oneOver.cancel).toHaveBeenCalledOnce();
    const oversizedHeader = pictureStream(lastCopyByte + 1, lastCopyByte + 1);
    fetch.mockResolvedValueOnce(oversizedHeader.response);
    await expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "resourceExhausted" });
    expect(oversizedHeader.bytesEmitted()).toBe(0);
    expect(oversizedHeader.cancel).toHaveBeenCalledOnce();
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 0 });
    await client.logout();
  });

  it("cancels the original response reader during a copy when the session retires", async () => {
    const fixture = coreFixture("deploy-a/app-a/account-a");
    const { client } = fixture;
    await client.prepare({ userId: "account-a" });
    const reading = Promise.withResolvers<void>();
    const cancel = vi.fn();
    let first = true;
    const response = new Response(new ReadableStream({
      pull(controller) {
        if (first) {
          first = false;
          controller.enqueue(new Uint8Array(mebibyte));
        } else {
          reading.resolve();
        }
      },
      cancel,
    }, { highWaterMark: 0 }));
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(response);
    const pending = expect(client.media.copyableImage(copyTarget)).rejects.toMatchObject({ code: "notConnected" });
    await reading.promise;
    await client.logout();
    await pending;
    expect(cancel).toHaveBeenCalledOnce();
    expect(await browserMediaCacheStats()).toMatchObject({ entryCount: 0 });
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
