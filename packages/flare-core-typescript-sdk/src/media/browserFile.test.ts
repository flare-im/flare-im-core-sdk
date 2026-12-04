import { afterEach, describe, expect, it, vi } from "vitest";
import type { Message } from "../generated/model";
import { buildBrowserFileMessage, MAX_BROWSER_FILE_BYTES, releaseBrowserFileMessageContent } from "./index";

afterEach(() => vi.restoreAllMocks());

describe("browser file message source", () => {
  it("builds a file message from a 10 GiB source using metadata only, then releases it", async () => {
    const url = "blob:https://chat.example/large-file";
    const create = vi.spyOn(URL, "createObjectURL").mockReturnValue(url);
    const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const arrayBuffer = vi.fn();
    const file = { name: "large.bin", type: "", size: MAX_BROWSER_FILE_BYTES, arrayBuffer } as unknown as File;
    const buildFile = vi.fn(async () => ({
      clientMsgId: "m1",
      content: { contentType: "file", data: { fileId: url, url: "", fileName: "", fileSize: 0 } },
      localState: { pendingUploads: [{ kind: "blob", value: url }] },
    }) as unknown as Message);

    const message = await buildBrowserFileMessage({ buildFile }, "c1", file, "  原始文件  ");

    expect(buildFile).toHaveBeenCalledWith({ conversationId: "c1", source: { kind: "blob", value: url } });
    expect(message.content).toEqual({
      contentType: "file",
      data: {
        fileId: url, url, fileName: "large.bin", fileSize: MAX_BROWSER_FILE_BYTES,
        mimeType: "application/octet-stream", description: "原始文件",
      },
    });
    expect(message.localState).toEqual({ pendingUploads: [{ kind: "blob", value: url }] });
    expect(create).toHaveBeenCalledWith(file);
    expect(arrayBuffer).not.toHaveBeenCalled();
    releaseBrowserFileMessageContent(message.content);
    releaseBrowserFileMessageContent(message.content);
    expect(revoke).toHaveBeenCalledExactlyOnceWith(url);
  });

  it("releases the source when the build fails", async () => {
    const url = "blob:https://chat.example/failed";
    vi.spyOn(URL, "createObjectURL").mockReturnValue(url);
    const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    const file = { name: "a.bin", type: "", size: 1 } as File;
    const buildFile = vi.fn(async () => { throw new Error("not connected"); });

    await expect(buildBrowserFileMessage({ buildFile }, "c1", file)).rejects.toThrow("not connected");
    expect(revoke).toHaveBeenCalledExactlyOnceWith(url);
  });

  it("rejects an attachment above 10 GiB before creating a source", async () => {
    const create = vi.spyOn(URL, "createObjectURL");
    const buildFile = vi.fn();
    await expect(buildBrowserFileMessage({ buildFile }, "c1", { size: MAX_BROWSER_FILE_BYTES + 1 } as File))
      .rejects.toThrow(RangeError);
    expect(create).not.toHaveBeenCalled();
    expect(buildFile).not.toHaveBeenCalled();
  });
});
