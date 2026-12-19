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
import { DefaultMediaApi } from "../../generated/adapter/module/DefaultMediaApi";
import type { FlareWasmRuntime } from "../../generated/bridge/wasmNativeBridge";
import {
  createWasmIndexedDbStorageHost,
  type WasmStorageHostCallbacks,
} from "./idbWasmStorageHost";
import {
  drawCopyPicturePng, drawPictureVariants,
  type CopyPicturePngRequest, type PictureCanvasImage, type PictureCanvasRequest, type PictureCanvasResult,
} from "./media/pictureCanvas";
import { cacheBrowserMediaBlob } from "./media/browserMediaCache";
import { browserMediaScopeProviders } from "./media/browserMediaScopeProvider";
import { BrowserMediaSession, copyImageOperation, copySessionUnavailable, type CopyPictureSourceRequest } from "./media/browserMediaSession";
import { webAppInfoFromBuild, withWebAppInfo, type WebAppInfo } from "../../lifecycle/appInfo";

type PictureHostRequest = PictureCanvasRequest | CopyPictureSourceRequest | CopyPicturePngRequest;
type PictureHostResult = PictureCanvasResult | PictureCanvasImage | Uint8Array | null;

const coreAccountOpenOperations = new Set(["sdk.prepare", "sdk.login"]);
const coreAccountCloseOperations = new Set(["sdk.init", "sdk.logout", "sdk.uninit", "sdk.dispose", "sdk.hard_reset"]);
const mediaInvalidationOperations = new Set(["message.recall", "message.delete", "message.delete_for_self", "message.delete_for_everyone"]);

type MediaSessionTransition = {
  readsAccount: boolean;
  ambiguous: boolean;
  userId?: string;
  leased?: boolean;
  released?: boolean;
  partition?: string;
  runtime?: WasmRuntimeWithHost;
};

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
  /** Optional per-operation invoke timeout overrides in milliseconds (positive finite numbers). */
  operationTimeouts?: Readonly<Record<string, number>>;
  /** Classifies lifecycle operations supplied by an extension using this Core runtime. */
  accountOperation?: (operation: string, request: unknown) => "open" | "close" | undefined;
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

