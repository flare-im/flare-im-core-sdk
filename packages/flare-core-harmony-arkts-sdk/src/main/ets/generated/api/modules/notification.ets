// GENERATED. Do not edit by hand.
import { BackgroundRefreshRequest, BackgroundRefreshResult, ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationAlertPreferences, NotificationAlertPreferencesRead, NotificationAlertSaveResult, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsRead, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, ServerClockResponse, SetBackgroundPresenterRequest, SetBadgeContributionRequest, SetNotificationFocusRequest, SetNotificationSnapshotDirectoryRequest, SyncEvent, TypingAggregateEvent, TypingEvent, UpdateUserNotificationSettingsRequest, UserNotificationSettings, ViewUpdate } from '../../model';

/** Notifications while the live link is up: which conversation is on screen, the user's notification settings, and whether the platform presents alerts in the background. The engine decides and renders every alert itself and hands it over as notification.present, notification.clear and notification.badge events. */
export interface NotificationApi {
  setFocus(request: SetNotificationFocusRequest): Promise<void>;
  getSettings(): Promise<NotificationSettingsRead>;
  updateSettings(request: UpdateUserNotificationSettingsRequest): Promise<UserNotificationSettings>;
  getAlertPreferences(): Promise<NotificationAlertPreferencesRead>;
  changeAlertPreferences(request: NotificationAlertPreferences): Promise<NotificationAlertSaveResult>;
  setBackgroundPresenter(request: SetBackgroundPresenterRequest): Promise<void>;
  setBadgeContribution(request: SetBadgeContributionRequest): Promise<void>;
  setSnapshotDirectory(request: SetNotificationSnapshotDirectoryRequest): Promise<void>;
  backgroundRefresh(request: BackgroundRefreshRequest): Promise<BackgroundRefreshResult>;
}
