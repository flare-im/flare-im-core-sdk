import type { ConnectTokenRefresher, NativeBridge, NativeCallDescriptor } from "../../contract";
import {
  wireDecodeResponse,
  wireEncodeRequest,
} from "../../generated/adapter/codec/wireCodec";
import {
  eventTypeForWebChannel,
  nativeEventFromCode,
} from "../../generated/adapter/module/DefaultEventsApi";
import { FlareSdkException } from "../../generated/bridge/flareSdkException";
import type { FlareWasmRuntime } from "../../generated/bridge/wasmNativeBridge";
import {
  createWasmIndexedDbStorageHost,
  type WasmStorageHostCallbacks,
} from "./idbWasmStorageHost";
import {
  drawCopyPicturePng, drawPictureVariants,
  type CopyPicturePngRequest, type PictureCanvasImage, type PictureCanvasRequest, type PictureCanvasResult,
} from "./media/pictureCanvas";
import type { CacheRemoteMediaRequest } from "../../generated/api/types";

type CopyPictureSourceRequest = {
  operation: "copySource";
  fileId: string;
  conversationId: string;
  messageSeq: string;
};
type PictureHostRequest = PictureCanvasRequest | CopyPictureSourceRequest | CopyPicturePngRequest;
type PictureHostResult = PictureCanvasResult | PictureCanvasImage | Uint8Array | null;
type CopyPictureReader = (request: CacheRemoteMediaRequest) => Promise<Uint8Array>;
import { webAppInfoFromBuild, withWebAppInfo, type WebAppInfo } from "../../lifecycle/appInfo";

/**
 * Loads the WASM core runtime. Injected by the host because asset resolution is
 * bundler-specific (e.g. Vite `import.meta.env.BASE_URL` + public dir layout), which
 * is an app/bundler concern, not reusable SDK infra.
 */
export type WasmRuntimeLoader = () => Promise<{ runtime: FlareWasmRuntime }>;

/**
 * Builds the storage host backing the WASM core's `setStorageHost` callbacks.
 * Defaults to IndexedDB; desktop hosts (Electron) inject a SQLite-backed host
 * (wa-sqlite + OPFS) so packaged PC apps persist to SQLite instead of IndexedDB.
 */
export type WasmStorageHostFactory = () => WasmStorageHostCallbacks | Promise<WasmStorageHostCallbacks>;

export interface WebProductionBridgeOptions {
  /** Host-injected WASM runtime loader. Required before the first real `invoke`. */
  loadRuntime?: WasmRuntimeLoader;
  /** Host-injected storage backend factory. Defaults to IndexedDB. */
  createStorageHost?: WasmStorageHostFactory;
  /** App identity for CONNECT; defaults to the build-time injected values. */
  appInfo?: WebAppInfo;
}

type EventEmitter = { emit(event: unknown): void };

type WasmEventEnvelope = {
  channel: string;
  payload: unknown;
};

/** The last `connection://status` phase the bridge saw; best-effort control traffic waits for online. */
type BrowserConnectionPhase = string;

function isBestEffortControlOperation(operation: string): boolean {
  return operation === "message.typing";
}

function isBackgroundBulkOperation(operation: string): boolean {
  return (
    operation === "view.timeline.load_older"
    || operation === "message.list"
    || operation === "conversation.mark_read"
    || operation.startsWith("sync.")
  );
}

const RUNTIME_SETTLE_GRACE_MS = 5_000;

