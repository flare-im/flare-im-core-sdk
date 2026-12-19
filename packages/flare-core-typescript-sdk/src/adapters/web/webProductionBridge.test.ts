import { describe, expect, it, vi } from "vitest";

import { WebProductionBridge, invokeTimeoutMs } from "./webProductionBridge";

describe("invokeTimeoutMs 发送路径超时", () => {
  it("send 路径的消息构建 message_builder.* 与发送同档 30s，不落 12s 默认死线", () => {
    // 线上缺陷：巨型会话历史回填占住单槽时，message_builder.dispatch(dispatchTypedBuild)
    // 12s 就被误判超时；它是发送路径的一部分，应与 message.send 同档。
    expect(invokeTimeoutMs("message_builder.dispatch")).toBe(30_000);
    expect(invokeTimeoutMs("message_builder.create_text")).toBe(30_000);
    expect(invokeTimeoutMs("message.send")).toBe(30_000);
    expect(invokeTimeoutMs("message.build_and_send")).toBe(30_000);
  });

  it("其它操作超时不受影响", () => {
    expect(invokeTimeoutMs("sdk.init")).toBe(30_000);
    expect(invokeTimeoutMs("message.typing")).toBe(1_500);
    expect(invokeTimeoutMs("conversation.update_draft")).toBe(5_000);
    expect(invokeTimeoutMs("sync.messages")).toBe(8_000);
    expect(invokeTimeoutMs("conversation.list")).toBe(12_000); // default 不变
    expect(invokeTimeoutMs("ext.app.init")).toBe(12_000); // 未配置时走默认 12s
  });

  it("按 operationTimeouts 通用扩展表覆盖指定操作超时，未命中与非法值回退默认", () => {
    const overrides = {
      "ext.app.init": 30_000,
      "ext.zero": 0,
      "ext.negative": -5_000,
      "ext.nan": Number.NaN,
      "ext.inf": Number.POSITIVE_INFINITY,
      "ext.neg_inf": Number.NEGATIVE_INFINITY,
      "sdk.init": 0,
    };
    expect(invokeTimeoutMs("ext.app.init", overrides)).toBe(30_000);
    // 未命中操作保持默认不变
    expect(invokeTimeoutMs("conversation.list", overrides)).toBe(12_000);
    expect(invokeTimeoutMs("message.typing", overrides)).toBe(1_500);
    // 非正数与非有限数忽略并回退各自默认超时
    expect(invokeTimeoutMs("ext.zero", overrides)).toBe(12_000);
    expect(invokeTimeoutMs("ext.negative", overrides)).toBe(12_000);
    expect(invokeTimeoutMs("ext.nan", overrides)).toBe(12_000);
    expect(invokeTimeoutMs("ext.inf", overrides)).toBe(12_000);
    expect(invokeTimeoutMs("ext.neg_inf", overrides)).toBe(12_000);
    expect(invokeTimeoutMs("sdk.init", overrides)).toBe(30_000);
    expect(invokeTimeoutMs("toString", overrides)).toBe(12_000);
  });
});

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

