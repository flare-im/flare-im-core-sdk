import type { MediaApi } from "../../../generated/api/modules/media";
import { FlareSdkException } from "../../../generated/bridge/flareSdkException";
import {
  beginBrowserMediaAccess, BrowserMediaScope, cacheBrowserMediaBlob, deleteBrowserMedia, readBrowserMediaBlob,
} from "./browserMediaCache";
import { CACHE_ENTRY_MAX_BYTES, downloadBrowserMedia } from "./webMediaHelpers";

export const copyImageOperation = "flare.media.copyable_image";
const COPY_SOURCE_MAX_BYTES = 64 * 1024 ** 2;

export type CopyPictureSourceRequest = {
  operation: "copySource";
  accountPartition: string;
  sessionGeneration: string;
  fileId: string;
  conversationId: string;
  messageSeq: string;
  preview?: boolean;
};

export function copySessionUnavailable(): FlareSdkException {
  return new FlareSdkException("notConnected", "the browser media session is unavailable", copyImageOperation);
}

function decimal(value: unknown): value is string {
  return typeof value === "string" && /^(0|[1-9][0-9]{0,19})$/.test(value);
}

/** Created only after Core opens the account's IndexedDB projection. */
export class BrowserMediaSession {
  readonly display: BrowserMediaScope;
  readonly #copy: BrowserMediaScope;
  readonly #pending = new Map<string, Promise<Uint8Array>>();
  #coreGeneration: string | undefined;

  constructor(accountPartition: string) {
    this.display = new BrowserMediaScope(accountPartition);
    // A display or device-save fill does not establish the provenance needed for copying.
    this.#copy = new BrowserMediaScope(accountPartition);
  }

  retire(): Promise<void> {
    return Promise.all([this.display.retire(), this.#copy.retire()]).then(() => undefined);
  }

  invalidate(fileId: string): Promise<void> {
    return Promise.all([deleteBrowserMedia(fileId, this.display), deleteBrowserMedia(fileId, this.#copy)]).then(() => undefined);
  }

  invalidateMessage(messageId: string): Promise<void> {
    return Promise.all(this.display.takeMessageFiles(messageId).map(fileId => this.invalidate(fileId))).then(() => undefined);
  }

  async readCopySource(
    request: CopyPictureSourceRequest,
    resolve: MediaApi["resolveMediaAccess"],
  ): Promise<Uint8Array> {
    const { accountPartition, sessionGeneration, fileId, conversationId, messageSeq, preview = false } = request;
    if (this.#copy.signal.aborted || accountPartition !== this.#copy.accountPartition ||
      !decimal(sessionGeneration) || !decimal(messageSeq) || messageSeq === "0" ||
      typeof fileId !== "string" || !fileId.trim() || typeof conversationId !== "string" || !conversationId.trim()) {
      throw copySessionUnavailable();
    }
    this.#coreGeneration ??= sessionGeneration;
    if (this.#coreGeneration !== sessionGeneration) throw copySessionUnavailable();
    const key = JSON.stringify([fileId, conversationId, messageSeq, preview]);
    let result = this.#pending.get(key);
    if (!result) {
      result = this.#readBytes(fileId, () => resolve({ fileId, conversationId, messageSeq }), !preview)
        .finally(() => this.#pending.delete(key));
      this.#pending.set(key, result);
    }
    const bytes = await result;
    if (this.#copy.signal.aborted) throw copySessionUnavailable();
    return bytes.slice();
  }

  async #readBytes(
    fileId: string, resolve: () => ReturnType<MediaApi["resolveMediaAccess"]>, reusable: boolean,
  ): Promise<Uint8Array> {
    const { signal, finish } = beginBrowserMediaAccess(fileId, this.#copy);
    try {
      // A preview must be authorized for this message even when the same file was copied elsewhere.
      let blob = reusable ? await readBrowserMediaBlob(fileId, signal, this.#copy) : undefined;
      signal.throwIfAborted();
      if (!blob) {
        blob = await downloadBrowserMedia(resolve, signal, copyImageOperation, COPY_SOURCE_MAX_BYTES);
        // A cache write must use the captured scope even if a new session is already open.
        if (reusable && blob.size <= CACHE_ENTRY_MAX_BYTES) {
          void cacheBrowserMediaBlob(fileId, blob, this.#copy, signal).catch(() => undefined);
        }
      }
      if (blob.size > COPY_SOURCE_MAX_BYTES) {
        throw new FlareSdkException("resourceExhausted", "copy source exceeds the 64 MiB limit", copyImageOperation);
      }
      const bytes = new Uint8Array(await blob.arrayBuffer());
      signal.throwIfAborted();
      return bytes;
    } catch (error) {
      if (signal.aborted) throw copySessionUnavailable();
      throw error;
    } finally {
      finish();
    }
  }
}
