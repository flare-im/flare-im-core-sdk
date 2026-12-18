import { expect, it, vi } from "vitest";
import type { NativeBridge } from "../src/generated/contract/bridge_contract";
import * as web from "@flareim/core-sdk/web";
import * as mediaExports from "../src/media";
import { WebFlareImClient } from "@flareim/core-sdk/web";

it("exposes copyableImage while keeping source readers inside the bridge", () => {
  const bridge = new web.WebProductionBridge();
  const client = new WebFlareImClient(bridge);
  expect(client.media.copyableImage).toBeTypeOf("function");
  expect(client.media).not.toHaveProperty("readCopyImage");
  expect(bridge).not.toHaveProperty("attachCopyPictureReader");
  expect(web).not.toHaveProperty("BrowserMediaSession");
  expect(mediaExports).not.toHaveProperty("BrowserMediaSession");
});

it("plans attachments and prepares the selected quoted image through media dispatch", async () => {
  const candidate = { name: "image.png", sizeBytes: 128, headerBase64: "iVBORw==", source: "paste" } as const;
  const plan = {
    album: [0],
    messages: [],
    rejected: [{ index: 9, reasonCode: "flare.media.attachment_count_exceeded", limit: 9 }],
  };
  const image = { pngBase64: "iVBORw==", width: 2, height: 3 };
  const invoke = vi.fn().mockResolvedValueOnce(plan).mockResolvedValueOnce(image);
  const { media } = new WebFlareImClient({ invoke } as unknown as NativeBridge);
  expect(await media.planAttachments({ candidates: [candidate] })).toEqual(plan);
  expect(invoke.mock.calls[0]).toEqual([
    expect.objectContaining({ operation: "flare.media.plan_attachments" }),
    { candidates: [candidate] },
  ]);
  expect(await media.copyableImage({ messageId: "quote", imageIndex: 1, quoted: true })).toEqual(image);
  expect(invoke.mock.calls[1]).toEqual([
    expect.objectContaining({ operation: "flare.media.copyable_image" }),
    { messageId: "quote", imageIndex: 1, quoted: true },
  ]);
});
