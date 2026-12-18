import type { FlareJsonObject } from '../../../generated/api/types';
import type { MediaResolvedAccess, MessageLookupResponse } from '../../../generated/model';
import { FlareSdkException } from '../../../generated/bridge/flareSdkException';
import { pickDisplayUrlFromResolved } from '../../../generated/adapter/media/mediaAccess';
import { BrowserDownloadHttpError, BrowserDownloadLimitError, fetchBlob } from './browserDownload';
export {
  pickDisplayUrlFromResolved,
  pickMediaAccessUrl,
  readResolvedRemote,
  type MediaAccessLike,
  type MediaResolvedAccessLike,
} from '../../../generated/adapter/media/mediaAccess';

export const CACHE_ENTRY_MAX_BYTES = 32 * 1024 * 1024;

export type BrowserMediaMessageLookup = (messageId: string) => Promise<MessageLookupResponse>;

export async function withBrowserMediaMessageReference(
  request: FlareJsonObject,
  lookup: BrowserMediaMessageLookup,
): Promise<FlareJsonObject> {
  if (request.conversationId !== undefined || request.messageSeq !== undefined ||
    typeof request.messageId !== "string" || !request.messageId) return request;
  const { message } = await lookup(request.messageId);
  const conversationId = message?.conversationId;
  const messageSeq: unknown = message?.conversationSeq;
  const validSequence = typeof messageSeq === "string" ? /^[1-9][0-9]*$/.test(messageSeq) :
    typeof messageSeq === "number" && Number.isSafeInteger(messageSeq) && messageSeq > 0;
  return conversationId && validSequence ? { ...request, conversationId, messageSeq } : request;
}

export async function downloadBrowserMedia(
  resolve: () => Promise<MediaResolvedAccess>,
  signal: AbortSignal,
  operation: string,
  maxBytes = CACHE_ENTRY_MAX_BYTES,
): Promise<Blob> {
  const url = pickDisplayUrlFromResolved(await resolve());
  signal.throwIfAborted();
  if (!url) throw new FlareSdkException('generalError', 'empty media download url', operation);
  try {
    return await fetchBlob(url, signal, undefined, maxBytes);
  } catch (error) {
    if (error instanceof BrowserDownloadLimitError) {
      throw new FlareSdkException('resourceExhausted', `media exceeds the ${maxBytes}-byte limit`, operation);
    }
    if (error instanceof BrowserDownloadHttpError) {
      throw new FlareSdkException('generalError', `cache remote media failed: HTTP ${error.status}`, operation);
    }
    throw error;
  }
}

export function mediaAccessPayload(command: {
  fileId?: string;
  url?: string;
  mediaUrl?: string;
  expiresInSeconds?: number;
}): FlareJsonObject {
  return {
    fileId: command.fileId,
    url: command.url ?? command.mediaUrl,
    mediaUrl: command.mediaUrl ?? command.url,
    ...(command.expiresInSeconds !== undefined
      ? { expiresIn: command.expiresInSeconds }
      : {}),
  };
}
