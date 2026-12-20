import { readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import { DefaultMessagesApi } from "../src/generated/adapter/module/DefaultMessagesApi";
import { messageFromJson, messageToWireMap } from "../src/generated/adapter/codec/wireCodec";
import { ContentVisibility, MessageRetentionLifecycle } from "../src/generated/model";

it("C127 sends the selected retention policy to Core", async () => {
  const raw = JSON.parse(readFileSync(new URL("../../../sdk-spec/golden/responses/build_thread_reply_message.json", import.meta.url), "utf8"));
  const message = messageFromJson({ ...raw, sender: { kind: "unnamed", entity: "person", idTail: "me" } });
  const invoke = vi.fn().mockRejectedValue(new Error("offline"));
  const api = new DefaultMessagesApi({ invoke });
  await expect(api.sendMessage({ message: { ...message, retentionPolicy: "afterRead" } })).rejects.toThrow();
  expect(invoke.mock.calls[0][1].message.retentionPolicy).toBe("afterRead");
});

it("C126/C128 returns one image and then the empty terminal state", async () => {
  const opened = { imageBase64: "AQ==", firstTriggeredAt: 100, expireAt: 200, remainingMs: 100, expired: false };
  const expired = { expired: true, remainingMs: 0 };
  const invoke = vi.fn().mockResolvedValueOnce(opened).mockResolvedValueOnce(expired);
  const api = new DefaultMessagesApi({ invoke });
  const request = { messageId: "m" };
  await expect(api.markMessageReadAndBurn(request)).resolves.toEqual(opened);
  await expect(api.markMessageReadAndBurn(request)).resolves.toEqual(expired);
});

it("B-03 decodes retentionPolicy and retentionState for burn-after-read text and view-once image", () => {
  const raw = JSON.parse(readFileSync(new URL("../../../sdk-spec/golden/responses/build_thread_reply_message.json", import.meta.url), "utf8"));
  const base = { ...raw, sender: { kind: "unnamed", entity: "person", idTail: "me" } };

  const burnAfterRead = messageFromJson({
    ...base,
    content: undefined,
    textPreview: "",
    retentionPolicy: "afterRead",
    retentionState: {
      lifecycle: "scheduled",
      contentVisibility: "hidden",
      firstTriggeredAt: 1_700_000_001_000,
      expireAt: 1_700_000_031_000,
    },
  });
  expect(burnAfterRead.retentionPolicy).toBe("afterRead");
  expect(burnAfterRead.retentionState).toEqual({
    lifecycle: MessageRetentionLifecycle.Scheduled,
    contentVisibility: ContentVisibility.Hidden,
    firstTriggeredAt: 1_700_000_001_000,
    expireAt: 1_700_000_031_000,
  });

  const viewOnceImage = messageFromJson({
    ...base,
    messageType: 2,
    content: undefined,
    textPreview: "",
    retentionPolicy: "afterRead",
    retentionState: {
      lifecycle: "active",
      contentVisibility: "hidden",
    },
  });
  expect(viewOnceImage.retentionPolicy).toBe("afterRead");
  expect(viewOnceImage.retentionState).toEqual({
    lifecycle: MessageRetentionLifecycle.Active,
    contentVisibility: ContentVisibility.Hidden,
  });

  const expiredMessage = messageFromJson({
    ...base,
    content: undefined,
    textPreview: "",
    retentionPolicy: "afterRead",
    retentionState: {
      lifecycle: "expired",
      contentVisibility: "redacted",
      expiredAt: 1_700_000_032_000,
    },
  });
  expect(expiredMessage.retentionState).toEqual({
    lifecycle: MessageRetentionLifecycle.Expired,
    contentVisibility: ContentVisibility.Redacted,
    expiredAt: 1_700_000_032_000,
  });

  expect(messageToWireMap(viewOnceImage).retentionPolicy).toBe("afterRead");
  expect(() =>
    messageFromJson({
      ...base,
      retentionState: { lifecycle: "unknown_state", contentVisibility: "hidden" },
    }),
  ).toThrow();
});
