import { readFileSync } from "node:fs";
import { expect, it, vi } from "vitest";
import { DefaultMessagesApi } from "../src/generated/adapter/module/DefaultMessagesApi";
import { messageFromJson } from "../src/generated/adapter/codec/wireCodec";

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
