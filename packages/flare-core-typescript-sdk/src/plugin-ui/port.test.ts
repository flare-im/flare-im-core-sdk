import { describe, expect, it, vi } from "vitest";
import type { CapabilitiesApi } from "../generated/api/modules/capabilities";
import { createPluginUiPort } from "./index";

describe("plugin UI port", () => {
  it("frames a page action with its plugin and page scope", async () => {
    const invokePluginAction = vi.fn().mockResolvedValue({ kind: "operation" });
    const port = createPluginUiPort({ invokePluginAction } as unknown as CapabilitiesApi);
    await expect(port.invokePageAction({
      pluginId: "example.poll",
      page: "details",
      actionId: "vote",
      platform: "web",
      userGesture: true,
      conversationId: "c1",
      data: { journal: { commandId: "rendered-command" } },
    })).resolves.toEqual({ kind: "operation" });
    expect(invokePluginAction).toHaveBeenCalledWith({ payload: {
      page: { pluginId: "example.poll", page: "details" },
      actionId: "vote",
      platform: "web",
      userGesture: true,
      conversationId: "c1",
      data: { journal: { commandId: "rendered-command" } },
    } });
  });

  it("requires the returned file reference instead of accepting an empty upload", async () => {
    const pluginFileUpload = vi.fn()
      .mockResolvedValueOnce({ fileId: "file-1" })
      .mockResolvedValueOnce({});
    const port = createPluginUiPort({ pluginFileUpload } as unknown as CapabilitiesApi);
    const request = {
      page: { pluginId: "example.poll", page: "details" },
      inputId: "attachment",
      platform: "tauri" as const,
      fileName: "fixture.txt",
      contentType: "text/plain",
      bytes: [65],
      commandId: "command-1",
    };
    await expect(port.uploadFile(request)).resolves.toEqual({ fileId: "file-1" });
    expect(pluginFileUpload).toHaveBeenCalledWith({ payload: request });
    await expect(port.uploadFile(request)).rejects.toMatchObject({ operation: "capability.plugin_file_upload" });
  });
});
