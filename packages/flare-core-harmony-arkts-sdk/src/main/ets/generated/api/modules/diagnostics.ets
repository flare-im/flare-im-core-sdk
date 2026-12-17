// GENERATED. Do not edit by hand.
import { ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, DataRootResponse, ExtensionEvent, FfiContractVersion, LifecycleEvent, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReachDiagnosis, ReachDiagnosisRequest, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, RuntimeHealthResponse, SdkVersion, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';

/** SDK version, FFI contract and background reach diagnostics. */
export interface DiagnosticsApi {
  getSdkVersion(): Promise<SdkVersion>;
  getFfiContractVersion(): Promise<FfiContractVersion>;
  getDataRoot(): Promise<DataRootResponse>;
  getRuntimeHealth(): Promise<RuntimeHealthResponse>;
  diagnoseReach(request: ReachDiagnosisRequest): Promise<ReachDiagnosis>;
}
