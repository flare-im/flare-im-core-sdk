import { describe, expect, it, vi } from "vitest";

import { WebProductionBridge } from "./webProductionBridge";

function storageHostStub() {
  return {
    loadSnapshot: async () => "{}",
    saveMessage: async () => {},
    saveConversation: async () => {},
    saveCursor: async () => {},
    commitOutgoing: async () => {},
    savePendingSend: async () => {},
    deleteMessage: async () => {},
    deleteConversation: async () => {},
    deletePendingSend: async () => {},
  };
}

describe("Web invoke admission", () => {
  it.each([
    ["flow", ["capability.plugin_page", "capability.plugin_bundle_open", "capability.plugin_bundle_bridge"]],
    ["reauthentication", ["im.user.pin_reauth_destinations", "plugin.capability_complete"]],
    ["protected viewer", ["plugin.protected_file_read", "plugin.capability_complete"]],
  ])("settles %s through nested calls while the caller waits", async (_, operations) => {
    const started: string[] = [];
    let finish!: (value: boolean) => void;
    const bridge = new WebProductionBridge({
      loadRuntime: async () => ({ runtime: {
        async invoke(operation: string, raw: string) {
          started.push(operation);
          if (JSON.parse(raw).start) return new Promise<boolean>(resolve => { finish = resolve; });
          if (operation === operations.at(-1)) finish(true);
          return null;
        },
      } as never }),
      createStorageHost: storageHostStub,
    });
    const invoke = (operation: string, request?: object) => bridge.invoke({ operation } as never, request);
    const waiting = invoke("capability.plugin_bundle_bridge", { start: true });
    await vi.waitFor(() => expect(started).toEqual(["capability.plugin_bundle_bridge"]));
    try {
      for (const operation of operations) {
        const nested = invoke(operation);
        await vi.waitFor(() => expect(started.at(-1)).toBe(operation));
        await nested;
      }
      await expect(waiting).resolves.toBe(true);
    } finally {
      finish(false);
      await waiting;
    }
  });

  it("admits interactive work ahead of queued background reads while a background call waits", async () => {
    const started: string[] = [];
    let release!: () => void;
    const backgroundWait = new Promise<void>(resolve => { release = resolve; });
    const loadRuntime = vi.fn(async () => ({ runtime: {
      async invoke(op: string) {
        started.push(op);
        if (op === "view.timeline.load_older") await backgroundWait;
        return true;
      },
    } as never }));
    const bridge = new WebProductionBridge({ loadRuntime, createStorageHost: storageHostStub });
    const invoke = (operation: string) => bridge.invoke({ operation } as never);

    const waiting = invoke("view.timeline.load_older");
    await vi.waitFor(() => expect(started).toEqual(["view.timeline.load_older"]));
    const mark = invoke("conversation.mark_read");
    const sync = invoke("sync.messages");
    const send = invoke("message.send");
    const recall = invoke("message.recall");
    try {
      await vi.waitFor(() => expect(started).toEqual([
        "view.timeline.load_older",
        "message.send",
        "message.recall",
        "conversation.mark_read",
        "sync.messages",
      ]));
      await expect(send).resolves.toBe(true);
      expect(loadRuntime).toHaveBeenCalledTimes(1);
    } finally {
      release();
      await Promise.allSettled([waiting, mark, sync, send, recall]);
    }
  });

  it("shares runtime and storage initialization across simultaneous calls", async () => {
    const setStorageHost = vi.fn();
    const setEventCallback = vi.fn();
    const loadRuntime = vi.fn(async () => ({ runtime: {
      invoke: async () => true, setStorageHost, setEventCallback,
    } as never }));
    const createStorageHost = vi.fn(storageHostStub);
    const bridge = new WebProductionBridge({ loadRuntime, createStorageHost });
    const call = { operation: "message.get" } as never;
    await expect(Promise.all([bridge.invoke(call), bridge.invoke(call)])).resolves.toEqual([true, true]);
    expect(loadRuntime).toHaveBeenCalledTimes(1);
    expect(createStorageHost).toHaveBeenCalledTimes(1);
    expect(setStorageHost).toHaveBeenCalledTimes(1);
    expect(setEventCallback).toHaveBeenCalledTimes(1);
  });
});
