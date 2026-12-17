import { cacheBrowserMediaBlob, deleteBrowserMedia } from "./browserMediaCache";

// userId is the account partition supplied by the engine's live StorageAccount.
type MediaCachePayload = { userId: string; fileId: string };
type SentPicturePayload = MediaCachePayload & { bytes: Uint8Array<ArrayBuffer>; mimeType: string };

export type MediaCacheHostCallbacks = {
  invalidateMediaCache: (payload: MediaCachePayload) => void;
  cacheSentPicture: (payload: SentPicturePayload) => Promise<void>;
};

export const mediaCacheHost: MediaCacheHostCallbacks = {
  invalidateMediaCache: ({ userId, fileId }) => {
    if (!userId.trim()) return;
    // Revoke addresses and abort access immediately; queued disk cleanup must not delay sync.
    void deleteBrowserMedia(fileId).catch(error => {
      console.warn("Browser media cache invalidation failed", error instanceof Error ? error.name : "unknown");
    });
  },
  cacheSentPicture: async ({ userId, fileId, bytes, mimeType }) => {
    if (!userId.trim()) return;
    try {
      await cacheBrowserMediaBlob(fileId, new Blob([bytes], { type: mimeType }));
    } catch (error) {
      console.warn("Caching a sent picture failed", error instanceof Error ? error.name : "unknown");
    }
  },
};
