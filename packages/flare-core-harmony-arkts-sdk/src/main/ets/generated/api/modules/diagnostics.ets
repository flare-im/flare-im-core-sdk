// GENERATED. Do not edit by hand.
import { ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, DataRootResponse, ExtensionEvent, FfiContractVersion, LifecycleEvent, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, RuntimeHealthResponse, SdkVersion, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';

/** SDK version and FFI contract diagnostics. */
export interface DiagnosticsApi {
  getSdkVersion(): Promise<SdkVersion>;
  getFfiContractVersion(): Promise<FfiContractVersion>;
  getDataRoot(): Promise<DataRootResponse>;
  getRuntimeHealth(): Promise<RuntimeHealthResponse>;
}