describe("WebProductionBridge session recovery", () => {
  it("cancels only the timed-out operation and preserves concurrent work and the runtime", async () => {
    vi.useFakeTimers();
    const cancelled = vi.fn();
    let finish!: (value: object) => void;
    let loggedIn = false;
    const runtime = {
      invoke: vi.fn(async (op: string, _request: string, cancellation: Promise<void>) => {
        if (op === "sdk.login") { loggedIn = true; return "null"; }
        if (op === "conversation.update_draft") {
          await cancellation;
          cancelled();
          throw new Error("cancelled");
        }
        if (op === "message.get") return new Promise<object>(resolve => { finish = resolve; });
        if (!loggedIn) throw new Error("NOT_CONNECTED");
        return { messages: [] };
      }),
      cancelPendingInvocations: vi.fn(),
      dispose: vi.fn(), setEventCallback: vi.fn(), setStorageHost: vi.fn(),
    };
    const loadRuntime = vi.fn(async () => ({ runtime: runtime as never }));
    const bridge = new WebProductionBridge({ loadRuntime, createStorageHost: () => storageHostStub() as never });
    try {
      await bridge.invoke({ operation: "sdk.login" } as never, {});
      const stuck = bridge.invoke({ operation: "conversation.update_draft" } as never, {}).catch(e => e.code);
      const independent = bridge.invoke({ operation: "message.get" } as never, {});
      await vi.advanceTimersByTimeAsync(5_001);
      expect(await stuck).toBe("wasm.invoke_timeout");
      expect(cancelled).not.toHaveBeenCalled();
      const search = bridge.invoke({ operation: "message.search_by_query" } as never, {});
      await expect(search).resolves.toEqual({ messages: [] });
      await vi.advanceTimersByTimeAsync(5_001);
      expect(cancelled).toHaveBeenCalledTimes(1);
      finish({ message: true });
      await expect(independent).resolves.toEqual({ message: true });
      expect(loadRuntime).toHaveBeenCalledTimes(1);
      expect(runtime.dispose).not.toHaveBeenCalled();
      expect(runtime.cancelPendingInvocations).not.toHaveBeenCalled();
    } finally { vi.useRealTimers(); }
  });

  it("installs the storage host as one object whose methods the runtime reads by name", async () => {
    const host = storageHostStub();
    const saveMessage = vi.spyOn(host, "saveMessage");
    const runtime = {
      invoke: vi.fn(async () => null),
      setEventCallback: vi.fn(),
      setStorageHost: vi.fn<(storage: typeof host) => void>(),
    };
    const bridge = new WebProductionBridge({ loadRuntime: async () => ({ runtime: runtime as never }), createStorageHost: () => host as never });
    await bridge.invoke({ operation: "sdk.login" } as never, {});
    expect(runtime.setStorageHost).toHaveBeenCalledTimes(1);
    const [installed] = runtime.setStorageHost.mock.calls[0];
    expect(installed.loadSnapshot).toBeTypeOf("function");
    expect(Reflect.get(installed, "cacheSentPicture")).toBeTypeOf("function");
    expect(Reflect.get(installed, "invalidateMediaCache")).toBeTypeOf("function");
    await installed.saveMessage();
    expect(saveMessage.mock.contexts).toEqual([host]);
  });

  it("gives the core the browser's picture codecs before the first call", async () => {
    const runtime = {
      invoke: vi.fn(async () => null),
      setEventCallback: vi.fn(),
      setStorageHost: vi.fn(),
      setPictureTranscoder: vi.fn(async () => undefined),
    };
    const bridge = new WebProductionBridge({ loadRuntime: async () => ({ runtime: runtime as never }), createStorageHost: () => storageHostStub() as never });
    await bridge.invoke({ operation: "sdk.login" } as never, {});
    expect(runtime.setPictureTranscoder).toHaveBeenCalledTimes(1);
    const [drawer] = runtime.setPictureTranscoder.mock.calls[0] as unknown as [(request: unknown) => Promise<unknown>];
    // Node has no canvas: the drawer answers null and the core sends the picture as picked.
    await expect(drawer({ bytes: new Uint8Array([0xff, 0xd8]), mimeType: "image/jpeg", sampleEdge: 32 })).resolves.toBeNull();
    expect(runtime.invoke.mock.invocationCallOrder[0]).toBeGreaterThan(runtime.setPictureTranscoder.mock.invocationCallOrder[0]);
  });

  it("does not turn an authoritative false into true from cached ready state", async () => {
    const runtime = { invoke: async (op: string) => op === "sdk.login" ? null : false };
    const bridge = new WebProductionBridge({ loadRuntime: async () => ({ runtime: runtime as never }), createStorageHost: () => storageHostStub() as never });
    await bridge.invoke({ operation: "sdk.login" } as never, {});
    await expect(bridge.invoke({ operation: "sdk.session_active" } as never)).resolves.toBe(false);
    await expect(bridge.invoke({ operation: "sdk.is_connected" } as never)).resolves.toBe(false);
  });

  it("blocks without replacing a lifecycle that cannot acknowledge cancellation, then recovers when it settles", async () => {
    vi.useFakeTimers();
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    let finish!: (v: string) => void;
    const runtime = {
      invoke: vi.fn(async (op: string) => op === "sdk.connect" ? new Promise<string>(r => { finish = r; }) : { messages: [] }),
      cancelPendingInvocations: vi.fn(() => false),
    };
    const loader = vi.fn(async () => ({ runtime: runtime as never }));
    const bridge = new WebProductionBridge({ loadRuntime: loader, createStorageHost: () => storageHostStub() as never });
    try {
      const pending = bridge.invoke({ operation: "sdk.connect" } as never).catch(e => e.code);
      await vi.advanceTimersByTimeAsync(22_001);
      expect(await pending).toBe("wasm.invoke_timeout");
      await expect(bridge.invoke({ operation: "message.search_by_query" } as never)).rejects.toMatchObject({ code: "wasm.recovery_pending" });
      expect(loader).toHaveBeenCalledTimes(1);
      finish("null");
      await vi.advanceTimersByTimeAsync(1);
      await expect(bridge.invoke({ operation: "message.search_by_query" } as never)).resolves.toEqual({ messages: [] });
    } finally { log.mockRestore(); vi.useRealTimers(); }
  });

  it("applies WebProductionBridgeOptions.operationTimeouts to matching operations without altering defaults", async () => {
    vi.useFakeTimers();
    let finishExtInit!: (value: object) => void;
    const runtime = {
      invoke: vi.fn(async (op: string, _request: string, cancellation: Promise<void>) => {
        if (op === "ext.app.init") {
          return new Promise<object>((resolve, reject) => {
            finishExtInit = resolve;
            void cancellation.then(() => reject(new Error("cancelled")));
          });
        }
        if (op === "ext.other.read") {
          await cancellation;
          throw new Error("cancelled");
        }
        return {};
      }),
      cancelPendingInvocations: vi.fn(),
      dispose: vi.fn(),
      setEventCallback: vi.fn(),
      setStorageHost: vi.fn(),
    };
    const bridge = new WebProductionBridge({
      loadRuntime: async () => ({ runtime: runtime as never }),
      createStorageHost: () => storageHostStub() as never,
      operationTimeouts: {
        "ext.app.init": 30_000,
        "ext.other.read": -1,
      },
    });
    try {
      const slowInit = bridge.invoke({ operation: "ext.app.init" } as never, {});
      const unmatched = bridge.invoke({ operation: "ext.other.read" } as never, {}).catch((e: { code?: string }) => e.code);

      // Past default 12s: unmatched (invalid override -> fallback 12s) times out, configured ext.app.init stays alive.
      await vi.advanceTimersByTimeAsync(12_001);
      expect(await unmatched).toBe("wasm.invoke_timeout");

      // Resolves at 15s (within 30s override).
      await vi.advanceTimersByTimeAsync(3_000);
      finishExtInit({ ready: true });
      await expect(slowInit).resolves.toEqual({ ready: true });
    } finally {
      vi.useRealTimers();
    }
  });
});