export function invokeTimeoutMs(
  operation: string,
  operationTimeouts?: Readonly<Record<string, number>>,
): number {
  if (operationTimeouts && Object.prototype.hasOwnProperty.call(operationTimeouts, operation)) {
    const override = operationTimeouts[operation];
    if (typeof override === "number" && Number.isFinite(override) && override > 0) {
      return override;
    }
  }
  if (operation === "capability.plugin_bundle_bridge") return 300_000;
  if (operation === "sdk.login") return 120_000;
  if (operation === "sdk.init") return 30_000;
  if (operation === copyImageOperation) return 60_000;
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
  #mediaSession: BrowserMediaSession | undefined;
  #preparedMedia: MediaSessionTransition | undefined;
  readonly #mediaTransitions = new Set<MediaSessionTransition>();
  readonly #activeCopies = new Map<BrowserMediaSession, number>();
  private lastPhase: BrowserConnectionPhase = "idle";
  private phaseRevision = 0;
  private bestEffortControlInFlight = new Set<string>();
  private backgroundAdmission = Promise.resolve();
  private readonly loadRuntime?: WasmRuntimeLoader;
  private readonly createStorageHost: WasmStorageHostFactory;
  private readonly appInfo: WebAppInfo;
  private readonly operationTimeouts?: Readonly<Record<string, number>>;
  private readonly accountOperation: WebProductionBridgeOptions["accountOperation"];

  constructor(options: WebProductionBridgeOptions = {}) {
    this.loadRuntime = options.loadRuntime;
    this.createStorageHost = options.createStorageHost ?? createWasmIndexedDbStorageHost;
    this.appInfo = options.appInfo ?? webAppInfoFromBuild();
    this.operationTimeouts = options.operationTimeouts ? { ...options.operationTimeouts } : undefined;
    this.accountOperation = options.accountOperation;
    browserMediaScopeProviders.set(this, () => this.#mediaSession?.display);
  }

  attachEventEmitter(api: EventEmitter): void {
    this.eventsApi = api;
  }

  #retireMediaSession(): void {
    const previous = this.#mediaSession;
    this.#mediaSession = undefined;
    void previous?.retire().catch(() => {
      console.warn("Browser media session cache cleanup failed");
    });
  }

  #observeAccountPartition(transition: MediaSessionTransition | undefined, runtime: WasmRuntimeWithHost, partition: unknown): void {
    if (!transition?.readsAccount || transition.ambiguous || transition.runtime !== runtime ||
      !this.#mediaTransitions.has(transition) || typeof partition !== "string" || !partition.trim()) return;
    if (transition.partition !== undefined && transition.partition !== partition) transition.ambiguous = true;
    transition.partition = partition;
  }

  #rememberPreparedMedia(transition: MediaSessionTransition | undefined): void {
    if (transition?.partition && transition.userId && !transition.ambiguous && !transition.released &&
      this.runtime === transition.runtime) this.#preparedMedia = transition;
  }

  #restoreMediaSession(userId: unknown, runtime: WasmRuntimeWithHost, fresh?: MediaSessionTransition): void {
    const prepared = this.#preparedMedia;
    if (this.#mediaSession || this.runtime !== runtime || !prepared?.partition || prepared.runtime !== runtime ||
      prepared.userId !== userId || prepared.released || (prepared !== fresh && !prepared.leased)) return;
    this.#mediaSession = new BrowserMediaSession(prepared.partition);
  }

  async #readCurrentMediaUser(runtime: WasmRuntimeWithHost): Promise<string | undefined> {
    const operation = "sdk.current_user_id";
    try {
      const current = await this.withRecovery(operation, cancellation =>
        this.invokeRuntimeOperation(runtime, operation, undefined, cancellation));
      const { userId } = asRecord(current);
      return typeof userId === "string" && userId ? userId : undefined;
    } catch {
      return undefined;
    }
  }

  #scopedStorageHost(runtime: WasmRuntimeWithHost, host: WasmStorageHostCallbacks): WasmStorageHostCallbacks {
    const acquireAccountWriter = host.acquireAccountWriter?.bind(host);
    const scoped: Partial<WasmStorageHostCallbacks> = {
      ...(acquireAccountWriter && { acquireAccountWriter: async payload => {
        const [transition] = this.#mediaTransitions;
        const release = await acquireAccountWriter(payload);
        if (!release || !transition?.readsAccount || transition.runtime !== runtime) return release;
        this.#observeAccountPartition(transition, runtime, payload.userId);
        transition.leased = true;
        return async () => {
          transition.released = true;
          if (transition === this.#preparedMedia) {
            this.#preparedMedia = undefined;
            this.#retireMediaSession();
          }
          return release();
        };
      } }),
      loadSnapshot: async payload => {
        const [transition] = this.#mediaTransitions;
        const snapshot = await host.loadSnapshot(payload);
        this.#observeAccountPartition(transition, runtime, payload.userId);
        return snapshot;
      },
      cacheSentPicture: async ({ userId, fileId, bytes, mimeType }) => {
        const session = this.runtime === runtime ? this.#mediaSession : undefined;
        if (session?.display.accountPartition !== userId) return;
        await cacheBrowserMediaBlob(fileId, new Blob([bytes], { type: mimeType }), session.display).catch(() => {
          console.warn("Caching a sent picture failed");
        });
      },
      invalidateMediaCache: ({ userId, fileId }) => {
        const session = this.runtime === runtime ? this.#mediaSession : undefined;
        if (session?.display.accountPartition !== userId) return;
        void session.invalidate(fileId).catch(() => {
          console.warn("Browser media cache invalidation failed");
        });
      },
    };
    return new Proxy(host, {
      get(target, property) {
        if (Object.hasOwn(scoped, property)) return Reflect.get(scoped, property);
        const member = Reflect.get(target, property);
        return typeof member === "function" ? member.bind(target) : member;
      },
    });
  }

  async #readPicture(runtime: WasmRuntimeWithHost, request: PictureHostRequest): Promise<PictureHostResult> {
    if (!("operation" in request)) return drawPictureVariants(request);
    const session = this.#mediaSession;
    if (!session || this.runtime !== runtime || !this.#activeCopies.has(session)) throw copySessionUnavailable();
    if (request.operation === "copyPng") {
      const result = await drawCopyPicturePng(request);
      if (this.#mediaSession !== session) throw copySessionUnavailable();
      return result;
    }
    if (request.operation !== "copySource") throw copySessionUnavailable();
    const media = new DefaultMediaApi(this);
    return session.readCopySource(request, args => media.resolveMediaAccess(args));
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
    runtime.setStorageHost?.(this.#scopedStorageHost(runtime, host));
    await runtime.setPictureTranscoder?.(request => this.#readPicture(runtime, request));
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
    if (typeof raw !== "object" || raw === null) {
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
    const event = asRecord(mapped);
    if (event.type === "message" && (event.event === "recalled" || event.event === "deleted")) {
      this.#discardMessageMedia(this.#mediaSession, event.serverMsgId ?? event.messageId);
    }
    this.eventsApi?.emit(mapped);
  }

  #discardMessageMedia(session: BrowserMediaSession | undefined, messageId: unknown): void {
    if (!session || session !== this.#mediaSession || typeof messageId !== "string" || !messageId) return;
    void session.invalidateMessage(messageId).catch(() => {
      console.warn("Browser media cache invalidation failed");
    });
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
    const timeoutMs = invokeTimeoutMs(operation, this.operationTimeouts);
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
    const userId = asRecord(request).userId;
    const extensionOperation = this.accountOperation?.(operation, request);
    const opensAccount = coreAccountOpenOperations.has(operation) || extensionOperation === "open";
    const closesAccount = coreAccountCloseOperations.has(operation) || extensionOperation === "close";
    const priorAccount = this.#preparedMedia;
    const transition: MediaSessionTransition | undefined = opensAccount || closesAccount ? {
      readsAccount: opensAccount,
      ambiguous: this.#mediaTransitions.size > 0,
      userId: typeof userId === "string" ? userId : undefined,
    } : undefined;
    if (transition) {
      this.#retireMediaSession();
      if (closesAccount) this.#preparedMedia = undefined;
      for (const other of this.#mediaTransitions) other.ambiguous = true;
      this.#mediaTransitions.add(transition);
    }
    const copySession = operation === copyImageOperation ? this.#mediaSession : undefined;
    const mutationSession = mediaInvalidationOperations.has(operation) ? this.#mediaSession : undefined;
    try {
      this.checkRuntimeAvailable(operation);
      const runtime = await this.ensureRuntime();
      this.checkRuntimeAvailable(operation);
      if (transition) transition.runtime = runtime;
      if (operation === copyImageOperation) {
        if (!copySession || copySession !== this.#mediaSession) throw copySessionUnavailable();
        return await this.#invokeCopy<T>(runtime, copySession, request);
      }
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
      const result = await this.withRecovery<T>(operation, cancellation =>
        this.invokeRuntimeOperation<T>(runtime, operation, runtimeRequest, cancellation)
      );
      if (mutationSession) this.#discardMessageMedia(mutationSession, asRecord(request).messageId);
      if (extensionOperation === "open" && transition && !transition.ambiguous) {
        transition.userId = await this.#readCurrentMediaUser(runtime);
      }
      if (transition?.readsAccount && !transition.ambiguous) {
        this.#rememberPreparedMedia(transition);
        this.#restoreMediaSession(transition.userId, runtime, transition);
      } else if (operation === "sdk.connect" && !this.#mediaTransitions.size) {
        this.#restoreMediaSession(userId, runtime);
      }
      return result;
    } catch (error) {
      // Login can publish the account and then fail during transport start. A subsequent
      // successful connect may adopt that same writer lease without opening IndexedDB again.
      if (transition?.leased) this.#rememberPreparedMedia(transition);
      else if (transition?.readsAccount && !transition.ambiguous && !transition.partition &&
        this.#preparedMedia === priorAccount && priorAccount?.leased && !priorAccount.released &&
        transition.runtime && this.runtime === transition.runtime) {
        // Core may reject an invalid lifecycle request before replacing any account.
        const current = await this.#readCurrentMediaUser(transition.runtime);
        if (!transition.ambiguous && this.#preparedMedia === priorAccount && current === priorAccount.userId) {
          this.#restoreMediaSession(current, transition.runtime);
        }
      }
      if (loginRevision === this.phaseRevision) this.updatePhase("idle");
      const structured = FlareSdkException.fromBindingError(error, operation);
      if (structured) throw structured;
      throw new FlareSdkException(
        "wasm.invoke_failed",
        error instanceof Error ? error.message : `${error}`,
        operation,
        { transport: "wasm-production" },
      );
    } finally {
      if (transition) this.#mediaTransitions.delete(transition);
    }
  }

  async #invokeCopy<T>(runtime: WasmRuntimeWithHost, session: BrowserMediaSession, request: unknown): Promise<T> {
    this.#activeCopies.set(session, (this.#activeCopies.get(session) ?? 0) + 1);
    try {
      const result = await this.withRecovery<T>(copyImageOperation, cancellation =>
        this.invokeRuntimeOperation<T>(runtime, copyImageOperation, request, cancellation)
      );
      if (session !== this.#mediaSession) throw copySessionUnavailable();
      return result;
    } finally {
      const remaining = (this.#activeCopies.get(session) ?? 1) - 1;
      if (remaining) this.#activeCopies.set(session, remaining);
      else this.#activeCopies.delete(session);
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