export function invokeTimeoutMs(operation: string): number {
  if (operation === "capability.plugin_bundle_bridge") return 300_000;
  if (operation === "sdk.login") return 120_000;
  if (operation === "sdk.init") return 30_000;
  if (operation === "flare.media.copyable_image") return 60_000;
  if (
    operation === "message.send"
    || operation === "message.send_no_oss"
    // build_and_send 是发送的一步，与 send 同档。本地媒体只在本机落库「上传中」就返回，
    // 上传在引擎的会话任务里继续，不占这条链。
    || operation === "message.build_and_send"
    || operation.startsWith("message_builder.")
  ) {
    return 30_000;
  }
  if (operation === "sync.conversation_history_backfill") return 30_000;
  if (operation.startsWith("sync.") || operation === "conversation.open_timeline") return 8_000;
  if (operation === "conversation.update_draft") return 5_000;
  if (operation === "message.typing") return 1_500;
  return 12_000;
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

export function mapWasmEventForTesting(channel: string, payload: unknown): unknown {
  const eventType = eventTypeForWebChannel(channel);
  return eventType === undefined ? wireDecodeResponse(payload) : nativeEventFromCode(eventType, payload);
}

export function encodeWasmRequestForTesting(request: unknown): unknown {
  return wireEncodeRequest(request);
}

export function isBestEffortControlOperationForTesting(operation: string): boolean {
  return isBestEffortControlOperation(operation);
}

type WasmRuntimeWithHost = FlareWasmRuntime & {
  setEventCallback?: (cb: ((event: unknown) => void) | null) => void;
  /** Installs the persistence host; the runtime reads its methods by name and throws when one is missing. */
  setStorageHost?: (host: WasmStorageHostCallbacks) => void;
  /** Installs the browser codecs the core sends pictures through (thumbnail, compression); policy stays in the core. */
  setPictureTranscoder?: (drawer: (request: PictureHostRequest) => Promise<PictureHostResult>) => Promise<void>;
};

/** Browser production bridge: real WASM IMClient + WebSocket transport. */
export class WebProductionBridge implements NativeBridge {
  private runtime: WasmRuntimeWithHost | null = null;
  private runtimeLoading: Promise<WasmRuntimeWithHost> | null = null;
  private runtimeDisposal: Promise<void> | null = null;
  private readonly stalled = new Set<FlareSdkException>();
  private eventsApi: EventEmitter | null = null;
  private readCopyPicture?: CopyPictureReader;
  private lastPhase: BrowserConnectionPhase = "idle";
  private phaseRevision = 0;
  private bestEffortControlInFlight = new Set<string>();
  private backgroundAdmission = Promise.resolve();
  private readonly loadRuntime?: WasmRuntimeLoader;
  private readonly createStorageHost: WasmStorageHostFactory;
  private readonly appInfo: WebAppInfo;

  constructor(options: WebProductionBridgeOptions = {}) {
    this.loadRuntime = options.loadRuntime;
    this.createStorageHost = options.createStorageHost ?? createWasmIndexedDbStorageHost;
    this.appInfo = options.appInfo ?? webAppInfoFromBuild();
  }

  attachEventEmitter(api: EventEmitter): void {
    this.eventsApi = api;
  }

  attachCopyPictureReader(read: CopyPictureReader): void {
    this.readCopyPicture = read;
  }

  private async ensureRuntime(): Promise<WasmRuntimeWithHost> {
    if (this.runtime) {
      return this.runtime;
    }
    this.runtimeLoading ??= Promise.resolve()
      .then(() => this.initializeRuntime())
      .finally(() => { this.runtimeLoading = null; });
    return this.runtimeLoading;
  }

  private async initializeRuntime(): Promise<WasmRuntimeWithHost> {
    if (!this.loadRuntime) {
      throw new FlareSdkException(
        "wasm.loader_missing",
        "WebProductionBridge requires a WASM runtime loader. Pass { loadRuntime } when constructing it.",
      );
    }
    const loaded = await this.loadRuntime();
    const runtime = loaded.runtime as WasmRuntimeWithHost;
    const host = await this.createStorageHost();
    runtime.setStorageHost?.(host);
    await runtime.setPictureTranscoder?.(async (request) => {
      if (!("operation" in request)) return drawPictureVariants(request);
      if (request.operation === "copyPng") return drawCopyPicturePng(request);
      if (this.readCopyPicture) {
        const { fileId, conversationId, messageSeq } = request;
        return this.readCopyPicture({ fileId, conversationId, messageSeq });
      }
      throw new FlareSdkException("operation.not_supported", "media cache host is unavailable", "flare.media.copyable_image");
    });
    this.runtime = runtime;
    runtime.setEventCallback?.((raw: unknown) => {
      if (this.runtime === runtime) this.handleWasmEvent(raw);
    });
    return runtime;
  }

  private checkRuntimeAvailable(operation: string): void {
    const blocked = this.stalled.values().next().value;
    if (blocked) throw blocked;
    if (this.runtimeDisposal) {
      throw new FlareSdkException("wasm.disposed", "WASM runtime is being disposed", operation);
    }
  }

  private handleWasmEvent(raw: unknown): void {
    if (!this.eventsApi || typeof raw !== "object" || raw === null) {
      return;
    }
    const envelope = raw as WasmEventEnvelope;
    if (!envelope.channel) {
      return;
    }
    const mapped = mapWasmEventForTesting(envelope.channel, envelope.payload);
    if (mapped === undefined) {
      return;
    }
    this.captureConnectionState(mapped);
    this.eventsApi.emit(mapped);
  }

  private captureConnectionState(event: unknown): void {
    const record = asRecord(event);
    if (record.type === "connection" && record.event === "status" && typeof record.phase === "string") {
      this.updatePhase(record.phase);
    }
  }

  private updatePhase(phase: BrowserConnectionPhase): void {
    this.lastPhase = phase;
    this.phaseRevision += 1;
  }

  private hasUsableConnection(): boolean {
    return this.lastPhase === "online";
  }

  private async invokeRuntimeOperation<T>(
    runtime: WasmRuntimeWithHost,
    operation: string,
    request: unknown,
    cancellation?: Promise<void>,
  ): Promise<T> {
    const encodedRequest = request === undefined || typeof request === "string"
      ? request
      : wireEncodeRequest(request);
    const payload =
      encodedRequest === undefined
        ? "{}"
        : typeof encodedRequest === "string"
          ? encodedRequest
          : JSON.stringify(encodedRequest);
    const phaseRevision = this.phaseRevision;
    const decoded = wireDecodeResponse(await runtime.invoke(operation, payload, cancellation));
    if (this.runtime === runtime && !this.runtimeDisposal && phaseRevision === this.phaseRevision) {
      this.captureOperationPhase(operation, decoded);
    }
    if (operation === "sdk.is_connected" || operation === "sdk.session_active") {
      return (decoded === true) as T;
    }
    return decoded as T;
  }

  private async withInvokeTimeout<T>(operation: string, task: Promise<T>): Promise<T> {
    const timeoutMs = invokeTimeoutMs(operation);
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        task,
        new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            reject(new FlareSdkException(
              "wasm.invoke_timeout",
              `WASM operation ${operation} timed out after ${timeoutMs}ms`,
              operation,
              { timeoutMs: String(timeoutMs) },
            ));
          }, timeoutMs);
        }),
      ]);
    } finally {
      if (timer) {
        clearTimeout(timer);
      }
    }
  }

  private async invokeBestEffortControl<T>(operation: string, request?: unknown): Promise<T> {
    if (!this.hasUsableConnection() || this.bestEffortControlInFlight.has(operation)) {
      return undefined as T;
    }
    this.bestEffortControlInFlight.add(operation);
    try {
      this.checkRuntimeAvailable(operation);
      const runtime = await this.ensureRuntime();
      this.checkRuntimeAvailable(operation);
      return await this.invokeRuntimeOperation<T>(runtime, operation, request);
    } catch {
      return undefined as T;
    } finally {
      this.bestEffortControlInFlight.delete(operation);
    }
  }

  private captureOperationPhase(operation: string, decoded: unknown): void {
    switch (operation) {
      case "sdk.login":
        // Login returns once the session is up; status events refine it from here on.
        this.updatePhase("online");
        break;
      case "connection.get_status": {
        const phase = asRecord(decoded).phase;
        if (typeof phase === "string") this.updatePhase(phase);
        break;
      }
      case "sdk.logout":
      case "connection.disconnect":
        this.updatePhase("idle");
        break;
    }
  }

  /** Wait for acknowledged cancellation without replacing the user's session.
   * A timeout cannot prove a write did not commit; never replay the operation.
   * Lifecycle futures cannot be dropped while they own the Rust engine. If they
   * do not settle, fail subsequent requests explicitly until they finish.
   */
  private async awaitRuntimeSettledBounded(
    operation: string,
    settled: Promise<void>,
    cancel: () => void,
  ): Promise<void> {
    const wait = async (): Promise<boolean> => {
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        return await Promise.race([
          settled.then(() => true),
          new Promise<boolean>((resolve) => {
            timer = setTimeout(() => resolve(false), RUNTIME_SETTLE_GRACE_MS);
          }),
        ]);
      } finally { if (timer) clearTimeout(timer); }
    };
    if (await wait()) return;
    cancel();
    if (await wait()) return;
    const failure = new FlareSdkException(
      "wasm.recovery_pending",
      `WASM operation ${operation} has not acknowledged cancellation; session retained`,
      operation,
    );
    this.stalled.add(failure);
    console.error(failure.message);
    void settled.then(() => this.stalled.delete(failure));
  }

  private async withRecovery<T>(
    operation: string,
    run: (cancellation: Promise<void>) => Promise<T>,
  ): Promise<T> {
    let cancel!: () => void;
    const cancellation = new Promise<void>(resolve => { cancel = resolve; });
    const task = run(cancellation);
    // Also release the Rust listener when the invocation finished normally.
    const settled = task.then(cancel, cancel);
    try {
      return await this.withInvokeTimeout(operation, task);
    } finally {
      void this.awaitRuntimeSettledBounded(operation, settled, cancel);
    }
  }

  private disposeRuntime(runtime: WasmRuntimeWithHost): Promise<void> {
    this.runtimeDisposal ??= Promise.resolve().then(() => runtime.dispose?.()).finally(() => {
      runtime.setEventCallback?.(null);
      this.runtime = null;
      this.updatePhase("idle");
      this.runtimeDisposal = null;
    });
    return this.runtimeDisposal;
  }

  async invoke<T>(descriptor: NativeCallDescriptor, request?: unknown): Promise<T> {
    const operation = descriptor.operation;
    if (isBestEffortControlOperation(operation)) {
      return this.invokeBestEffortControl<T>(operation, request);
    }
    if (isBackgroundBulkOperation(operation)) {
      // Yield admission to interactive calls; release on start, regardless of completion.
      this.backgroundAdmission = this.backgroundAdmission.then(
        () => new Promise<void>(resolve => { setTimeout(resolve, 0); }),
      );
      await this.backgroundAdmission;
    }
    return this.invokeOperation<T>(operation, request);
  }

  private async invokeOperation<T>(operation: string, request?: unknown): Promise<T> {
    let loginRevision: number | undefined;
    try {
      this.checkRuntimeAvailable(operation);
      const runtime = await this.ensureRuntime();
      this.checkRuntimeAvailable(operation);
      if (operation === "sdk.create") return { handle: 1 } as T;
      if (operation === "event.subscribe") {
        return { id: 1 } as T;
      }
      if (operation === "event.unsubscribe" || operation === "event.unsubscribe_all") {
        return undefined as T;
      }
      if (operation === "sdk.dispose" || operation === "sdk.hard_reset") {
        await this.withRecovery(operation, () => this.disposeRuntime(runtime));
        return undefined as T;
      }
      if (operation === "sdk.complete_connect_token_refresh") {
        throw new FlareSdkException(
          "capabilityUnavailable",
          "the web runtime calls the connect token refresher directly",
          operation,
        );
      }

      if (operation === "sdk.login") {
        this.updatePhase("connecting");
        loginRevision = this.phaseRevision;
      }
      const runtimeRequest = operation === "sdk.init" ? withWebAppInfo(request, this.appInfo) : request;
      return await this.withRecovery(operation, cancellation =>
        this.invokeRuntimeOperation<T>(runtime, operation, runtimeRequest, cancellation)
      );
    } catch (error) {
      if (loginRevision === this.phaseRevision) this.updatePhase("idle");
      const structured = FlareSdkException.fromBindingError(error, operation);
      if (structured) throw structured;
      throw new FlareSdkException(
        "wasm.invoke_failed",
        error instanceof Error ? error.message : `${error}`,
        operation,
        { transport: "wasm-production" },
      );
    }
  }

  /**
   * The page's connect token refresher: after the gateway rejects a connection on authentication
   * the core calls it once and waits at most 20 seconds for the new token (null when none).
   */
  async setConnectTokenRefresher(refresher: ConnectTokenRefresher | null): Promise<void> {
    const operation = "sdk.set_connect_token_refresher";
    this.checkRuntimeAvailable(operation);
    const runtime = await this.ensureRuntime();
    this.checkRuntimeAvailable(operation);
    if (!runtime.setConnectTokenRefresher) {
      throw new FlareSdkException(
        "capabilityUnavailable",
        "this wasm runtime has no connect token refresher hook",
        operation,
      );
    }
    await this.withRecovery(operation, async () => {
      await runtime.setConnectTokenRefresher?.(refresher ?? undefined);
    });
  }
}
