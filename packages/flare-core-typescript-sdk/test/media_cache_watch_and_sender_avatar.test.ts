import { readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import type { NativeBridge } from "../src/generated/contract/bridge_contract";
import { WebFlareImClient } from "@flareim/core-sdk/web";
import { messageFromJson, messageToWireMap } from "../src/generated/adapter/codec/wireCodec";

it("A4 routes watchCache, waitCacheCommit and closeCacheWatch with full u64 strings", async () => {
  const snapshot = {
    subscriptionId: "sub-1",
    sessionGeneration: "18446744073709551615",
    mediaKey: "https://im.example.com/public/avatar.png",
    revision: "18446744073709551614",
    entry: {
      fileId: "https://im.example.com/public/avatar.png",
      localPath: "/cache/image/ab/avatar.png",
      mimeType: "image/png",
      sizeBytes: 128,
      updatedAtMs: 1_700_000_000_000,
    },
  };
  const invoke = vi
    .fn()
    .mockResolvedValueOnce(snapshot)
    .mockResolvedValueOnce({ snapshot })
    .mockResolvedValueOnce({ closed: true });
  const { media } = new WebFlareImClient({ invoke } as unknown as NativeBridge);

  expect(await media.watchCache({ url: snapshot.mediaKey })).toEqual(snapshot);
  expect(invoke.mock.calls[0]).toEqual([
    expect.objectContaining({ operation: "media.watch_cache" }),
    { url: snapshot.mediaKey },
  ]);

  expect(
    await media.waitCacheCommit({ subscriptionId: "sub-1", afterRevision: "18446744073709551613" }),
  ).toEqual({ snapshot });
  expect(invoke.mock.calls[1]).toEqual([
    expect.objectContaining({ operation: "media.wait_cache_commit" }),
    { subscriptionId: "sub-1", afterRevision: "18446744073709551613" },
  ]);

  expect(await media.closeCacheWatch({ subscriptionId: "sub-1" })).toEqual({ closed: true });
  expect(invoke.mock.calls[2]).toEqual([
    expect.objectContaining({ operation: "media.close_cache_watch" }),
    { subscriptionId: "sub-1" },
  ]);
});

it("P5 decodes and encodes optional senderAvatarLocalPath on Message", () => {
  const raw = JSON.parse(
    readFileSync(
      new URL("../../../sdk-spec/golden/responses/build_thread_reply_message.json", import.meta.url),
      "utf8",
    ),
  );
  const base = { ...raw, sender: { kind: "unnamed", entity: "person", idTail: "me" } };

  const withLocal = messageFromJson({
    ...base,
    senderAvatar: "https://im.example.com/public/u1.png",
    senderAvatarLocalPath: "/cache/image/ab/u1.png",
  });
  expect(withLocal.senderAvatarLocalPath).toBe("/cache/image/ab/u1.png");
  expect(messageToWireMap(withLocal).senderAvatarLocalPath).toBe("/cache/image/ab/u1.png");

  const withoutLocal = messageFromJson(base);
  expect(withoutLocal.senderAvatarLocalPath).toBeUndefined();
  expect(messageToWireMap(withoutLocal)).not.toHaveProperty("senderAvatarLocalPath");
});
