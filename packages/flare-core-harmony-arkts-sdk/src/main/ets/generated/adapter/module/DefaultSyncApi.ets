// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import { SdkErrorCodes } from '../../contract/SdkContract';
import { FlareSdkException } from '../../bridge/FlareSdkException';
import type { SyncApi } from '../../api/modules/sync';
import type { ConversationHistoryBackfillRequest, ConversationHistoryBackfillResponse, StartupHomeSyncRequest, StartupHomeSyncResponse, SyncConversationSummariesRequest, SyncConversationSummariesResponse } from '../../model';
import { invokeMap, invokeVoid } from '../codec/NativeInvoke';
import { syncConversationSummariesRequestToMap, syncConversationSummariesResponseFromJson } from '../codec/WireCodec';

export class DefaultSyncApi implements SyncApi {
  constructor(private readonly bridge: NativeBridge) {}

  async syncConversationSummaries(): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.syncConversationSummaries);
  }

  async syncConversationSummariesWithVersions(request: SyncConversationSummariesRequest): Promise<SyncConversationSummariesResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.syncConversationSummariesWithVersions, syncConversationSummariesRequestToMap(request));
    return syncConversationSummariesResponseFromJson(raw);
  }

  async bootstrapStartupHome(request: StartupHomeSyncRequest): Promise<StartupHomeSyncResponse> {
    throw new FlareSdkException(
      SdkErrorCodes.capabilityUnavailable,
      'bootstrapStartupHome is not available on HarmonyOS yet',
      "sync.bootstrap_startup_home",
    );
  }

  async backfillConversationHistory(request: ConversationHistoryBackfillRequest): Promise<ConversationHistoryBackfillResponse> {
    throw new FlareSdkException(
      SdkErrorCodes.capabilityUnavailable,
      'backfillConversationHistory is not available on HarmonyOS yet',
      "sync.conversation_history_backfill",
    );
  }

  async syncConversation(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.syncConversation, request);
  }

  async syncMessages(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.syncMessages, request);
  }
}
