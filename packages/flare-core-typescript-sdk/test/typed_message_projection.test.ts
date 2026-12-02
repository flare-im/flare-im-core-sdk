import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import { DefaultConversationsApi } from "../src/generated/adapter/module/DefaultConversationsApi";
import { DefaultMessagesApi } from "../src/generated/adapter/module/DefaultMessagesApi";
import { DefaultMediaApi } from "../src/generated/adapter/module/DefaultMediaApi";
import { FfiNativeBridge } from "../src/generated/bridge/ffiNativeBridge";
import { NativeCallMap } from "../src/generated/contract/bridge_contract";
import { ffiContractVersion } from "../src/generated/contract/sdk_contract";
import { SendConfirmationState } from "../src/generated/model";

describe("typed Core projections", () => {
  it("decodes canonical cache stats and rejects an absent typed count", async () => {
    const stats = JSON.parse(readFileSync(new URL("../../../sdk-spec/golden/responses/media_cache_stats.json", import.meta.url), "utf8"));
    const invoke = vi.fn()
      .mockResolvedValueOnce(stats)
      .mockResolvedValueOnce({ ...stats, totalBytes: undefined });
    const api = new DefaultMediaApi({ invoke });
    await expect(api.getMediaCacheStats()).resolves.toEqual(stats);
    expect(invoke).toHaveBeenCalledWith(NativeCallMap.mediaCacheStats, undefined);
    await expect(api.getMediaCacheStats()).rejects.toMatchObject({ operation: "wire.decode" });
  });

  it("rejects cache stats outside the JavaScript safe integer interval after JSON decoding", async () => {
    const golden = JSON.parse(readFileSync(new URL("../../../sdk-spec/golden/responses/media_cache_stats.json", import.meta.url), "utf8"));
    const stats = { ...golden, maxBytes: Number.MAX_SAFE_INTEGER };
    const invoke = vi.fn()
      .mockResolvedValueOnce(JSON.stringify({ version: ffiContractVersion }))
      .mockResolvedValueOnce(JSON.stringify(stats))
      .mockResolvedValueOnce(JSON.stringify({ ...stats, maxBytes: Number.MAX_SAFE_INTEGER + 1 }))
      .mockResolvedValueOnce(JSON.stringify({ ...stats, totalBytes: Number.MIN_SAFE_INTEGER - 1 }));
    const api = new DefaultMediaApi(new FfiNativeBridge({ invoke }));

    await expect(api.getMediaCacheStats()).resolves.toEqual(stats);
    for (const field of ["maxBytes", "totalBytes"]) {
      await expect(api.getMediaCacheStats()).rejects.toMatchObject({
        code: "invalidParameter",
        operation: "wire.decode",
        message: `MediaCacheStats.${field} must be an exact integer`,
      });
    }
  });

  it("sends a member reference and decodes the optional local snapshot", async () => {
    const freshness = { localVersion: 20, lastSyncedAt: 1700000000000, firstSyncComplete: true };
    const invoke = vi.fn()
      .mockResolvedValueOnce({
        member: {
          userId: "peer-1",
          roles: [],
          muted: false,
          pinned: false,
          attributes: { custom_key: "kept" },
          joinedAt: 7,
          nickname: "Peer",
          name: { kind: "named", text: "Peer", source: "memberNickname" },
        },
        freshness,
      })
      .mockResolvedValueOnce({ member: null, freshness });
    const api = new DefaultConversationsApi({ invoke });
    const request = { conversationId: "chat-1", user: { userId: "peer-1" } };

    await expect(api.getConversationMember(request)).resolves.toMatchObject({
      member: { userId: "peer-1", attributes: { custom_key: "kept" } },
      freshness,
    });
    expect(invoke).toHaveBeenCalledWith(NativeCallMap.conversationMember, request);
    await expect(api.getConversationMember(request)).resolves.toEqual({ freshness });
  });

  it("preserves the checkpoint across list, unread and missing lookup responses", async () => {
    const freshness = { localVersion: Number.MAX_SAFE_INTEGER, lastSyncedAt: 1700000000000, firstSyncComplete: true };
    const invoke = vi.fn()
      .mockResolvedValueOnce({ message: null, freshness })
      .mockResolvedValueOnce({ conversation: null, freshness })
      .mockResolvedValueOnce({ conversations: [], freshness })
      .mockResolvedValueOnce({ messages: [], freshness })
      .mockResolvedValueOnce({ totalUnread: 8, freshness });
    const messages = new DefaultMessagesApi({ invoke });
    const conversations = new DefaultConversationsApi({ invoke });
    await expect(messages.getMessage({ messageId: "missing" })).resolves.toEqual({ freshness });
    await expect(conversations.getConversation({ conversationId: "missing" })).resolves.toEqual({ freshness });
    await expect(conversations.listConversations()).resolves.toEqual({ conversations: [], freshness });
    await expect(messages.searchMessagesByQuery({ keyword: "missing" })).resolves.toEqual({ messages: [], freshness });
    await expect(conversations.getTotalUnread()).resolves.toEqual({ totalUnread: 8, freshness });
  });

  it("decodes either terminal outcome and refuses an unsafe JavaScript sequence", async () => {
    const persisted = { state: SendConfirmationState.Persisted, serverId: "msg-1", conversationSeq: Number.MAX_SAFE_INTEGER };
    const failed = { state: SendConfirmationState.Failed, reason: "terminal failure" };
    const unsafe = JSON.parse(readFileSync(new URL("../../../sdk-spec/golden/responses/message_await_confirmation.json", import.meta.url), "utf8"));
    const invoke = vi.fn()
      .mockResolvedValueOnce(persisted)
      .mockResolvedValueOnce(failed)
      .mockResolvedValueOnce(unsafe);
    const api = new DefaultMessagesApi({ invoke });
    const request = { conversationId: "chat-1", senderId: "me", clientMsgId: "local-1", timeoutMs: 1000 };

    await expect(api.awaitMessageConfirmation(request)).resolves.toEqual(persisted);
    expect(invoke).toHaveBeenCalledWith(NativeCallMap.messageAwaitConfirmation, request);
    await expect(api.awaitMessageConfirmation(request)).resolves.toEqual(failed);
    await expect(api.awaitMessageConfirmation(request)).rejects.toMatchObject({
      code: "invalidParameter",
      operation: "wire.decode",
      message: "SendConfirmation.conversationSeq must be a safe unsigned integer",
    });
  });
});
