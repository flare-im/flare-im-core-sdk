// GENERATED. Do not edit by hand.
import { FlareSdkException } from '../../bridge/flareSdkException';
import {
  AlertQuietHours,
  AppCardActionPayload,
  AppCardContentPayload,
  AppState,
  AttachmentCandidate,
  AttachmentMessageKind,
  AttachmentPlan,
  AttachmentPlanMessage,
  AttachmentRejection,
  AttachmentSource,
  AudioContentPayload,
  BackgroundRefreshRequest,
  BackgroundRefreshResult,
  BatchGetUserPresenceResponse,
  BodyLink,
  BodyLinkActivation,
  BodyLinkRange,
  BodyLinkTarget,
  BootstrapHomeTimelineRequest,
  BuildAudioMessageRequest,
  BuildCardMessageRequest,
  BuildCustomMessageRequest,
  BuildEmojiMessageRequest,
  BuildFileMessageRequest,
  BuildForwardMessageRequest,
  BuildImageGroupMessageRequest,
  BuildImageMessageRequest,
  BuildLinkCardMessageRequest,
  BuildLocationMessageRequest,
  BuildNotificationMessageRequest,
  BuildPlaceholderMessageRequest,
  BuildQuoteMessageRequest,
  BuildRichDocMessageRequest,
  BuildStickerMessageRequest,
  BuildSystemMessageRequest,
  BuildTextMessageRequest,
  BuildThreadReplyMessageRequest,
  BuildTypedMessageRequest,
  BuildVideoMessageRequest,
  BuildWithContentMessageRequest,
  ClearPushTokenRequest,
  CloseMediaCacheWatchRequest,
  CloseMediaCacheWatchResponse,
  CloseViewRequest,
  CloseViewResponse,
  CompleteConnectTokenRefreshRequest,
  ConfirmationRequest,
  ConnectionEventName,
  ConnectionPhase,
  ConnectionQuality,
  ConnectionStatus,
  ConnectionSyncStateEvent,
  ContentVisibility,
  Conversation,
  ConversationEvent,
  ConversationEventName,
  ConversationHistoryBackfillRequest,
  ConversationHistoryBackfillResponse,
  ConversationListQuery,
  ConversationLookupResponse,
  ConversationMemberRequest,
  ConversationMemberResponse,
  ConversationParticipant,
  ConversationTimelineSnapshot,
  ConversationTotalUnreadResponse,
  ConversationType,
  ConversationUnreadState,
  ConversationVersion,
  CopyableImageRequest,
  CopyableImageResponse,
  CoreEndpoints,
  CreateClientResponse,
  CreateTextMessageRequest,
  CurrentUserIdResponse,
  DataRootResponse,
  DeleteMediaFileResponse,
  DeviceConnectionQuality,
  DevicePresence,
  DisplayName,
  DisplayNameKind,
  EmojiContentPayload,
  EndpointUpdate,
  ExtensionEvent,
  FfiContractVersion,
  FileContentPayload,
  ForwardContentPayload,
  ForwardMessagesRequest,
  ForwardMessagesResponse,
  ForwardRefusal,
  ForwardRefusalScope,
  ForwardSourceMessage,
  HandleRemoteMessageRequest,
  HeartbeatEffectiveIntervalResponse,
  HomeTimelineSnapshot,
  ImageContentPayload,
  ImageGroupContentPayload,
  ImageGroupItem,
  LifecycleEvent,
  LifecycleEventName,
  ListConversationsResponse,
  ListMessageBuildCatalogResponse,
  ListMessagesRequest,
  ListMessagesResponse,
  LoadNewerTimelineViewRequest,
  LoadOlderTimelineViewRequest,
  MediaAccessUrl,
  MediaCacheCommitWait,
  MediaCacheEntry,
  MediaCacheStats,
  MediaCacheWatchSnapshot,
  MediaResolvedAccess,
  MediaSaveKind,
  MediaSavePlanItem,
  MediaSavePlanResponse,
  MediaSavedKeyRequest,
  MediaSavedKeyResponse,
  MediaSource,
  MediaSourceInfo,
  MediaSourceKind,
  MediaTransferCancellation,
  MediaTransferRequest,
  MediaUploadOptions,
  MediaUploadPurpose,
  MediaUploadRecovery,
  MediaUploadRecoveryRequest,
  MediaUploadResponse,
  Message,
  MessageActionAvailability,
  MessageActionAvailabilityRequest,
  MessageBuildCatalogEntry,
  MessageBuildOp,
  MessageContent,
  MessageContentType,
  MessageCustomEvent,
  MessageEventName,
  MessageKey,
  MessageLocalState,
  MessageLookupResponse,
  MessageMutationEvent,
  MessagePreview,
  MessageReadReceiptMembersRequest,
  MessageReadSummary,
  MessageReceiptStatus,
  MessageReceiptView,
  MessageReceivedBatchEvent,
  MessageReceivedEvent,
  MessageRetentionLifecycle,
  MessageRetentionState,
  MessageSearchKind,
  MessageSearchQuery,
  MessageSendAckEvent,
  MessageSendFailedEvent,
  MessageSendFailureKind,
  MessageSendStage,
  MultiDeviceAlertPolicy,
  NameEntity,
  NameSource,
  NetworkChangeRequest,
  NetworkInterfaceKind,
  NormalizeRichDocFromDocJsonRequest,
  NormalizeRichDocFromHtmlRequest,
  NormalizeRichDocFromMarkdownRequest,
  NotificationAlertPreferences,
  NotificationAlertPreferencesRead,
  NotificationAlertSaveResult,
  NotificationBadgeEvent,
  NotificationClearEvent,
  NotificationEventName,
  NotificationPresentation,
  NotificationPreview,
  NotificationReceivedEvent,
  NotificationSettingsRead,
  NotificationSettingsUpdatedEvent,
  NotificationTapResult,
  OpenConversationListViewRequest,
  OpenConversationTimelineRequest,
  OpenTimelineViewRequest,
  OpenedMessage,
  PlanAttachmentsRequest,
  PluginBundleEvent,
  PluginCapabilityCompletion,
  PluginCapabilityRequestEvent,
  PluginCatalogChangedEvent,
  PluginCommandRequest,
  PluginEventName,
  PluginHostProfile,
  PluginProtectedFile,
  PluginProtectedFileReadRequest,
  PluginRealtimeEvent,
  PluginUiEvaluationRequest,
  PrefetchGalleryRequest,
  PresenceChangedEvent,
  PresenceDisplay,
  PresenceFreshness,
  ProgressEvent,
  ProgressEventName,
  PushLifecycleStatus,
  PushTokenInput,
  QuietHours,
  ReachCheck,
  ReachDiagnosis,
  ReachDiagnosisRequest,
  ReachFacts,
  ReachLevel,
  ReachPlan,
  ReactionChangedEvent,
  ReactionEntry,
  ReadReceiptEvent,
  ReadReceiptMembersPage,
  ReadSummariesChangedEvent,
  RemoteMessageOutcome,
  ResolveNotificationTapRequest,
  RichDocV2Normalized,
  RuntimeHealthResponse,
  SaveMessageMediaRequest,
  SaveMessageMediaResponse,
  SavedMediaFile,
  SdkErrorPayload,
  SdkEventEnvelope,
  SdkEventKind,
  SdkVersion,
  SendConfirmation,
  SendConfirmationState,
  SendErrorDetail,
  SendMessageRequest,
  SendMessageResponse,
  ServerClockResponse,
  SetAppStateRequest,
  SetBackgroundPresenterRequest,
  SetBadgeContributionRequest,
  SetConnectTokenRefresherRequest,
  SetHeartbeatNatTimeoutRequest,
  SetNotificationFocusRequest,
  SetNotificationSnapshotDirectoryRequest,
  SetProtocolModeRequest,
  SetPushPermissionRequest,
  StartupHomeSyncRequest,
  StartupHomeSyncResponse,
  StickerContentPayload,
  SyncConversationSummariesRequest,
  SyncConversationSummariesResponse,
  SyncEvent,
  SyncEventName,
  TextContentPayload,
  TimelineAnchor,
  TimelineFreshness,
  TimelineSyncState,
  TimelineViewPageResponse,
  TimelineViewRequest,
  TimelineViewSnapshot,
  TypingAggregateEvent,
  TypingEvent,
  UpdateConversationDraftRequest,
  UpdateUserNotificationSettingsRequest,
  UserDownloadDirectory,
  UserDownloadSavedPathResponse,
  UserDownloadSubfolderResponse,
  UserFileDownloadResult,
  UserNotificationSettings,
  UserPresence,
  UserRef,
  VideoContentPayload,
  ViewDelta,
  ViewDeltaOp,
  ViewOpenResponse,
  ViewSnapshot,
  ViewUpdate,
  WaitMediaCacheCommitRequest,
  WakeRequest,
  WakeResult,
  WatchMediaCacheRequest,
} from '../../model';
import {
  boolValue, field, intValue, listOfMaps, mediaSourceFromJson, recordValue,
  requiredIntField, requiredListOfMaps, requiredStringField, requiredStringList,
  requiredStringMap, stringValue,
} from './wire-value';


export * from './coreResponses';

export * from './wire-value';

const CONVERSATION_TYPE_WIRE_VALUES: ConversationType[] = [ConversationType.Unspecified, ConversationType.Single, ConversationType.Group, ConversationType.Ai, ConversationType.System, ConversationType.Customer, ConversationType.Temp, ConversationType.Channel, ConversationType.Broadcast];
const TIMELINE_SYNC_STATE_WIRE_VALUES: TimelineSyncState[] = [TimelineSyncState.LocalReady, TimelineSyncState.Synced, TimelineSyncState.Partial];
const MESSAGE_CONTENT_TYPE_WIRE_VALUES: MessageContentType[] = [MessageContentType.Text, MessageContentType.Image, MessageContentType.Video, MessageContentType.Audio, MessageContentType.File, MessageContentType.Location, MessageContentType.Card, MessageContentType.Sticker, MessageContentType.Emoji, MessageContentType.Quote, MessageContentType.LinkCard, MessageContentType.Forward, MessageContentType.Thread, MessageContentType.AppCard, MessageContentType.RichText, MessageContentType.ImageGroup, MessageContentType.System, MessageContentType.Notification, MessageContentType.Custom, MessageContentType.Placeholder];



export function messageContentToWireMap(request: MessageContent): Record<string, unknown> {
  const out: Record<string, unknown> = {
    contentType: request.contentType,
    ...request.data,
  };
  if (request.contentType === MessageContentType.Text && out.mentions === undefined) {
    out.mentions = [];
  }
  return out;
}

export function coreEndpointsToMap(request: CoreEndpoints): Record<string, unknown> {
  return {
  baseUrl: request.baseUrl,
  ...(request.mediaBaseUrl !== undefined ? { mediaBaseUrl: request.mediaBaseUrl } : {}),
  ...(request.quicUrl !== undefined ? { quicUrl: request.quicUrl } : {}),
  serviceBaseUrls: request.serviceBaseUrls,
  websocketUrl: request.websocketUrl,
  };
}

export function endpointUpdateToMap(request: EndpointUpdate): Record<string, unknown> {
  return {
  changed: request.changed,
  revision: request.revision,
  };
}

export function conversationParticipantToMap(request: ConversationParticipant): Record<string, unknown> {
  return {
  attributes: request.attributes,
  joinedAt: request.joinedAt,
  muted: request.muted,
  name: displayNameToMap(request.name),
  nickname: request.nickname,
  pinned: request.pinned,
  roles: request.roles,
  userId: request.userId,
  };
}

export function messagePreviewToMap(request: MessagePreview): Record<string, unknown> {
  return {
  messageId: request.messageId,
  senderId: request.senderId,
  text: request.text,
  time: request.time,
  type: request.type,
  };
}

export function conversationToMap(request: Conversation): Record<string, unknown> {
  return {
  ...(request.avatarLocalPath !== undefined ? { avatarLocalPath: request.avatarLocalPath } : {}),
  avatarUrl: request.avatarUrl,
  ...(request.badge !== undefined ? { badge: request.badge } : {}),
  businessType: request.businessType,
  channelId: request.channelId,
  conversationId: request.conversationId,
  conversationType: request.conversationType,
  createdAt: request.createdAt,
  ...(request.description !== undefined ? { description: request.description } : {}),
  displayName: request.displayName,
  ...(request.draft !== undefined ? { draft: request.draft } : {}),
  ext: request.ext,
  isArchived: request.isArchived,
  isMentionOnly: request.isMentionOnly,
  isMuted: request.isMuted,
  isPinned: request.isPinned,
  ...(request.lastMessage !== undefined ? { lastMessage: messagePreviewToMap(request.lastMessage) } : {}),
  ...(request.lastMessageAt !== undefined ? { lastMessageAt: request.lastMessageAt } : {}),
  ...(request.lastMessageId !== undefined ? { lastMessageId: request.lastMessageId } : {}),
  ...(request.lastMessagePreview !== undefined ? { lastMessagePreview: request.lastMessagePreview } : {}),
  lastReadSeq: request.lastReadSeq,
  ...(request.lastSender !== undefined ? { lastSender: displayNameToMap(request.lastSender) } : {}),
  lastSenderAvatarUrl: request.lastSenderAvatarUrl,
  ...(request.lastSenderId !== undefined ? { lastSenderId: request.lastSenderId } : {}),
  lastSenderNickname: request.lastSenderNickname,
  maxSeq: request.maxSeq,
  memberPreview: request.memberPreview.map((item) => conversationParticipantToMap(item)),
  membersCount: request.membersCount,
  mentionCount: request.mentionCount,
  mentionMe: request.mentionMe,
  notifyAll: request.notifyAll,
  participantVersion: request.participantVersion,
  participants: request.participants.map((item) => conversationParticipantToMap(item)),
  peerReadSeq: request.peerReadSeq,
  ...(request.remark !== undefined ? { remark: request.remark } : {}),
  ...(request.role !== undefined ? { role: request.role } : {}),
  title: displayNameToMap(request.title),
  unreadCount: request.unreadCount,
  unreadState: conversationUnreadStateToMap(request.unreadState),
  updatedAt: request.updatedAt,
  ...(request.updatedAtTs !== undefined ? { updatedAtTs: request.updatedAtTs } : {}),
  version: request.version,
  visibleAfterSeq: request.visibleAfterSeq,
  };
}

export function timelineFreshnessToMap(request: TimelineFreshness): Record<string, unknown> {
  return {
  firstSyncComplete: request.firstSyncComplete,
  ...(request.lastSyncedAt !== undefined ? { lastSyncedAt: request.lastSyncedAt } : {}),
  ...(request.localVersion !== undefined ? { localVersion: request.localVersion } : {}),
  };
}

export function bootstrapHomeTimelineRequestToMap(request: BootstrapHomeTimelineRequest): Record<string, unknown> {
  return {
  conversationLimit: request.conversationLimit,
  };
}

export function openConversationTimelineRequestToMap(request: OpenConversationTimelineRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  messageLimit: request.messageLimit,
  };
}

export function homeTimelineSnapshotToMap(request: HomeTimelineSnapshot): Record<string, unknown> {
  return {
  conversations: request.conversations.map((item) => conversationToMap(item)),
  freshness: timelineFreshnessToMap(request.freshness),
  syncState: request.syncState,
  totalUnread: request.totalUnread,
  };
}

export function conversationTimelineSnapshotToMap(request: ConversationTimelineSnapshot): Record<string, unknown> {
  return {
  ...(request.conversation !== undefined ? { conversation: conversationToMap(request.conversation) } : {}),
  freshness: timelineFreshnessToMap(request.freshness),
  hasMore: request.hasMore,
  messages: request.messages.map((item) => messageToMap(item)),
  };
}

export function conversationListQueryToMap(request: ConversationListQuery): Record<string, unknown> {
  return {
  conversationTypes: request.conversationTypes,
  ...(request.cursor !== undefined ? { cursor: request.cursor } : {}),
  hasDraftOnly: request.hasDraftOnly,
  hasMarkedMessages: request.hasMarkedMessages,
  includeArchived: request.includeArchived,
  ...(request.keyword !== undefined ? { keyword: request.keyword } : {}),
  ...(request.limit !== undefined ? { limit: request.limit } : {}),
  mentionMeOnly: request.mentionMeOnly,
  mutedOnly: request.mutedOnly,
  pinnedOnly: request.pinnedOnly,
  unreadOnly: request.unreadOnly,
  };
}

export function reachDiagnosisRequestToMap(request: ReachDiagnosisRequest): Record<string, unknown> {
  return {
  autoStartSettings: request.autoStartSettings,
  backgroundRestricted: request.backgroundRestricted,
  batteryExempt: request.batteryExempt,
  ...(request.lastExit !== undefined ? { lastExit: request.lastExit } : {}),
  ...(request.lastExitAtMs !== undefined ? { lastExitAtMs: request.lastExitAtMs } : {}),
  ...(request.notificationPermission !== undefined ? { notificationPermission: request.notificationPermission } : {}),
  ...(request.standbyBucket !== undefined ? { standbyBucket: request.standbyBucket } : {}),
  };
}

export function reachCheckToMap(request: ReachCheck): Record<string, unknown> {
  return {
  ...(request.action !== undefined ? { action: request.action } : {}),
  id: request.id,
  status: request.status,
  ...(request.value !== undefined ? { value: request.value } : {}),
  };
}

export function reachDiagnosisToMap(request: ReachDiagnosis): Record<string, unknown> {
  return {
  catchUpAlerts: request.catchUpAlerts,
  checks: request.checks.map((item) => reachCheckToMap(item)),
  ...(request.lastAlertAtMs !== undefined ? { lastAlertAtMs: request.lastAlertAtMs } : {}),
  ...(request.lastRemotePushAtMs !== undefined ? { lastRemotePushAtMs: request.lastRemotePushAtMs } : {}),
  level: request.level,
  report: request.report,
  status: request.status,
  };
}

export function wakeRequestToMap(request: WakeRequest): Record<string, unknown> {
  return {
  budgetMs: request.budgetMs,
  };
}

export function wakeResultToMap(request: WakeResult): Record<string, unknown> {
  return {
  ...(request.nextWakeInMs !== undefined ? { nextWakeInMs: request.nextWakeInMs } : {}),
  online: request.online,
  };
}

export function reachFactsToMap(request: ReachFacts): Record<string, unknown> {
  return {
  powerSaver: request.powerSaver,
  residentRunning: request.residentRunning,
  residentSwitch: request.residentSwitch,
  };
}

export function reachPlanToMap(request: ReachPlan): Record<string, unknown> {
  return {
  backgroundLink: request.backgroundLink,
  level: request.level,
  periodicCatchUp: request.periodicCatchUp,
  };
}

export function reactionEntryToMap(request: ReactionEntry): Record<string, unknown> {
  return {
  count: request.count,
  emoji: request.emoji,
  userIds: request.userIds,
  };
}

export function messageLocalStateToMap(request: MessageLocalState): Record<string, unknown> {
  return {
  failed: request.failed,
  isLocal: request.isLocal,
  pendingUploads: request.pendingUploads.map((item) => mediaSourceToMap(item)),
  sendOriginal: request.sendOriginal,
  sending: request.sending,
  sortTs: request.sortTs,
  uploadProgress: request.uploadProgress,
  uploading: request.uploading,
  };
}

export function messageSearchQueryToMap(request: MessageSearchQuery): Record<string, unknown> {
  return {
  ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
  ...(request.fromTime !== undefined ? { fromTime: request.fromTime } : {}),
  includeRecalled: request.includeRecalled,
  ...(request.keyword !== undefined ? { keyword: request.keyword } : {}),
  kinds: request.kinds,
  limit: request.limit,
  ...(request.senderId !== undefined ? { senderId: request.senderId } : {}),
  ...(request.toTime !== undefined ? { toTime: request.toTime } : {}),
  };
}

export function notificationClearEventToMap(request: NotificationClearEvent): Record<string, unknown> {
  return {
  all: request.all,
  collapseIds: request.collapseIds,
  };
}

export function notificationBadgeEventToMap(request: NotificationBadgeEvent): Record<string, unknown> {
  return {
  count: request.count,
  };
}

export function quietHoursToMap(request: QuietHours): Record<string, unknown> {
  return {
  allowMentions: request.allowMentions,
  endMinute: request.endMinute,
  startMinute: request.startMinute,
  weekdays: request.weekdays,
  };
}

export function userNotificationSettingsToMap(request: UserNotificationSettings): Record<string, unknown> {
  return {
  multiDevice: request.multiDevice,
  preview: request.preview,
  ...(request.quietHours !== undefined ? { quietHours: quietHoursToMap(request.quietHours) } : {}),
  settingsVersion: request.settingsVersion,
  sound: request.sound,
  vibration: request.vibration,
  };
}

export function alertQuietHoursToMap(request: AlertQuietHours): Record<string, unknown> {
  return {
  allowMentions: request.allowMentions,
  enabled: request.enabled,
  endMinute: request.endMinute,
  startMinute: request.startMinute,
  weekdays: request.weekdays,
  };
}

export function notificationAlertPreferencesToMap(request: NotificationAlertPreferences): Record<string, unknown> {
  return {
  multiDevice: request.multiDevice,
  preview: request.preview,
  quietHours: alertQuietHoursToMap(request.quietHours),
  sound: request.sound,
  vibration: request.vibration,
  };
}

export function notificationAlertSaveResultToMap(request: NotificationAlertSaveResult): Record<string, unknown> {
  return {
  saveFailed: request.saveFailed,
  superseded: request.superseded,
  value: notificationAlertPreferencesToMap(request.value),
  };
}

export function updateUserNotificationSettingsRequestToMap(request: UpdateUserNotificationSettingsRequest): Record<string, unknown> {
  return {
  baseSettingsVersion: request.baseSettingsVersion,
  clearQuietHours: request.clearQuietHours,
  ...(request.multiDevice !== undefined ? { multiDevice: request.multiDevice } : {}),
  ...(request.preview !== undefined ? { preview: request.preview } : {}),
  ...(request.quietHours !== undefined ? { quietHours: quietHoursToMap(request.quietHours) } : {}),
  sound: request.sound,
  vibration: request.vibration,
  };
}

export function setNotificationFocusRequestToMap(request: SetNotificationFocusRequest): Record<string, unknown> {
  return {
  ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
  };
}

export function setBackgroundPresenterRequestToMap(request: SetBackgroundPresenterRequest): Record<string, unknown> {
  return {
  attached: request.attached,
  };
}

export function setBadgeContributionRequestToMap(request: SetBadgeContributionRequest): Record<string, unknown> {
  return {
  count: request.count,
  key: request.key,
  };
}

export function setNotificationSnapshotDirectoryRequestToMap(request: SetNotificationSnapshotDirectoryRequest): Record<string, unknown> {
  return {
  ...(request.directory !== undefined ? { directory: request.directory } : {}),
  };
}

export function backgroundRefreshRequestToMap(request: BackgroundRefreshRequest): Record<string, unknown> {
  return {
  budgetMs: request.budgetMs,
  };
}

export function backgroundRefreshResultToMap(request: BackgroundRefreshResult): Record<string, unknown> {
  return {
  completed: request.completed,
  };
}

export function pushTokenInputToMap(request: PushTokenInput): Record<string, unknown> {
  return {
  ...(request.appBundle !== undefined ? { appBundle: request.appBundle } : {}),
  ...(request.appVersion !== undefined ? { appVersion: request.appVersion } : {}),
  ...(request.capabilities !== undefined ? { capabilities: request.capabilities } : {}),
  ...(request.environment !== undefined ? { environment: request.environment } : {}),
  ...(request.locale !== undefined ? { locale: request.locale } : {}),
  platform: request.platform,
  provider: request.provider,
  ...(request.timeZone !== undefined ? { timeZone: request.timeZone } : {}),
  token: request.token,
  };
}

export function clearPushTokenRequestToMap(request: ClearPushTokenRequest): Record<string, unknown> {
  return {
  provider: request.provider,
  };
}

export function setPushPermissionRequestToMap(request: SetPushPermissionRequest): Record<string, unknown> {
  return {
  allowed: request.allowed,
  };
}

export function pushLifecycleStatusToMap(request: PushLifecycleStatus): Record<string, unknown> {
  return {
  configuredProviders: request.configuredProviders,
  ...(request.lastError !== undefined ? { lastError: request.lastError } : {}),
  pendingRevocations: request.pendingRevocations,
  registeredProviders: request.registeredProviders,
  state: request.state,
  };
}

export function handleRemoteMessageRequestToMap(request: HandleRemoteMessageRequest): Record<string, unknown> {
  return {
  ...(request.budgetMs !== undefined ? { budgetMs: request.budgetMs } : {}),
  payload: request.payload,
  provider: request.provider,
  };
}

export function remoteMessageOutcomeToMap(request: RemoteMessageOutcome): Record<string, unknown> {
  return {
  action: request.action,
  ...(request.badge !== undefined ? { badge: request.badge } : {}),
  clearCollapseIds: request.clearCollapseIds,
  ...(request.presentation !== undefined ? { presentation: notificationPresentationToMap(request.presentation) } : {}),
  ...(request.reason !== undefined ? { reason: request.reason } : {}),
  };
}

export function notificationPresentationToMap(request: NotificationPresentation): Record<string, unknown> {
  return {
  body: request.body,
  channel: request.channel,
  collapseId: request.collapseId,
  conversationId: request.conversationId,
  count: request.count,
  messageId: request.messageId,
  ...(request.route !== undefined ? { route: request.route } : {}),
  seq: request.seq,
  sound: request.sound,
  threadId: request.threadId,
  title: request.title,
  vibrate: request.vibrate,
  };
}

export function resolveNotificationTapRequestToMap(request: ResolveNotificationTapRequest): Record<string, unknown> {
  return {
  payload: request.payload,
  };
}

export function notificationTapResultToMap(request: NotificationTapResult): Record<string, unknown> {
  return {
  ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
  ...(request.messageId !== undefined ? { messageId: request.messageId } : {}),
  ...(request.route !== undefined ? { route: request.route } : {}),
  ...(request.seq !== undefined ? { seq: request.seq } : {}),
  };
}

export function conversationVersionToMap(request: ConversationVersion): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  version: request.version,
  };
}

export function syncConversationSummariesRequestToMap(request: SyncConversationSummariesRequest): Record<string, unknown> {
  return {
  knownVersions: request.knownVersions.map((item) => conversationVersionToMap(item)),
  };
}

export function syncConversationSummariesResponseToMap(request: SyncConversationSummariesResponse): Record<string, unknown> {
  return {
  changedConversations: request.changedConversations.map((item) => conversationVersionToMap(item)),
  };
}

export function startupHomeSyncRequestToMap(request: StartupHomeSyncRequest): Record<string, unknown> {
  return {
  backfillVisibleHistories: request.backfillVisibleHistories,
  conversationLimit: request.conversationLimit,
  historyBackfillLimit: request.historyBackfillLimit,
  historyBackfillMaxConversations: request.historyBackfillMaxConversations,
  historyBackfillMaxPagesPerConversation: request.historyBackfillMaxPagesPerConversation,
  startBackgroundConvergence: request.startBackgroundConvergence,
  };
}

export function startupHomeSyncResponseToMap(request: StartupHomeSyncResponse): Record<string, unknown> {
  return {
  backgroundConvergenceStarted: request.backgroundConvergenceStarted,
  coldSyncPerformed: request.coldSyncPerformed,
  ...(request.degradedReason !== undefined ? { degradedReason: request.degradedReason } : {}),
  servedFromLocal: request.servedFromLocal,
  snapshot: homeTimelineSnapshotToMap(request.snapshot),
  };
}

export function createClientResponseToMap(request: CreateClientResponse): Record<string, unknown> {
  return {
  handle: request.handle,
  };
}

export function currentUserIdResponseToMap(request: CurrentUserIdResponse): Record<string, unknown> {
  return {
  userId: request.userId,
  };
}

export function setHeartbeatNatTimeoutRequestToMap(request: SetHeartbeatNatTimeoutRequest): Record<string, unknown> {
  return {
  ...(request.natTimeoutSecs !== undefined ? { natTimeoutSecs: request.natTimeoutSecs } : {}),
  };
}

export function heartbeatEffectiveIntervalResponseToMap(request: HeartbeatEffectiveIntervalResponse): Record<string, unknown> {
  return {
  connected: request.connected,
  ...(request.intervalMs !== undefined ? { intervalMs: request.intervalMs } : {}),
  ...(request.intervalSecs !== undefined ? { intervalSecs: request.intervalSecs } : {}),
  };
}

export function setConnectTokenRefresherRequestToMap(request: SetConnectTokenRefresherRequest): Record<string, unknown> {
  return {
  enabled: request.enabled,
  };
}

export function completeConnectTokenRefreshRequestToMap(request: CompleteConnectTokenRefreshRequest): Record<string, unknown> {
  return {
  requestId: request.requestId,
  ...(request.token !== undefined ? { token: request.token } : {}),
  };
}

export function setProtocolModeRequestToMap(request: SetProtocolModeRequest): Record<string, unknown> {
  return {
  mode: request.mode,
  };
}

export function networkChangeRequestToMap(request: NetworkChangeRequest): Record<string, unknown> {
  return {
  available: request.available,
  ...(request.interface !== undefined ? { interface: request.interface } : {}),
  expensive: request.expensive,
  metered: request.metered,
  ...(request.reason !== undefined ? { reason: request.reason } : {}),
  ...(request.fingerprintHint !== undefined ? { fingerprintHint: request.fingerprintHint } : {}),
  };
}

export function connectionStatusToMap(request: ConnectionStatus): Record<string, unknown> {
  return {
  phase: request.phase,
  ...(request.quality !== undefined ? { quality: request.quality } : {}),
  ...(request.protocol !== undefined ? { protocol: request.protocol } : {}),
  ...(request.endpointRevision !== undefined ? { endpointRevision: request.endpointRevision } : {}),
  ...(request.rttMs !== undefined ? { rttMs: request.rttMs } : {}),
  attempt: request.attempt,
  ...(request.nextRetryAt !== undefined ? { nextRetryAt: request.nextRetryAt } : {}),
  ...(request.reason !== undefined ? { reason: request.reason } : {}),
  developmentMode: request.developmentMode,
  };
}

export function serverClockResponseToMap(request: ServerClockResponse): Record<string, unknown> {
  return {
  offsetMs: request.offsetMs,
  estimated: request.estimated,
  };
}

export function deviceConnectionQualityToMap(request: DeviceConnectionQuality): Record<string, unknown> {
  return {
  rttMs: request.rttMs,
  packetLossRate: request.packetLossRate,
  lastMeasuredAt: request.lastMeasuredAt,
  networkType: request.networkType,
  signalStrength: request.signalStrength,
  };
}

export function devicePresenceToMap(request: DevicePresence): Record<string, unknown> {
  return {
  deviceId: request.deviceId,
  platform: request.platform,
  model: request.model,
  osVersion: request.osVersion,
  lastActiveTimeMs: request.lastActiveTimeMs,
  priority: request.priority,
  tokenVersion: request.tokenVersion,
  ...(request.connectionQuality !== undefined ? { connectionQuality: deviceConnectionQualityToMap(request.connectionQuality) } : {}),
  conversationId: request.conversationId,
  gatewayId: request.gatewayId,
  serverId: request.serverId,
  };
}

export function presenceFreshnessToMap(request: PresenceFreshness): Record<string, unknown> {
  return {
  ...(request.localVersion !== undefined ? { localVersion: request.localVersion } : {}),
  ...(request.lastSyncedAt !== undefined ? { lastSyncedAt: request.lastSyncedAt } : {}),
  firstSyncComplete: request.firstSyncComplete,
  };
}

export function userPresenceToMap(request: UserPresence): Record<string, unknown> {
  return {
  userId: request.userId,
  isOnline: request.isOnline,
  status: request.status,
  lastSeenMs: request.lastSeenMs,
  devices: request.devices.map((item) => devicePresenceToMap(item)),
  ...(request.display !== undefined ? { display: request.display } : {}),
  freshness: presenceFreshnessToMap(request.freshness),
  };
}

export function batchGetUserPresenceResponseToMap(request: BatchGetUserPresenceResponse): Record<string, unknown> {
  return {
  presences: request.presences.map((item) => userPresenceToMap(item)),
  };
}

export function setAppStateRequestToMap(request: SetAppStateRequest): Record<string, unknown> {
  return {
  appState: request.appState,
  };
}

export function sdkVersionToMap(request: SdkVersion): Record<string, unknown> {
  return {
  version: request.version,
  ...(request.runtime !== undefined ? { runtime: request.runtime } : {}),
  };
}

export function ffiContractVersionToMap(request: FfiContractVersion): Record<string, unknown> {
  return {
  version: request.version,
  };
}

export function dataRootResponseToMap(request: DataRootResponse): Record<string, unknown> {
  return {
  dataRoot: request.dataRoot,
  developmentMode: request.developmentMode,
  ...(request.appId !== undefined ? { appId: request.appId } : {}),
  };
}

export function runtimeHealthResponseToMap(request: RuntimeHealthResponse): Record<string, unknown> {
  return {
  metricsEnabled: request.metricsEnabled,
  state: request.state,
  stateCode: request.stateCode,
  sessionGeneration: request.sessionGeneration,
  rawSubscriberDroppedTotal: request.rawSubscriberDroppedTotal,
  metricsJson: request.metricsJson,
  };
}

export function userRefToMap(request: UserRef): Record<string, unknown> {
  return {
  userId: request.userId,
  };
}

export function conversationMemberRequestToMap(request: ConversationMemberRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  user: userRefToMap(request.user),
  };
}

export function conversationMemberResponseToMap(request: ConversationMemberResponse): Record<string, unknown> {
  return {
  ...(request.member !== undefined ? { member: conversationParticipantToMap(request.member) } : {}),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function displayNameToMap(request: DisplayName): Record<string, unknown> {
  return {
  kind: request.kind,
  ...(request.text !== undefined ? { text: request.text } : {}),
  ...(request.source !== undefined ? { source: request.source } : {}),
  ...(request.names !== undefined ? { names: request.names } : {}),
  ...(request.total !== undefined ? { total: request.total } : {}),
  ...(request.entity !== undefined ? { entity: request.entity } : {}),
  ...(request.idTail !== undefined ? { idTail: request.idTail } : {}),
  };
}

export function conversationUnreadStateToMap(request: ConversationUnreadState): Record<string, unknown> {
  return {
  unreadCount: request.unreadCount,
  mentionCount: request.mentionCount,
  mentionMe: request.mentionMe,
  lastReadSeq: request.lastReadSeq,
  maxSeq: request.maxSeq,
  hasUnread: request.hasUnread,
  needsAttention: request.needsAttention,
  };
}

export function updateConversationDraftRequestToMap(request: UpdateConversationDraftRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  ...(request.draft !== undefined ? { draft: request.draft } : {}),
  };
}

export function conversationLookupResponseToMap(request: ConversationLookupResponse): Record<string, unknown> {
  return {
  ...(request.conversation !== undefined ? { conversation: conversationToMap(request.conversation) } : {}),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function listConversationsResponseToMap(request: ListConversationsResponse): Record<string, unknown> {
  return {
  conversations: request.conversations.map((item) => conversationToMap(item)),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function conversationTotalUnreadResponseToMap(request: ConversationTotalUnreadResponse): Record<string, unknown> {
  return {
  totalUnread: request.totalUnread,
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function openTimelineViewRequestToMap(request: OpenTimelineViewRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  messageLimit: request.messageLimit,
  ...(request.anchor !== undefined ? { anchor: timelineAnchorToMap(request.anchor) } : {}),
  };
}

export function timelineAnchorToMap(request: TimelineAnchor): Record<string, unknown> {
  return {
  ...(request.messageId !== undefined ? { messageId: request.messageId } : {}),
  ...(request.seq !== undefined ? { seq: request.seq } : {}),
  };
}

export function openConversationListViewRequestToMap(request: OpenConversationListViewRequest): Record<string, unknown> {
  return {
  conversationLimit: request.conversationLimit,
  };
}

export function loadOlderTimelineViewRequestToMap(request: LoadOlderTimelineViewRequest): Record<string, unknown> {
  return {
  viewId: request.viewId,
  messageLimit: request.messageLimit,
  };
}

export function loadNewerTimelineViewRequestToMap(request: LoadNewerTimelineViewRequest): Record<string, unknown> {
  return {
  viewId: request.viewId,
  messageLimit: request.messageLimit,
  };
}

export function timelineViewRequestToMap(request: TimelineViewRequest): Record<string, unknown> {
  return {
  viewId: request.viewId,
  };
}

export function prefetchGalleryRequestToMap(request: PrefetchGalleryRequest): Record<string, unknown> {
  return {
  viewId: request.viewId,
  messageId: request.messageId,
  };
}

export function closeViewRequestToMap(request: CloseViewRequest): Record<string, unknown> {
  return {
  viewId: request.viewId,
  };
}

export function timelineViewSnapshotToMap(request: TimelineViewSnapshot): Record<string, unknown> {
  return {
  ...(request.conversation !== undefined ? { conversation: conversationToMap(request.conversation) } : {}),
  messages: request.messages.map((item) => messageToMap(item)),
  hasOlder: request.hasOlder,
  hasNewer: request.hasNewer,
  attachedToLatest: request.attachedToLatest,
  ...(request.anchorKey !== undefined ? { anchorKey: request.anchorKey } : {}),
  ...(request.freshness !== undefined ? { freshness: timelineFreshnessToMap(request.freshness) } : {}),
  };
}

export function viewSnapshotToMap(request: ViewSnapshot): Record<string, unknown> {
  return {
  viewType: request.viewType,
  data: request.data,
  };
}

export function viewOpenResponseToMap(request: ViewOpenResponse): Record<string, unknown> {
  return {
  viewId: request.viewId,
  revision: request.revision,
  snapshot: viewSnapshotToMap(request.snapshot),
  };
}

export function viewDeltaOpToMap(request: ViewDeltaOp): Record<string, unknown> {
  return {
  op: request.op,
  key: request.key,
  index: request.index,
  ...(request.fromIndex !== undefined ? { fromIndex: request.fromIndex } : {}),
  item: request.item,
  };
}

export function viewDeltaToMap(request: ViewDelta): Record<string, unknown> {
  return {
  viewType: request.viewType,
  ...(request.prepend !== undefined ? { prepend: request.prepend.map((item) => messageToMap(item)) } : {}),
  ...(request.append !== undefined ? { append: request.append.map((item) => messageToMap(item)) } : {}),
  ...(request.upsert !== undefined ? { upsert: request.upsert.map((item) => messageToMap(item)) } : {}),
  ...(request.remove !== undefined ? { remove: request.remove } : {}),
  ...(request.reorder !== undefined ? { reorder: request.reorder } : {}),
  hasOlder: request.hasOlder,
  hasNewer: request.hasNewer,
  attachedToLatest: request.attachedToLatest,
  ...(request.conversation !== undefined ? { conversation: conversationToMap(request.conversation) } : {}),
  ...(request.ops !== undefined ? { ops: request.ops.map((item) => viewDeltaOpToMap(item)) } : {}),
  ...(request.totalUnread !== undefined ? { totalUnread: request.totalUnread } : {}),
  ...(request.syncState !== undefined ? { syncState: request.syncState } : {}),
  };
}

export function viewUpdateToMap(request: ViewUpdate): Record<string, unknown> {
  return {
  viewId: request.viewId,
  revision: request.revision,
  kind: request.kind,
  ...(request.snapshot !== undefined ? { snapshot: viewSnapshotToMap(request.snapshot) } : {}),
  ...(request.delta !== undefined ? { delta: viewDeltaToMap(request.delta) } : {}),
  };
}

export function timelineViewPageResponseToMap(request: TimelineViewPageResponse): Record<string, unknown> {
  return {
  viewId: request.viewId,
  loadedCount: request.loadedCount,
  revision: request.revision,
  };
}

export function closeViewResponseToMap(request: CloseViewResponse): Record<string, unknown> {
  return {
  closed: request.closed,
  };
}

export function conversationHistoryBackfillRequestToMap(request: ConversationHistoryBackfillRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  ...(request.limit !== undefined ? { limit: request.limit } : {}),
  ...(request.maxPages !== undefined ? { maxPages: request.maxPages } : {}),
  };
}

export function conversationHistoryBackfillResponseToMap(request: ConversationHistoryBackfillResponse): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  pagesLoaded: request.pagesLoaded,
  oldestSeqBefore: request.oldestSeqBefore,
  oldestSeqAfter: request.oldestSeqAfter,
  hasMore: request.hasMore,
  completed: request.completed,
  };
}

export function messageRetentionStateToMap(request: MessageRetentionState): Record<string, unknown> {
  return {
  lifecycle: request.lifecycle,
  contentVisibility: request.contentVisibility,
  ...(request.firstTriggeredAt !== undefined ? { firstTriggeredAt: request.firstTriggeredAt } : {}),
  ...(request.expireAt !== undefined ? { expireAt: request.expireAt } : {}),
  ...(request.expiredAt !== undefined ? { expiredAt: request.expiredAt } : {}),
  ...(request.purgedAt !== undefined ? { purgedAt: request.purgedAt } : {}),
  };
}

export function openedMessageToMap(request: OpenedMessage): Record<string, unknown> {
  return {
  expired: request.expired,
  ...(request.text !== undefined ? { text: request.text } : {}),
  ...(request.imageBase64 !== undefined ? { imageBase64: request.imageBase64 } : {}),
  ...(request.firstTriggeredAt !== undefined ? { firstTriggeredAt: request.firstTriggeredAt } : {}),
  ...(request.expireAt !== undefined ? { expireAt: request.expireAt } : {}),
  remainingMs: request.remainingMs,
  };
}

export function readReceiptMembersPageToMap(request: ReadReceiptMembersPage): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  serverMsgId: request.serverMsgId,
  available: request.available,
  ...(request.summary !== undefined ? { summary: messageReadSummaryToMap(request.summary) } : {}),
  userIds: request.userIds,
  ...(request.nextCursor !== undefined ? { nextCursor: request.nextCursor } : {}),
  hasMore: request.hasMore,
  };
}

export function messageLookupResponseToMap(request: MessageLookupResponse): Record<string, unknown> {
  return {
  ...(request.message !== undefined ? { message: messageToMap(request.message) } : {}),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function messageContentToMap(request: MessageContent): Record<string, unknown> {
  return {
  contentType: request.contentType,
  data: request.data,
  };
}

export function messageReadSummaryToMap(request: MessageReadSummary): Record<string, unknown> {
  return {
  readCount: request.readCount,
  unreadCount: request.unreadCount,
  total: request.total,
  };
}

export function messageReceiptViewToMap(request: MessageReceiptView): Record<string, unknown> {
  return {
  status: request.status,
  ...(request.readSummary !== undefined ? { readSummary: messageReadSummaryToMap(request.readSummary) } : {}),
  };
}

export function messageKeyToMap(request: MessageKey): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  senderId: request.senderId,
  clientMsgId: request.clientMsgId,
  };
}

export function confirmationRequestToMap(request: ConfirmationRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  senderId: request.senderId,
  clientMsgId: request.clientMsgId,
  timeoutMs: request.timeoutMs,
  };
}

export function sendConfirmationToMap(request: SendConfirmation): Record<string, unknown> {
  return {
  state: request.state,
  ...(request.serverId !== undefined ? { serverId: request.serverId } : {}),
  ...(request.conversationSeq !== undefined ? { conversationSeq: request.conversationSeq } : {}),
  ...(request.reason !== undefined ? { reason: request.reason } : {}),
  };
}

export function bodyLinkTargetToMap(request: BodyLinkTarget): Record<string, unknown> {
  return {
  url: request.url,
  host: request.host,
  activation: request.activation,
  };
}

export function bodyLinkRangeToMap(request: BodyLinkRange): Record<string, unknown> {
  return {
  start: request.start,
  length: request.length,
  };
}

export function bodyLinkToMap(request: BodyLink): Record<string, unknown> {
  return {
  path: request.path,
  ...(request.range !== undefined ? { range: bodyLinkRangeToMap(request.range) } : {}),
  rawUrl: request.rawUrl,
  target: bodyLinkTargetToMap(request.target),
  };
}

export function createTextMessageRequestToMap(request: CreateTextMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  text: request.text,
  mentionUsers: (request.mentionUsers ?? []),
  mentionAll: request.mentionAll ?? false,
  };
}

export function sendErrorDetailToMap(request: SendErrorDetail): Record<string, unknown> {
  return {
  code: request.code,
  reason: request.reason,
  message: request.message,
  track: request.track,
  };
}

export function sendMessageResponseToMap(request: SendMessageResponse): Record<string, unknown> {
  return {
  ackId: request.ackId,
  serverId: request.serverId,
  clientMsgId: request.clientMsgId,
  conversationId: request.conversationId,
  seq: request.seq,
  timestamp: request.timestamp,
  success: request.success,
  ...(request.stage !== undefined ? { stage: request.stage } : {}),
  errorCode: request.errorCode,
  errorMessage: request.errorMessage,
  ...(request.errorDetail !== undefined ? { errorDetail: sendErrorDetailToMap(request.errorDetail) } : {}),
  };
}

export function listMessagesRequestToMap(request: ListMessagesRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  beforeSeq: request.beforeSeq,
  limit: request.limit,
  };
}

export function listMessagesResponseToMap(request: ListMessagesResponse): Record<string, unknown> {
  return {
  messages: request.messages.map((item) => messageToMap(item)),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function messageReadReceiptMembersRequestToMap(request: MessageReadReceiptMembersRequest): Record<string, unknown> {
  return {
  payload: request.payload,
  };
}

export function forwardMessagesRequestToMap(request: ForwardMessagesRequest): Record<string, unknown> {
  return {
  targetIds: request.targetIds,
  sourceMessageIds: request.sourceMessageIds,
  merge: request.merge,
  ...(request.forwardTitle !== undefined ? { forwardTitle: request.forwardTitle } : {}),
  ...(request.deliveredKeys !== undefined ? { deliveredKeys: request.deliveredKeys } : {}),
  };
}

export function forwardRefusalToMap(request: ForwardRefusal): Record<string, unknown> {
  return {
  scope: request.scope,
  messageIds: request.messageIds,
  };
}

export function forwardMessagesResponseToMap(request: ForwardMessagesResponse): Record<string, unknown> {
  return {
  failedTargetIds: request.failedTargetIds,
  deliveredKeys: request.deliveredKeys,
  ...(request.refusal !== undefined ? { refusal: forwardRefusalToMap(request.refusal) } : {}),
  };
}

export function messageActionAvailabilityRequestToMap(request: MessageActionAvailabilityRequest): Record<string, unknown> {
  return {
  messageId: request.messageId,
  multiSelectMode: request.multiSelectMode,
  isPending: request.isPending,
  isFailed: request.isFailed,
  isPinned: request.isPinned,
  isConnected: request.isConnected,
  };
}

export function messageActionAvailabilityToMap(request: MessageActionAvailability): Record<string, unknown> {
  return {
  canReply: request.canReply,
  canForward: request.canForward,
  canCopy: request.canCopy,
  canEdit: request.canEdit,
  canDelete: request.canDelete,
  canRecall: request.canRecall,
  canPin: request.canPin,
  canUnpin: request.canUnpin,
  canReact: request.canReact,
  canMultiSelect: request.canMultiSelect,
  canSave: request.canSave,
  canResend: request.canResend,
  };
}

export function mediaSourceInfoToMap(request: MediaSourceInfo): Record<string, unknown> {
  return {
  ...(request.uuid !== undefined ? { uuid: request.uuid } : {}),
  ...(request.imageId !== undefined ? { imageId: request.imageId } : {}),
  ...(request.url !== undefined ? { url: request.url } : {}),
  ...(request.mimeType !== undefined ? { mimeType: request.mimeType } : {}),
  ...(request.size !== undefined ? { size: request.size } : {}),
  ...(request.width !== undefined ? { width: request.width } : {}),
  ...(request.height !== undefined ? { height: request.height } : {}),
  ...(request.blurhash !== undefined ? { blurhash: request.blurhash } : {}),
  ...(request.durationMs !== undefined ? { durationMs: request.durationMs } : {}),
  ...(request.localPath !== undefined ? { localPath: request.localPath } : {}),
  ...(request.placeholderDataUrl !== undefined ? { placeholderDataUrl: request.placeholderDataUrl } : {}),
  };
}

export function textContentPayloadToMap(request: TextContentPayload): Record<string, unknown> {
  return {
  text: request.text,
  };
}

export function imageContentPayloadToMap(request: ImageContentPayload): Record<string, unknown> {
  return {
  ...(request.imageId !== undefined ? { imageId: request.imageId } : {}),
  ...(request.source !== undefined ? { source: mediaSourceInfoToMap(request.source) } : {}),
  ...(request.thumbnail !== undefined ? { thumbnail: mediaSourceInfoToMap(request.thumbnail) } : {}),
  ...(request.description !== undefined ? { description: request.description } : {}),
  };
}

export function imageGroupItemToMap(request: ImageGroupItem): Record<string, unknown> {
  return {
  source: mediaSourceToMap(request.source),
  ...(request.url !== undefined ? { url: request.url } : {}),
  ...(request.title !== undefined ? { title: request.title } : {}),
  ...(request.width !== undefined ? { width: request.width } : {}),
  ...(request.height !== undefined ? { height: request.height } : {}),
  };
}

export function imageGroupContentPayloadToMap(request: ImageGroupContentPayload): Record<string, unknown> {
  return {
  images: request.images.map((item) => imageGroupItemToMap(item)),
  ...(request.title !== undefined ? { title: request.title } : {}),
  };
}

export function videoContentPayloadToMap(request: VideoContentPayload): Record<string, unknown> {
  return {
  ...(request.videoId !== undefined ? { videoId: request.videoId } : {}),
  ...(request.source !== undefined ? { source: mediaSourceInfoToMap(request.source) } : {}),
  ...(request.cover !== undefined ? { cover: mediaSourceInfoToMap(request.cover) } : {}),
  ...(request.description !== undefined ? { description: request.description } : {}),
  ...(request.localPath !== undefined ? { localPath: request.localPath } : {}),
  };
}

export function audioContentPayloadToMap(request: AudioContentPayload): Record<string, unknown> {
  return {
  ...(request.audioId !== undefined ? { audioId: request.audioId } : {}),
  ...(request.source !== undefined ? { source: mediaSourceInfoToMap(request.source) } : {}),
  ...(request.durationMs !== undefined ? { durationMs: request.durationMs } : {}),
  ...(request.localPath !== undefined ? { localPath: request.localPath } : {}),
  };
}

export function fileContentPayloadToMap(request: FileContentPayload): Record<string, unknown> {
  return {
  ...(request.fileId !== undefined ? { fileId: request.fileId } : {}),
  ...(request.name !== undefined ? { name: request.name } : {}),
  ...(request.url !== undefined ? { url: request.url } : {}),
  ...(request.mimeType !== undefined ? { mimeType: request.mimeType } : {}),
  ...(request.size !== undefined ? { size: request.size } : {}),
  ...(request.localPath !== undefined ? { localPath: request.localPath } : {}),
  };
}

export function emojiContentPayloadToMap(request: EmojiContentPayload): Record<string, unknown> {
  return {
  emoji: request.emoji,
  };
}

export function stickerContentPayloadToMap(request: StickerContentPayload): Record<string, unknown> {
  return {
  stickerId: request.stickerId,
  ...(request.packageId !== undefined ? { packageId: request.packageId } : {}),
  ...(request.url !== undefined ? { url: request.url } : {}),
  ...(request.width !== undefined ? { width: request.width } : {}),
  ...(request.height !== undefined ? { height: request.height } : {}),
  ...(request.format !== undefined ? { format: request.format } : {}),
  };
}

export function forwardSourceMessageToMap(request: ForwardSourceMessage): Record<string, unknown> {
  return {
  sourceMessageId: request.sourceMessageId,
  ...(request.sourceConversationId !== undefined ? { sourceConversationId: request.sourceConversationId } : {}),
  ...(request.sourceSenderId !== undefined ? { sourceSenderId: request.sourceSenderId } : {}),
  ...(request.plainText !== undefined ? { plainText: request.plainText } : {}),
  };
}

export function appCardActionPayloadToMap(request: AppCardActionPayload): Record<string, unknown> {
  return {
  id: request.id,
  label: request.label,
  actionType: request.actionType,
  target: request.target,
  attributes: request.attributes,
  };
}

export function appCardContentPayloadToMap(request: AppCardContentPayload): Record<string, unknown> {
  return {
  appId: request.appId,
  cardType: request.cardType,
  title: request.title,
  subtitle: request.subtitle,
  summary: request.summary,
  thumbnailUrl: request.thumbnailUrl,
  payloadSchema: request.payloadSchema,
  payload: request.payload,
  actions: request.actions.map((item) => appCardActionPayloadToMap(item)),
  attributes: request.attributes,
  };
}

export function forwardContentPayloadToMap(request: ForwardContentPayload): Record<string, unknown> {
  return {
  merge: request.merge,
  ...(request.title !== undefined ? { title: request.title } : {}),
  sourceMessages: request.sourceMessages.map((item) => forwardSourceMessageToMap(item)),
  };
}

export function messageBuildCatalogEntryToMap(request: MessageBuildCatalogEntry): Record<string, unknown> {
  return {
  op: request.op,
  method: request.method,
  requestType: request.requestType,
  contentType: request.contentType,
  messageType: request.messageType,
  summary: request.summary,
  stability: request.stability,
  };
}

export function listMessageBuildCatalogResponseToMap(request: ListMessageBuildCatalogResponse): Record<string, unknown> {
  return {
  entries: request.entries.map((item) => messageBuildCatalogEntryToMap(item)),
  };
}

export function buildTypedMessageRequestToMap(request: BuildTypedMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  op: request.op,
  data: request.data,
  };
}

export function buildTextMessageRequestToMap(request: BuildTextMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  text: request.text,
  mentionUsers: (request.mentionUsers ?? []),
  mentionAll: request.mentionAll ?? false,
  };
}

export function buildQuoteMessageRequestToMap(request: BuildQuoteMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  quotedMessageId: request.quotedMessageId,
  text: request.text,
  ...(request.quotedSenderId !== undefined ? { quotedSenderId: request.quotedSenderId } : {}),
  ...(request.quotedTextPreview !== undefined ? { quotedTextPreview: request.quotedTextPreview } : {}),
  quotedContent: messageContentToWireMap(request.quotedContent),
  };
}

export function buildThreadReplyMessageRequestToMap(request: BuildThreadReplyMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  threadId: request.threadId,
  text: request.text,
  };
}

export function buildForwardMessageRequestToMap(request: BuildForwardMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  merge: request.merge,
  title: request.title,
  sourceMessages: request.sourceMessages.map((item) => messageToMap(item)),
  };
}

export function buildImageMessageRequestToMap(request: BuildImageMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  source: mediaSourceToMap(request.source),
  ...(request.payload !== undefined ? { payload: imageContentPayloadToMap(request.payload) } : {}),
  sendOriginal: request.sendOriginal,
  };
}

export function buildImageGroupMessageRequestToMap(request: BuildImageGroupMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  payload: imageGroupContentPayloadToMap(request.payload),
  sendOriginal: request.sendOriginal,
  };
}

export function buildVideoMessageRequestToMap(request: BuildVideoMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  source: mediaSourceToMap(request.source),
  ...(request.payload !== undefined ? { payload: videoContentPayloadToMap(request.payload) } : {}),
  };
}

export function buildAudioMessageRequestToMap(request: BuildAudioMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  source: mediaSourceToMap(request.source),
  ...(request.payload !== undefined ? { payload: audioContentPayloadToMap(request.payload) } : {}),
  };
}

export function buildFileMessageRequestToMap(request: BuildFileMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  source: mediaSourceToMap(request.source),
  ...(request.payload !== undefined ? { payload: fileContentPayloadToMap(request.payload) } : {}),
  };
}

export function buildEmojiMessageRequestToMap(request: BuildEmojiMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  emoji: request.emoji,
  };
}

export function buildLocationMessageRequestToMap(request: BuildLocationMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  latitude: request.latitude,
  longitude: request.longitude,
  ...(request.title !== undefined ? { title: request.title } : {}),
  ...(request.address !== undefined ? { address: request.address } : {}),
  };
}

export function buildStickerMessageRequestToMap(request: BuildStickerMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  stickerId: request.stickerId,
  ...(request.packageId !== undefined ? { packageId: request.packageId } : {}),
  ...(request.payload !== undefined ? { payload: stickerContentPayloadToMap(request.payload) } : {}),
  };
}

export function buildLinkCardMessageRequestToMap(request: BuildLinkCardMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  url: request.url,
  ...(request.title !== undefined ? { title: request.title } : {}),
  ...(request.description !== undefined ? { description: request.description } : {}),
  ...(request.thumbnailUrl !== undefined ? { thumbnailUrl: request.thumbnailUrl } : {}),
  ...(request.siteName !== undefined ? { siteName: request.siteName } : {}),
  };
}

export function buildCardMessageRequestToMap(request: BuildCardMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  id: request.id,
  ...(request.cardType !== undefined ? { cardType: request.cardType } : {}),
  ...(request.title !== undefined ? { title: request.title } : {}),
  ...(request.subtitle !== undefined ? { subtitle: request.subtitle } : {}),
  ...(request.avatar !== undefined ? { avatar: request.avatar } : {}),
  attributes: request.attributes,
  };
}

export function buildRichDocMessageRequestToMap(request: BuildRichDocMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  docJson: request.docJson,
  contentSchema: request.contentSchema,
  plainText: request.plainText,
  ...(request.inputFormat !== undefined ? { inputFormat: request.inputFormat } : {}),
  ...(request.inputFormatVersion !== undefined ? { inputFormatVersion: request.inputFormatVersion } : {}),
  sourcePayload: request.sourcePayload,
  ...(request.title !== undefined ? { title: request.title } : {}),
  ...(request.searchText !== undefined ? { searchText: request.searchText } : {}),
  ...(request.renderHintsJson !== undefined ? { renderHintsJson: request.renderHintsJson } : {}),
  };
}

export function normalizeRichDocFromMarkdownRequestToMap(request: NormalizeRichDocFromMarkdownRequest): Record<string, unknown> {
  return {
  markdown: request.markdown,
  };
}

export function normalizeRichDocFromHtmlRequestToMap(request: NormalizeRichDocFromHtmlRequest): Record<string, unknown> {
  return {
  html: request.html,
  };
}

export function normalizeRichDocFromDocJsonRequestToMap(request: NormalizeRichDocFromDocJsonRequest): Record<string, unknown> {
  return {
  docJson: request.docJson,
  };
}

export function richDocV2NormalizedToMap(request: RichDocV2Normalized): Record<string, unknown> {
  return {
  docJson: request.docJson,
  contentSchema: request.contentSchema,
  version: request.version,
  plainText: request.plainText,
  searchText: request.searchText,
  renderHints: request.renderHints,
  ...(request.inputFormat !== undefined ? { inputFormat: request.inputFormat } : {}),
  sourcePayload: request.sourcePayload,
  };
}

export function buildSystemMessageRequestToMap(request: BuildSystemMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  eventKind: request.eventKind,
  body: request.body,
  };
}

export function buildNotificationMessageRequestToMap(request: BuildNotificationMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  title: request.title,
  body: request.body,
  };
}

export function buildCustomMessageRequestToMap(request: BuildCustomMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  type: request.type,
  };
}

export function buildPlaceholderMessageRequestToMap(request: BuildPlaceholderMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  reason: request.reason,
  };
}

export function buildWithContentMessageRequestToMap(request: BuildWithContentMessageRequest): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  content: messageContentToWireMap(request.content),
  };
}

export function sdkErrorPayloadToMap(request: SdkErrorPayload): Record<string, unknown> {
  return {
  code: request.code,
  ...(request.machineReason !== undefined ? { machineReason: request.machineReason } : {}),
  message: request.message,
  ...(request.operation !== undefined ? { operation: request.operation } : {}),
  retryable: request.retryable,
  details: request.details,
  ...(request.kind !== undefined ? { kind: request.kind } : {}),
  };
}

export function sdkEventEnvelopeToMap(request: SdkEventEnvelope): Record<string, unknown> {
  return {
  eventId: request.eventId,
  kind: request.kind,
  name: request.name,
  occurredAt: request.occurredAt,
  ...(request.traceId !== undefined ? { traceId: request.traceId } : {}),
  payload: request.payload,
  };
}

export function lifecycleEventToMap(request: LifecycleEvent): Record<string, unknown> {
  return {
  name: request.name,
  operation: request.operation,
  ...(request.userId !== undefined ? { userId: request.userId } : {}),
  ...(request.sessionId !== undefined ? { sessionId: request.sessionId } : {}),
  ...(request.error !== undefined ? { error: sdkErrorPayloadToMap(request.error) } : {}),
  };
}

export function connectionSyncStateEventToMap(request: ConnectionSyncStateEvent): Record<string, unknown> {
  return {
  state: request.state,
  };
}

export function messageReceivedEventToMap(request: MessageReceivedEvent): Record<string, unknown> {
  return {
  message: messageToMap(request.message),
  };
}

export function messageReceivedBatchEventToMap(request: MessageReceivedBatchEvent): Record<string, unknown> {
  return {
  messages: request.messages.map((item) => messageToMap(item)),
  };
}

export function notificationReceivedEventToMap(request: NotificationReceivedEvent): Record<string, unknown> {
  return {
  message: messageToMap(request.message),
  };
}

export function messageSendAckEventToMap(request: MessageSendAckEvent): Record<string, unknown> {
  return {
  ack: sendMessageResponseToMap(request.ack),
  };
}

export function messageSendFailedEventToMap(request: MessageSendFailedEvent): Record<string, unknown> {
  return {
  clientMsgId: request.clientMsgId,
  reason: request.reason,
  ...(request.error !== undefined ? { error: sdkErrorPayloadToMap(request.error) } : {}),
  };
}

export function messageMutationEventToMap(request: MessageMutationEvent): Record<string, unknown> {
  return {
  name: request.name,
  conversationId: request.conversationId,
  ...(request.messageId !== undefined ? { messageId: request.messageId } : {}),
  ...(request.serverMsgId !== undefined ? { serverMsgId: request.serverMsgId } : {}),
  ...(request.userId !== undefined ? { userId: request.userId } : {}),
  ...(request.reason !== undefined ? { reason: request.reason } : {}),
  ...(request.version !== undefined ? { version: request.version } : {}),
  };
}

export function typingEventToMap(request: TypingEvent): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  userId: request.userId,
  typing: request.typing,
  };
}

export function typingAggregateEventToMap(request: TypingAggregateEvent): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  typingUserIds: request.typingUserIds,
  typingCount: request.typingCount,
  };
}

export function readReceiptEventToMap(request: ReadReceiptEvent): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  userId: request.userId,
  readSeq: request.readSeq,
  };
}

export function reactionChangedEventToMap(request: ReactionChangedEvent): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  serverMsgId: request.serverMsgId,
  userId: request.userId,
  emoji: request.emoji,
  action: request.action,
  };
}

export function conversationEventToMap(request: ConversationEvent): Record<string, unknown> {
  return {
  name: request.name,
  ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
  conversationIds: request.conversationIds,
  ...(request.unreadCount !== undefined ? { unreadCount: request.unreadCount } : {}),
  };
}

export function presenceChangedEventToMap(request: PresenceChangedEvent): Record<string, unknown> {
  return {
  ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
  userId: request.userId,
  status: request.status,
  ...(request.display !== undefined ? { display: request.display } : {}),
  extra: request.extra,
  };
}

export function messageCustomEventToMap(request: MessageCustomEvent): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  namespace: request.namespace,
  name: request.name,
  ...(request.version !== undefined ? { version: request.version } : {}),
  payload: request.payload,
  attributes: request.attributes,
  };
}

export function readSummariesChangedEventToMap(request: ReadSummariesChangedEvent): Record<string, unknown> {
  return {
  conversationId: request.conversationId,
  messageIds: request.messageIds,
  };
}

export function progressEventToMap(request: ProgressEvent): Record<string, unknown> {
  return {
  name: request.name,
  operation: request.operation,
  current: request.current,
  total: request.total,
  ...(request.taskId !== undefined ? { taskId: request.taskId } : {}),
  ...(request.detail !== undefined ? { detail: request.detail } : {}),
  };
}

export function syncEventToMap(request: SyncEvent): Record<string, unknown> {
  return {
  name: request.name,
  ...(request.runId !== undefined ? { runId: request.runId } : {}),
  ...(request.trigger !== undefined ? { trigger: request.trigger } : {}),
  ...(request.scope !== undefined ? { scope: request.scope } : {}),
  ...(request.visibility !== undefined ? { visibility: request.visibility } : {}),
  ...(request.reason !== undefined ? { reason: request.reason } : {}),
  ...(request.phase !== undefined ? { phase: request.phase } : {}),
  ...(request.task !== undefined ? { task: request.task } : {}),
  ...(request.stage !== undefined ? { stage: request.stage } : {}),
  ...(request.progress !== undefined ? { progress: request.progress } : {}),
  ...(request.error !== undefined ? { error: sdkErrorPayloadToMap(request.error) } : {}),
  ...(request.droppedEvents !== undefined ? { droppedEvents: request.droppedEvents } : {}),
  };
}

export function pluginRealtimeEventToMap(request: PluginRealtimeEvent): Record<string, unknown> {
  return {
  pluginId: request.pluginId,
  packetType: request.packetType,
  conversationId: request.conversationId,
  payload: request.payload,
  deliveryId: request.deliveryId,
  expiresAtMs: request.expiresAtMs,
  };
}

export function pluginCatalogChangedEventToMap(request: PluginCatalogChangedEvent): Record<string, unknown> {
  return {
  version: request.version,
  };
}

export function pluginCapabilityRequestEventToMap(request: PluginCapabilityRequestEvent): Record<string, unknown> {
  return {
  requestId: request.requestId,
  method: request.method,
  request: request.request,
  };
}

export function pluginBundleEventToMap(request: PluginBundleEvent): Record<string, unknown> {
  return {
  sessionId: request.sessionId,
  ...(request.envelope !== undefined ? { envelope: request.envelope } : {}),
  ...(request.close !== undefined ? { close: request.close } : {}),
  };
}

export function extensionEventToMap(request: ExtensionEvent): Record<string, unknown> {
  return {
  source: request.source,
  eventType: request.eventType,
  payload: request.payload,
  };
}

export function notificationSettingsReadToMap(request: NotificationSettingsRead): Record<string, unknown> {
  return {
  ...(request.value !== undefined ? { value: userNotificationSettingsToMap(request.value) } : {}),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function notificationAlertPreferencesReadToMap(request: NotificationAlertPreferencesRead): Record<string, unknown> {
  return {
  ...(request.value !== undefined ? { value: notificationAlertPreferencesToMap(request.value) } : {}),
  freshness: timelineFreshnessToMap(request.freshness),
  };
}

export function notificationSettingsUpdatedEventToMap(request: NotificationSettingsUpdatedEvent): Record<string, unknown> {
  return {
  settingsVersion: request.settingsVersion,
  };
}

export function pluginUiEvaluationRequestToMap(request: PluginUiEvaluationRequest): Record<string, unknown> {
  return {
  payload: request.payload,
  };
}

export function pluginCapabilityCompletionToMap(request: PluginCapabilityCompletion): Record<string, unknown> {
  return {
  requestId: request.requestId,
  result: request.result,
  };
}

export function pluginProtectedFileReadRequestToMap(request: PluginProtectedFileReadRequest): Record<string, unknown> {
  return {
  requestId: request.requestId,
  };
}

export function pluginProtectedFileToMap(request: PluginProtectedFile): Record<string, unknown> {
  return {
  contentType: request.contentType,
  bytes: request.bytes,
  };
}

export function pluginHostProfileToMap(request: PluginHostProfile): Record<string, unknown> {
  return {
  platform: request.platform,
  kitVocabulary: request.kitVocabulary,
  ...(request.nativeAllowlist !== undefined ? { nativeAllowlist: request.nativeAllowlist } : {}),
  ...(request.sealedKinds !== undefined ? { sealedKinds: request.sealedKinds } : {}),
  protectedViewer: request.protectedViewer,
  flowModalStack: request.flowModalStack,
  bundleRuntime: request.bundleRuntime,
  };
}

export function pluginCommandRequestToMap(request: PluginCommandRequest): Record<string, unknown> {
  return {
  payload: request.payload,
  };
}

export function mediaUploadResponseToMap(request: MediaUploadResponse): Record<string, unknown> {
  return {
  fileId: request.fileId,
  fileName: request.fileName,
  mimeType: request.mimeType,
  size: request.size,
  ...(request.url !== undefined ? { url: request.url } : {}),
  ...(request.cdnUrl !== undefined ? { cdnUrl: request.cdnUrl } : {}),
  };
}

export function deleteMediaFileResponseToMap(request: DeleteMediaFileResponse): Record<string, unknown> {
  return {
  deleted: request.deleted,
  };
}

export function mediaAccessUrlToMap(request: MediaAccessUrl): Record<string, unknown> {
  return {
  url: request.url,
  ...(request.cdnUrl !== undefined ? { cdnUrl: request.cdnUrl } : {}),
  };
}

export function mediaResolvedAccessToMap(request: MediaResolvedAccess): Record<string, unknown> {
  return {
  source: request.source,
  ...(request.localPath !== undefined ? { localPath: request.localPath } : {}),
  ...(request.remote !== undefined ? { remote: mediaAccessUrlToMap(request.remote) } : {}),
  };
}

export function mediaCacheEntryToMap(request: MediaCacheEntry): Record<string, unknown> {
  return {
  fileId: request.fileId,
  localPath: request.localPath,
  mimeType: request.mimeType,
  sizeBytes: request.sizeBytes,
  updatedAtMs: request.updatedAtMs,
  };
}

export function watchMediaCacheRequestToMap(request: WatchMediaCacheRequest): Record<string, unknown> {
  return {
  url: request.url,
  };
}

export function waitMediaCacheCommitRequestToMap(request: WaitMediaCacheCommitRequest): Record<string, unknown> {
  return {
  subscriptionId: request.subscriptionId,
  afterRevision: request.afterRevision,
  };
}

export function closeMediaCacheWatchRequestToMap(request: CloseMediaCacheWatchRequest): Record<string, unknown> {
  return {
  subscriptionId: request.subscriptionId,
  };
}

export function mediaCacheWatchSnapshotToMap(request: MediaCacheWatchSnapshot): Record<string, unknown> {
  return {
  subscriptionId: request.subscriptionId,
  sessionGeneration: request.sessionGeneration,
  mediaKey: request.mediaKey,
  revision: request.revision,
  ...(request.entry !== undefined ? { entry: mediaCacheEntryToMap(request.entry) } : {}),
  };
}

export function mediaCacheCommitWaitToMap(request: MediaCacheCommitWait): Record<string, unknown> {
  return {
  ...(request.snapshot !== undefined ? { snapshot: mediaCacheWatchSnapshotToMap(request.snapshot) } : {}),
  };
}

export function closeMediaCacheWatchResponseToMap(request: CloseMediaCacheWatchResponse): Record<string, unknown> {
  return {
  closed: request.closed,
  };
}

export function mediaCacheStatsToMap(request: MediaCacheStats): Record<string, unknown> {
  return {
  effectiveRoot: request.effectiveRoot,
  defaultRoot: request.defaultRoot,
  maxBytes: request.maxBytes,
  maxBytesIsDefault: request.maxBytesIsDefault,
  totalBytes: request.totalBytes,
  entryCount: request.entryCount,
  cacheApiAvailable: request.cacheApiAvailable,
  };
}

export function userDownloadSubfolderResponseToMap(request: UserDownloadSubfolderResponse): Record<string, unknown> {
  return {
  subfolder: request.subfolder,
  };
}

export function userDownloadSavedPathResponseToMap(request: UserDownloadSavedPathResponse): Record<string, unknown> {
  return {
  ...(request.directory !== undefined ? { directory: request.directory } : {}),
  ...(request.fileName !== undefined ? { fileName: request.fileName } : {}),
  ...(request.savedVia !== undefined ? { savedVia: request.savedVia } : {}),
  verified: request.verified,
  ...(request.path !== undefined ? { path: request.path } : {}),
  };
}

export function userDownloadDirectoryToMap(request: UserDownloadDirectory): Record<string, unknown> {
  return {
  managedByBrowser: request.managedByBrowser,
  supportsPicker: request.supportsPicker,
  directory: request.directory,
  defaultDirectory: request.defaultDirectory,
  ...(request.customDirectory !== undefined ? { customDirectory: request.customDirectory } : {}),
  isCustom: request.isCustom,
  subfolder: request.subfolder,
  };
}

export function userFileDownloadResultToMap(request: UserFileDownloadResult): Record<string, unknown> {
  return {
  ...(request.savedVia !== undefined ? { savedVia: request.savedVia } : {}),
  path: request.path,
  directory: request.directory,
  fileName: request.fileName,
  sizeBytes: request.sizeBytes,
  fromCache: request.fromCache,
  downloadKey: request.downloadKey,
  };
}

export function mediaUploadRecoveryRequestToMap(request: MediaUploadRecoveryRequest): Record<string, unknown> {
  return {
  sourceKind: request.sourceKind,
  };
}

export function mediaUploadRecoveryToMap(request: MediaUploadRecovery): Record<string, unknown> {
  return {
  sameSession: request.sameSession,
  afterRestart: request.afterRestart,
  requiresSourceReselection: request.requiresSourceReselection,
  };
}

export function mediaTransferRequestToMap(request: MediaTransferRequest): Record<string, unknown> {
  return {
  transferId: request.transferId,
  };
}

export function mediaTransferCancellationToMap(request: MediaTransferCancellation): Record<string, unknown> {
  return {
  cancelled: request.cancelled,
  };
}

export function mediaUploadOptionsToMap(request: MediaUploadOptions): Record<string, unknown> {
  return {
  ...(request.transferId !== undefined ? { transferId: request.transferId } : {}),
  ...(request.chunkSize !== undefined ? { chunkSize: request.chunkSize } : {}),
  ...(request.purpose !== undefined ? { purpose: request.purpose } : {}),
  };
}

export function attachmentCandidateToMap(request: AttachmentCandidate): Record<string, unknown> {
  return {
  name: request.name,
  ...(request.mimeType !== undefined ? { mimeType: request.mimeType } : {}),
  sizeBytes: request.sizeBytes,
  headerBase64: request.headerBase64,
  source: request.source,
  };
}

export function planAttachmentsRequestToMap(request: PlanAttachmentsRequest): Record<string, unknown> {
  return {
  candidates: request.candidates.map((item) => attachmentCandidateToMap(item)),
  };
}

export function attachmentPlanMessageToMap(request: AttachmentPlanMessage): Record<string, unknown> {
  return {
  index: request.index,
  kind: request.kind,
  };
}

export function attachmentRejectionToMap(request: AttachmentRejection): Record<string, unknown> {
  return {
  index: request.index,
  reasonCode: request.reasonCode,
  ...(request.limit !== undefined ? { limit: request.limit } : {}),
  };
}

export function attachmentPlanToMap(request: AttachmentPlan): Record<string, unknown> {
  return {
  album: request.album,
  messages: request.messages.map((item) => attachmentPlanMessageToMap(item)),
  rejected: request.rejected.map((item) => attachmentRejectionToMap(item)),
  };
}

export function copyableImageRequestToMap(request: CopyableImageRequest): Record<string, unknown> {
  return {
  messageId: request.messageId,
  ...(request.imageIndex !== undefined ? { imageIndex: request.imageIndex } : {}),
  quoted: request.quoted,
  };
}

export function copyableImageResponseToMap(request: CopyableImageResponse): Record<string, unknown> {
  return {
  pngBase64: request.pngBase64,
  width: request.width,
  height: request.height,
  };
}

export function saveMessageMediaRequestToMap(request: SaveMessageMediaRequest): Record<string, unknown> {
  return {
  messageId: request.messageId,
  ...(request.imageIndex !== undefined ? { imageIndex: request.imageIndex } : {}),
  ...(request.targetDirectory !== undefined ? { targetDirectory: request.targetDirectory } : {}),
  };
}

export function mediaSavePlanItemToMap(request: MediaSavePlanItem): Record<string, unknown> {
  return {
  ...(request.fileId !== undefined ? { fileId: request.fileId } : {}),
  ...(request.url !== undefined ? { url: request.url } : {}),
  fileName: request.fileName,
  downloadKey: request.downloadKey,
  kind: request.kind,
  };
}

export function mediaSavePlanResponseToMap(request: MediaSavePlanResponse): Record<string, unknown> {
  return {
  items: request.items.map((item) => mediaSavePlanItemToMap(item)),
  };
}

export function savedMediaFileToMap(request: SavedMediaFile): Record<string, unknown> {
  return {
  path: request.path,
  directory: request.directory,
  fileName: request.fileName,
  sizeBytes: request.sizeBytes,
  fromCache: request.fromCache,
  downloadKey: request.downloadKey,
  };
}

export function saveMessageMediaResponseToMap(request: SaveMessageMediaResponse): Record<string, unknown> {
  return {
  saved: request.saved.map((item) => savedMediaFileToMap(item)),
  };
}

export function mediaSavedKeyRequestToMap(request: MediaSavedKeyRequest): Record<string, unknown> {
  return {
  messageId: request.messageId,
  };
}

export function mediaSavedKeyResponseToMap(request: MediaSavedKeyResponse): Record<string, unknown> {
  return {
  ...(request.downloadKey !== undefined ? { downloadKey: request.downloadKey } : {}),
  };
}

export function mediaSourceToMap(request: MediaSource): Record<string, unknown> {
  return {
  kind: request.kind,
  value: request.value,
  };
}



export function sendMessageRequestToMap(request: SendMessageRequest): Record<string, unknown> {
  return { message: messageToWireMap(request.message), ...(request.expectedUserId === undefined ? {} : { expectedUserId: request.expectedUserId }) };
}

export function messageToWireMap(message: Message): Record<string, unknown> {
  const content: Record<string, unknown> | undefined = message.content
    ? {
        contentType: message.content.contentType,
        ...message.content.data,
      }
    : undefined;
  return {
    serverId: message.serverId,
    clientMsgId: message.clientMsgId,
    conversationId: message.conversationId,
    conversationType: message.conversationType,
    channelId: message.channelId,
    senderId: message.senderId,
    source: message.source,
    conversationSeq: message.conversationSeq,
    createdAt: message.createdAt,
    clientCreatedAt: message.clientCreatedAt,
    messageType: message.messageType,
    ...(content !== undefined ? { content } : {}),
    senderName: message.senderName,
    senderAvatar: message.senderAvatar,
    ...(message.senderAvatarLocalPath !== undefined ? { senderAvatarLocalPath: message.senderAvatarLocalPath } : {}),
    senderDisplayName: message.senderDisplayName,
    ...(message.replyTo !== undefined ? { replyTo: message.replyTo } : {}),
    ...(message.quotePreview !== undefined ? { quotePreview: message.quotePreview } : {}),
    ...(message.threadId !== undefined ? { threadId: message.threadId } : {}),
    status: message.status,
    isRead: message.isRead,
    isRecalled: message.isRecalled,
    isEdited: message.isEdited,
    ...(message.retentionPolicy !== undefined ? { retentionPolicy: message.retentionPolicy } : {}),
    mentionUsers: message.mentionUsers,
    mentionAll: message.mentionAll,
    attributes: message.attributes,
    extensions: message.extensions,
    reactions: message.reactions.map((item) => reactionEntryToMap(item)),
    ...(message.localState !== undefined ? { localState: messageLocalStateToMap(message.localState) } : {}),
    textPreview: message.textPreview,
    timelineKey: message.timelineKey,
    timelineSortTs: message.timelineSortTs,
    version: message.version,
    updatedAt: message.updatedAt,
  };
}

export const messageToMap = messageToWireMap;

export function messageLocalStateFromJson(value: unknown | undefined): MessageLocalState | undefined {
  if (value === undefined || value === null || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  const json = value as Record<string, unknown>;
  return {
    sending: boolValue(field(json, 'sending')),
    failed: boolValue(field(json, 'failed')),
    isLocal: boolValue(field(json, 'isLocal')),
    pendingUploads: requiredListOfMaps(field(json, 'pendingUploads'), 'pendingUploads', 'MessageLocalState').map(mediaSourceFromJson),
    sendOriginal: field(json, 'sendOriginal') === true,
    uploading: boolValue(field(json, 'uploading')),
    uploadProgress: intValue(field(json, 'uploadProgress')),
    sortTs: intValue(field(json, 'sortTs')),
  };
}

export function richDocV2NormalizedFromJson(value: unknown | undefined): RichDocV2Normalized {
  const json = recordValue(value);
  const sourcePayload = field(json, 'sourcePayload');
  return {
    docJson: stringValue(field(json, 'docJson')),
    contentSchema: stringValue(field(json, 'contentSchema')),
    version: intValue(field(json, 'version')),
    plainText: stringValue(field(json, 'plainText')),
    searchText: stringValue(field(json, 'searchText')),
    renderHints: recordValue(field(json, 'renderHints')),
    ...(field(json, 'inputFormat') !== undefined ? { inputFormat: stringValue(field(json, 'inputFormat')) } : {}),
    ...(sourcePayload !== undefined && sourcePayload !== null ? { sourcePayload: recordValue(sourcePayload) } : {}),
  };
}

const NAME_SOURCE_WIRE_VALUES: NameSource[] = [NameSource.Alias, NameSource.MemberNickname, NameSource.Profile, NameSource.Snapshot, NameSource.Remark, NameSource.Name];
const NAME_ENTITY_WIRE_VALUES: NameEntity[] = [NameEntity.Person, NameEntity.Group, NameEntity.System, NameEntity.Ai, NameEntity.Customer, NameEntity.Channel, NameEntity.Broadcast, NameEntity.Temp];

function unknownPersonName(): DisplayName {
  return { kind: DisplayNameKind.Unnamed, entity: NameEntity.Person, idTail: '' };
}

/**
 * A projected name: conversation `title` and `lastSender`, message `sender`, participant `name`. An absent value reads
 * as undefined; {@link requiredDisplayNameField} reads the names every value carries. A value that is there never
 * fails, by the rule the kits read names with: an unknown `entity` reads as `person`, an unknown `kind`, a `named`
 * value without text or a value that is not an object reads as an unnamed person without an id tail, an unknown
 * `source` is dropped.
 */
export function displayNameFromJson(value: unknown | undefined): DisplayName | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'object' || Array.isArray(value)) {
    return unknownPersonName();
  }
  const json = value as Record<string, unknown>;
  switch (field(json, 'kind')) {
    case DisplayNameKind.Named: {
      const text = field(json, 'text');
      if (typeof text !== 'string') {
        return unknownPersonName();
      }
      const source = field(json, 'source');
      return typeof source === 'string' && (NAME_SOURCE_WIRE_VALUES as string[]).includes(source)
        ? { kind: DisplayNameKind.Named, text, source: source as NameSource }
        : { kind: DisplayNameKind.Named, text };
    }
    case DisplayNameKind.Members: {
      const names = field(json, 'names');
      const total = field(json, 'total');
      return {
        kind: DisplayNameKind.Members,
        names: Array.isArray(names) ? names.filter((name): name is string => typeof name === 'string') : [],
        total: typeof total === 'number' && Number.isFinite(total) && total >= 0 ? Math.trunc(total) : 0,
      };
    }
    case DisplayNameKind.Unnamed: {
      const entity = field(json, 'entity');
      const idTail = field(json, 'idTail');
      return {
        kind: DisplayNameKind.Unnamed,
        entity: typeof entity === 'string' && (NAME_ENTITY_WIRE_VALUES as string[]).includes(entity) ? (entity as NameEntity) : NameEntity.Person,
        idTail: typeof idTail === 'string' ? idTail : '',
      };
    }
    default:
      return unknownPersonName();
  }
}

/**
 * A name the value always carries: conversation `title`, message `sender`, participant `name`. The core and this
 * package ship together and the core writes these on every value, so a value without one is a contract error, as
 * with any other required field.
 */
export function requiredDisplayNameField(json: Record<string, unknown>, key: string, context: string): DisplayName {
  const name = displayNameFromJson(field(json, key));
  if (name === undefined) {
    throw new Error(`${context}.${key} is required`);
  }
  return name;
}

export function messagePreviewFromJson(value: unknown | undefined): MessagePreview | undefined {
  if (value === undefined || value === null || typeof value !== 'object') {
    return undefined;
  }
  const json = value as Record<string, unknown>;
  return {
    messageId: requiredStringField(json, 'messageId', 'MessagePreview'),
    senderId: requiredStringField(json, 'senderId', 'MessagePreview'),
    type: requiredIntField(json, 'type', 'MessagePreview'),
    text: requiredStringField(json, 'text', 'MessagePreview'),
    time: requiredIntField(json, 'time', 'MessagePreview'),
  };
}

export function conversationParticipantFromJson(value: unknown | undefined): ConversationParticipant {
  const json = recordValue(value);
  return {
    userId: requiredStringField(json, 'userId', 'ConversationParticipant'),
    roles: requiredStringList(field(json, 'roles'), 'roles', 'ConversationParticipant'),
    muted: boolValue(field(json, 'muted')),
    pinned: boolValue(field(json, 'pinned')),
    attributes: requiredStringMap(field(json, 'attributes'), 'attributes', 'ConversationParticipant'),
    joinedAt: requiredIntField(json, 'joinedAt', 'ConversationParticipant'),
    nickname: requiredStringField(json, 'nickname', 'ConversationParticipant'),
    name: requiredDisplayNameField(json, 'name', 'ConversationParticipant'),
  };
}

export function conversationMemberResponseFromJson(value: unknown): ConversationMemberResponse {
  const json = recordValue(value);
  return {
    ...(json.member == null ? {} : { member: conversationParticipantFromJson(json.member) }),
    freshness: timelineFreshnessFromJson(json.freshness),
  };
}

export function sendConfirmationFromJson(value: unknown): SendConfirmation {
  const json = recordValue(value);
  const context = 'SendConfirmation';
  const state = requiredStringField(json, 'state', context);
  switch (state) {
    case SendConfirmationState.Persisted: {
      const seq = field(json, 'conversationSeq');
      if (typeof seq !== 'number' || !Number.isSafeInteger(seq) || seq < 0) {
        throw new FlareSdkException('invalidParameter', `${context}.conversationSeq must be a safe unsigned integer`, 'wire.decode');
      }
      return { state, serverId: requiredStringField(json, 'serverId', context), conversationSeq: seq };
    }
    case SendConfirmationState.Failed:
      return { state, reason: requiredStringField(json, 'reason', context) };
    default:
      throw new FlareSdkException('invalidParameter', `${context}.state is unknown`, 'wire.decode');
  }
}

const MESSAGE_RECEIPT_STATUS_WIRE_VALUES: MessageReceiptStatus[] = [MessageReceiptStatus.Pending, MessageReceiptStatus.Sending, MessageReceiptStatus.Sent, MessageReceiptStatus.Read, MessageReceiptStatus.Failed];

/** The core's receipt projection; undefined when absent or malformed (an older core). */
export function messageReceiptViewFromJson(value: unknown | undefined): MessageReceiptView | undefined {
  if (value === undefined || value === null || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }
  const json = value as Record<string, unknown>;
  const status = field(json, 'status');
  if (typeof status !== 'string' || !(MESSAGE_RECEIPT_STATUS_WIRE_VALUES as string[]).includes(status)) {
    return undefined;
  }
  const rawSummary = field(json, 'readSummary');
  const summary = rawSummary !== undefined && rawSummary !== null && typeof rawSummary === 'object' && !Array.isArray(rawSummary)
    ? (rawSummary as Record<string, unknown>)
    : undefined;
  const count = (raw: unknown): number | undefined =>
    typeof raw === 'number' && Number.isInteger(raw) && raw >= 0 ? raw : undefined;
  const readCount = summary ? count(field(summary, 'readCount')) : undefined;
  const unreadCount = summary ? count(field(summary, 'unreadCount')) : undefined;
  const total = summary ? count(field(summary, 'total')) : undefined;
  const readSummary: MessageReadSummary | undefined =
    readCount !== undefined && unreadCount !== undefined && total !== undefined && total > 0
      ? { readCount, unreadCount, total }
      : undefined;
  return {
    status: status as MessageReceiptStatus,
    ...(readSummary !== undefined ? { readSummary } : {}),
  };
}

export function reactionEntryFromJson(value: unknown | undefined): ReactionEntry {
  const json = recordValue(value);
  return {
    emoji: requiredStringField(json, 'emoji', 'ReactionEntry'),
    userIds: requiredStringList(field(json, 'userIds'), 'userIds', 'ReactionEntry'),
    count: requiredIntField(json, 'count', 'ReactionEntry'),
  };
}

function messageContentTypeFromJson(value: unknown | undefined): MessageContentType {
  const raw = typeof value === 'string' ? value.trim() : '';
  if ((MESSAGE_CONTENT_TYPE_WIRE_VALUES as string[]).includes(raw)) {
    return raw as MessageContentType;
  }
  throw new FlareSdkException('invalidParameter', `invalid message content type: ${raw || '<empty>'}`, 'wire.message.decode', { field: 'content.contentType' });
}

function messageContentDataFromJson(rawContent: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(rawContent)) {
    if (key === 'contentType' || key === 'messageType') {
      continue;
    }
    out[key] = item;
  }
  return out;
}

function optionalWireStringField(
  json: Record<string, unknown>,
  key: string,
  context: string,
): string | undefined {
  const value = field(json, key);
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new FlareSdkException(
      'invalidParameter',
      `${context}.${key} must be a string`,
      'wire.decode',
      { field: `${context}.${key}`, expected: 'string' },
    );
  }
  return value;
}

function optionalWireUnsignedField(
  json: Record<string, unknown>,
  key: string,
  context: string,
): number | undefined {
  const value = field(json, key);
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value === 'number' && Number.isFinite(value) && Number.isInteger(value) && value >= 0) {
    return value;
  }
  throw new FlareSdkException(
    'invalidParameter',
    `${context}.${key} must be an unsigned integer`,
    'wire.decode',
    { field: `${context}.${key}`, expected: 'unsigned integer' },
  );
}

export function messageRetentionStateFromJson(
  value: unknown | undefined,
): MessageRetentionState | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'object' || Array.isArray(value)) {
    throw new FlareSdkException(
      'invalidParameter',
      'Message.retentionState must be an object',
      'wire.decode',
      { field: 'Message.retentionState', expected: 'object' },
    );
  }
  const context = 'MessageRetentionState';
  const json = value as Record<string, unknown>;
  const lifecycle = requiredStringField(json, 'lifecycle', context);
  if (!(Object.values(MessageRetentionLifecycle) as string[]).includes(lifecycle)) {
    throw new FlareSdkException(
      'invalidParameter',
      `${context}.lifecycle has an unknown value: ${lifecycle}`,
      'wire.decode',
      { field: `${context}.lifecycle`, expected: 'MessageRetentionLifecycle' },
    );
  }
  const contentVisibility = requiredStringField(json, 'contentVisibility', context);
  if (!(Object.values(ContentVisibility) as string[]).includes(contentVisibility)) {
    throw new FlareSdkException(
      'invalidParameter',
      `${context}.contentVisibility has an unknown value: ${contentVisibility}`,
      'wire.decode',
      { field: `${context}.contentVisibility`, expected: 'ContentVisibility' },
    );
  }
  const firstTriggeredAt = optionalWireUnsignedField(json, 'firstTriggeredAt', context);
  const expireAt = optionalWireUnsignedField(json, 'expireAt', context);
  const expiredAt = optionalWireUnsignedField(json, 'expiredAt', context);
  const purgedAt = optionalWireUnsignedField(json, 'purgedAt', context);
  return {
    lifecycle: lifecycle as MessageRetentionLifecycle,
    contentVisibility: contentVisibility as ContentVisibility,
    ...(firstTriggeredAt !== undefined ? { firstTriggeredAt } : {}),
    ...(expireAt !== undefined ? { expireAt } : {}),
    ...(expiredAt !== undefined ? { expiredAt } : {}),
    ...(purgedAt !== undefined ? { purgedAt } : {}),
  };
}

function bodyLinkFromJson(json: Record<string, unknown>): BodyLink {
  const target = recordValue(field(json, 'target'));
  const activation = field(target, 'activation');
  if (activation !== BodyLinkActivation.Direct && activation !== BodyLinkActivation.ConfirmHidden && activation !== BodyLinkActivation.ConfirmSuspicious) {
    throw new FlareSdkException('invalidParameter', 'BodyLinkTarget.activation is unknown', 'wire.decode');
  }
  const rawRange = field(json, 'range');
  const range = rawRange == null ? undefined : recordValue(rawRange);
  return {
    path: requiredStringField(json, 'path', 'BodyLink'),
    ...(range === undefined ? {} : {
      range: {
        start: requiredIntField(range, 'start', 'BodyLinkRange'),
        length: requiredIntField(range, 'length', 'BodyLinkRange'),
      },
    }),
    rawUrl: requiredStringField(json, 'rawUrl', 'BodyLink'),
    target: {
      url: requiredStringField(target, 'url', 'BodyLinkTarget'),
      host: requiredStringField(target, 'host', 'BodyLinkTarget'),
      activation,
    },
  };
}

export function messageFromJson(value: unknown | undefined): Message {
  const json = recordValue(value);
  const rawContent = field(json, 'content') as Record<string, unknown> | undefined;
  const content: MessageContent | undefined = rawContent
    ? {
        contentType: messageContentTypeFromJson(field(rawContent, 'contentType')),
        data: messageContentDataFromJson(rawContent),
      }
    : undefined;
  const retentionPolicy = optionalWireStringField(json, 'retentionPolicy', 'Message');
  const retentionState = messageRetentionStateFromJson(field(json, 'retentionState'));
  return {
    serverId: requiredStringField(json, 'serverId', 'Message'),
    clientMsgId: requiredStringField(json, 'clientMsgId', 'Message'),
    conversationId: requiredStringField(json, 'conversationId', 'Message'),
    conversationType: requiredIntField(json, 'conversationType', 'Message'),
    channelId: requiredStringField(json, 'channelId', 'Message'),
    senderId: requiredStringField(json, 'senderId', 'Message'),
    source: requiredIntField(json, 'source', 'Message'),
    conversationSeq: requiredIntField(json, 'conversationSeq', 'Message'),
    createdAt: requiredIntField(json, 'createdAt', 'Message'),
    clientCreatedAt: requiredIntField(json, 'clientCreatedAt', 'Message'),
    messageType: requiredIntField(json, 'messageType', 'Message'),
    ...(json.bodyLinks == null ? {} : {
      bodyLinks: requiredListOfMaps(json.bodyLinks, 'bodyLinks', 'Message').map(bodyLinkFromJson),
    }),
    ...(content !== undefined ? { content } : {}),
    senderName: requiredStringField(json, 'senderName', 'Message'),
    senderAvatar: requiredStringField(json, 'senderAvatar', 'Message'),
    senderAvatarLocalPath: optionalWireStringField(json, 'senderAvatarLocalPath', 'Message'),
    senderDisplayName: requiredStringField(json, 'senderDisplayName', 'Message'),
    sender: requiredDisplayNameField(json, 'sender', 'Message'),
    replyTo: field(json, 'replyTo') as string | undefined,
    quotePreview: field(json, 'quotePreview') as string | undefined,
    threadId: field(json, 'threadId') as string | undefined,
    status: requiredIntField(json, 'status', 'Message'),
    isRead: boolValue(field(json, 'isRead')),
    isRecalled: boolValue(field(json, 'isRecalled')),
    isEdited: boolValue(field(json, 'isEdited')),
    ...(retentionPolicy !== undefined ? { retentionPolicy } : {}),
    ...(retentionState !== undefined ? { retentionState } : {}),
    mentionUsers: requiredStringList(field(json, 'mentionUsers'), 'mentionUsers', 'Message'),
    mentionAll: boolValue(field(json, 'mentionAll')),
    attributes: requiredStringMap(field(json, 'attributes'), 'attributes', 'Message'),
    extensions: recordValue(field(json, 'extensions')),
    reactions: requiredListOfMaps(field(json, 'reactions'), 'reactions', 'Message').map((item) => reactionEntryFromJson(item)),
    textPreview: requiredStringField(json, 'textPreview', 'Message'),
    version: requiredIntField(json, 'version', 'Message'),
    updatedAt: requiredIntField(json, 'updatedAt', 'Message'),
    ...(field(json, 'localState') !== undefined ? { localState: messageLocalStateFromJson(field(json, 'localState')) } : {}),
    timelineKey: requiredStringField(json, 'timelineKey', 'Message'),
    timelineSortTs: requiredIntField(json, 'timelineSortTs', 'Message'),
    ...(messageReceiptViewFromJson(field(json, 'receipt')) !== undefined ? { receipt: messageReceiptViewFromJson(field(json, 'receipt')) } : {}),
  } as Message;
}

export function sendAckFromJson(value: unknown | undefined): SendMessageResponse {
  const json = (value ?? {}) as Record<string, unknown>;
  return {
    ackId: requiredStringField(json, 'ackId', 'SendMessageResponse'),
    serverId: requiredStringField(json, 'serverId', 'SendMessageResponse'),
    clientMsgId: requiredStringField(json, 'clientMsgId', 'SendMessageResponse'),
    conversationId: requiredStringField(json, 'conversationId', 'SendMessageResponse'),
    seq: requiredIntField(json, 'seq', 'SendMessageResponse'),
    timestamp: requiredIntField(json, 'timestamp', 'SendMessageResponse'),
    success: boolValue(field(json, 'success')),
    stage: Object.values(MessageSendStage).find(stage => stage === json.stage),
    errorCode: intValue(field(json, 'errorCode')),
    errorMessage: stringValue(field(json, 'errorMessage')),
    errorDetail: json.errorDetail == null ? undefined : sendErrorDetailFromJson(json.errorDetail),
  };
}

export function sendErrorDetailFromJson(value: unknown): SendErrorDetail {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new FlareSdkException('invalidParameter', 'SendMessageResponse.errorDetail must be an object', 'wire.decode', { field: 'SendMessageResponse.errorDetail', expected: 'object' });
  }
  const json = value as Record<string, unknown>;
  return {
    code: intValue(field(json, 'code')),
    reason: requiredStringField(json, 'reason', 'SendErrorDetail'),
    message: requiredStringField(json, 'message', 'SendErrorDetail'),
    track: requiredStringField(json, 'track', 'SendErrorDetail'),
  };
}

export function conversationVersionFromJson(value: unknown | undefined): ConversationVersion {
  const json = recordValue(value);
  return {
    conversationId: requiredStringField(json, 'conversationId', 'ConversationVersion'),
    version: requiredIntField(json, 'version', 'ConversationVersion'),
  };
}

export function syncConversationSummariesResponseFromJson(value: unknown | undefined): SyncConversationSummariesResponse {
  const json = recordValue(value);
  return {
    changedConversations: requiredListOfMaps(field(json, 'changedConversations'), 'changedConversations', 'SyncConversationSummariesResponse').map((item) => conversationVersionFromJson(item)),
  };
}

export function listConversationsResponseFromJson(value: unknown | undefined): ListConversationsResponse {
  const json = recordValue(value);
  return {
    conversations: requiredListOfMaps(field(json, 'conversations'), 'conversations', 'ListConversationsResponse').map((item) => conversationFromJson(item)),
    freshness: timelineFreshnessFromJson(field(json, 'freshness')),
  };
}

function conversationUnreadStateFromJson(value: unknown): ConversationUnreadState {
  const fields = recordValue(value);
  const context = 'ConversationUnreadState';
  return {
    unreadCount: requiredIntField(fields, 'unreadCount', context),
    mentionCount: requiredIntField(fields, 'mentionCount', context),
    mentionMe: boolValue(fields.mentionMe),
    lastReadSeq: requiredIntField(fields, 'lastReadSeq', context),
    maxSeq: requiredIntField(fields, 'maxSeq', context),
    hasUnread: boolValue(fields.hasUnread),
    needsAttention: boolValue(fields.needsAttention),
  };
}

export function conversationFromJson(json: Record<string, unknown>): Conversation {
  const typeRaw = field(json, 'conversationType');
  const conversationType = typeof typeRaw === 'string' ? typeRaw.trim() : '';
  if (!(CONVERSATION_TYPE_WIRE_VALUES as string[]).includes(conversationType)) {
    throw new FlareSdkException('invalidParameter', `invalid conversation type: ${conversationType || '<empty>'}`, 'wire.conversation.decode', { field: 'conversationType' });
  }
  const lastSender = displayNameFromJson(field(json, 'lastSender'));
  return {
    conversationId: requiredStringField(json, 'conversationId', 'Conversation'),
    conversationType: conversationType as ConversationType,
    businessType: requiredStringField(json, 'businessType', 'Conversation'),
    channelId: requiredStringField(json, 'channelId', 'Conversation'),
    membersCount: requiredIntField(json, 'membersCount', 'Conversation'),
    displayName: requiredStringField(json, 'displayName', 'Conversation'),
    title: requiredDisplayNameField(json, 'title', 'Conversation'),
    avatarUrl: requiredStringField(json, 'avatarUrl', 'Conversation'),
    avatarLocalPath: field(json, 'avatarLocalPath') as string | undefined,
    remark: field(json, 'remark') as string | undefined,
    description: field(json, 'description') as string | undefined,
    lastMessageId: field(json, 'lastMessageId') as string | undefined,
    lastSenderId: field(json, 'lastSenderId') as string | undefined,
    lastMessageAt: field(json, 'lastMessageAt') !== undefined ? intValue(field(json, 'lastMessageAt')) : undefined,
    lastMessagePreview: field(json, 'lastMessagePreview') as string | undefined,
    lastMessage: messagePreviewFromJson(field(json, 'lastMessage')),
    lastSenderNickname: requiredStringField(json, 'lastSenderNickname', 'Conversation'),
    ...(lastSender !== undefined ? { lastSender } : {}),
    lastSenderAvatarUrl: requiredStringField(json, 'lastSenderAvatarUrl', 'Conversation'),
    unreadCount: requiredIntField(json, 'unreadCount', 'Conversation'),
    unreadState: conversationUnreadStateFromJson(json.unreadState),
    lastReadSeq: requiredIntField(json, 'lastReadSeq', 'Conversation'),
    peerReadSeq: requiredIntField(json, 'peerReadSeq', 'Conversation'),
    maxSeq: requiredIntField(json, 'maxSeq', 'Conversation'),
    visibleAfterSeq: requiredIntField(json, 'visibleAfterSeq', 'Conversation'),
    isPinned: boolValue(field(json, 'isPinned')),
    isMuted: boolValue(field(json, 'isMuted')),
    ...(typeof field(json, 'isMentionOnly') === 'boolean' ? { isMentionOnly: field(json, 'isMentionOnly') as boolean } : {}),
    notifyAll: field(json, 'notifyAll') === true,
    isArchived: boolValue(field(json, 'isArchived')),
    version: intValue(field(json, 'version')),
    updatedAt: requiredIntField(json, 'updatedAt', 'Conversation'),
    createdAt: requiredIntField(json, 'createdAt', 'Conversation'),
    updatedAtTs: field(json, 'updatedAtTs') !== undefined ? intValue(field(json, 'updatedAtTs')) : undefined,
    ext: requiredStringMap(field(json, 'ext'), 'ext', 'Conversation'),
    participantVersion: requiredIntField(json, 'participantVersion', 'Conversation'),
    memberPreview: requiredListOfMaps(field(json, 'memberPreview'), 'memberPreview', 'Conversation').map(conversationParticipantFromJson),
    participants: requiredListOfMaps(field(json, 'participants'), 'participants', 'Conversation').map(conversationParticipantFromJson),
    draft: field(json, 'draft') as string | undefined,
    mentionCount: requiredIntField(json, 'mentionCount', 'Conversation'),
    mentionMe: boolValue(field(json, 'mentionMe')),
    badge: field(json, 'badge') as string | undefined,
    role: field(json, 'role') as string | undefined,
  };
}

export function listMessagesResponseFromJson(value: unknown | undefined): ListMessagesResponse {
  const json = (value ?? {}) as Record<string, unknown>;
  return {
    messages: requiredListOfMaps(field(json, 'messages'), 'messages', 'ListMessagesResponse').map((item) => messageFromJson(item)),
    freshness: timelineFreshnessFromJson(field(json, 'freshness')),
  };
}

export function timelineSyncStateFromJson(value: unknown | undefined): TimelineSyncState {
  const raw = typeof value === 'string' ? value.trim() : '';
  if ((TIMELINE_SYNC_STATE_WIRE_VALUES as string[]).includes(raw)) {
    return raw as TimelineSyncState;
  }
  throw new FlareSdkException('invalidParameter', `invalid timeline sync state: ${raw || '<empty>'}`, 'wire.timeline.decode', { field: 'syncState' });
}

export function timelineFreshnessFromJson(value: unknown): TimelineFreshness {
  const json = (value ?? {}) as Record<string, unknown>;
  const localVersion = field(json, 'localVersion');
  const lastSyncedAt = field(json, 'lastSyncedAt');
  return {
    firstSyncComplete: boolValue(field(json, 'firstSyncComplete') ?? false),
    ...(localVersion == null ? {} : { localVersion: intValue(localVersion) }),
    ...(lastSyncedAt == null ? {} : { lastSyncedAt: intValue(lastSyncedAt) }),
  };
}

export function homeTimelineSnapshotFromJson(value: unknown | undefined): HomeTimelineSnapshot {
  const json = (value ?? {}) as Record<string, unknown>;
  return {
    conversations: requiredListOfMaps(field(json, 'conversations'), 'conversations', 'HomeTimelineSnapshot').map((item) => conversationFromJson(item)),
    totalUnread: intValue(field(json, 'totalUnread')),
    syncState: timelineSyncStateFromJson(field(json, 'syncState')),
    freshness: timelineFreshnessFromJson(field(json, 'freshness')),
  };
}

export function conversationTimelineSnapshotFromJson(value: unknown | undefined): ConversationTimelineSnapshot {
  const json = (value ?? {}) as Record<string, unknown>;
  const conversation = field(json, 'conversation');
  return {
    ...(conversation !== undefined && conversation !== null && typeof conversation === 'object'
      ? { conversation: conversationFromJson(conversation as Record<string, unknown>) }
      : {}),
    messages: requiredListOfMaps(field(json, 'messages'), 'messages', 'ConversationTimelineSnapshot').map((item) => messageFromJson(item)),
    hasMore: boolValue(field(json, 'hasMore')),
    freshness: timelineFreshnessFromJson(field(json, 'freshness')),
  };
}

function viewTypeFromJson(value: unknown | undefined, context: string): 'timeline' | 'conversationList' {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (raw === 'timeline' || raw === 'conversationList') {
    return raw;
  }
  throw new FlareSdkException('invalidParameter', `invalid view type: ${raw || '<empty>'}`, 'wire.view.decode', { field: `${context}.viewType` });
}

export function timelineViewSnapshotFromJson(value: unknown | undefined): TimelineViewSnapshot {
  const json = (value ?? {}) as Record<string, unknown>;
  const conversation = field(json, 'conversation');
  const anchorKey = field(json, 'anchorKey');
  return {
    ...(conversation !== undefined && conversation !== null && typeof conversation === 'object'
      ? { conversation: conversationFromJson(conversation as Record<string, unknown>) }
      : {}),
    messages: requiredListOfMaps(field(json, 'messages'), 'messages', 'TimelineViewSnapshot').map((item) => messageFromJson(item)),
    hasOlder: boolValue(field(json, 'hasOlder')),
    hasNewer: boolValue(field(json, 'hasNewer')),
    attachedToLatest: boolValue(field(json, 'attachedToLatest')),
    ...(field(json, 'freshness') == null ? {} : { freshness: timelineFreshnessFromJson(field(json, 'freshness')) }),
    ...(typeof anchorKey === 'string' && anchorKey.trim() !== '' ? { anchorKey } : {}),
  };
}

export function viewSnapshotFromJson(value: unknown | undefined): ViewSnapshot {
  const json = (value ?? {}) as Record<string, unknown>;
  const viewType = viewTypeFromJson(field(json, 'viewType'), 'ViewSnapshot');
  if (viewType === 'timeline') {
    return {
      viewType: 'timeline',
      data: timelineViewSnapshotFromJson(field(json, 'data')),
    };
  }
  return {
    viewType: 'conversationList',
    data: homeTimelineSnapshotFromJson(field(json, 'data')),
  };
}

export function viewOpenResponseFromJson(value: unknown | undefined): ViewOpenResponse {
  const json = (value ?? {}) as Record<string, unknown>;
  return {
    viewId: requiredStringField(json, 'viewId', 'ViewOpenResponse'),
    revision: requiredIntField(json, 'revision', 'ViewOpenResponse'),
    snapshot: viewSnapshotFromJson(field(json, 'snapshot')),
  };
}

export function timelineViewPageResponseFromJson(value: unknown | undefined): TimelineViewPageResponse {
  const json = (value ?? {}) as Record<string, unknown>;
  return {
    viewId: requiredStringField(json, 'viewId', 'TimelineViewPageResponse'),
    loadedCount: requiredIntField(json, 'loadedCount', 'TimelineViewPageResponse'),
    revision: requiredIntField(json, 'revision', 'TimelineViewPageResponse'),
  };
}

function viewDeltaOpKindFromJson(value: unknown | undefined): string {
  const raw = typeof value === 'string' ? value.trim() : '';
  if (raw === 'insert' || raw === 'update' || raw === 'remove' || raw === 'move') {
    return raw;
  }
  throw new FlareSdkException('invalidParameter', `invalid view delta op: ${raw || '<empty>'}`, 'wire.view.decode', { field: 'ViewDeltaOp.op' });
}

export function viewDeltaOpFromJson(value: unknown | undefined): ViewDeltaOp {
  const json = (value ?? {}) as Record<string, unknown>;
  const fromIndex = field(json, 'fromIndex');
  const item = field(json, 'item');
  if (item !== undefined && item !== null && (typeof item !== 'object' || Array.isArray(item))) {
    throw new FlareSdkException('invalidParameter', 'ViewDeltaOp.item must be an object', 'wire.view.decode', { field: 'ViewDeltaOp.item', expected: 'object' });
  }
  return {
    op: viewDeltaOpKindFromJson(field(json, 'op')),
    key: requiredStringField(json, 'key', 'ViewDeltaOp'),
    index: requiredIntField(json, 'index', 'ViewDeltaOp'),
    ...(fromIndex !== undefined ? { fromIndex: requiredIntField(json, 'fromIndex', 'ViewDeltaOp') } : {}),
    ...(item !== undefined && item !== null && typeof item === 'object'
      ? { item: item as Record<string, unknown> }
      : {}),
  };
}

function viewDeltaRowKeys(value: unknown, fieldName: string): string[] {
  if (!Array.isArray(value) || value.some((key) => typeof key !== 'string')) {
    throw new FlareSdkException('invalidParameter', `ViewDelta.${fieldName} must be a list of row keys`, 'wire.view.decode', { field: `ViewDelta.${fieldName}`, expected: 'string[]' });
  }
  return value as string[];
}

/**
 * Timeline deltas use the message `timelineKey` (server ID for confirmed rows;
 * ACK migrates the local row identity): remove, upsert in place, prepend, append, then
 * reorder when present. Conversation-list deltas keep the indexed `ops`.
 */
export function viewDeltaFromJson(value: unknown | undefined): ViewDelta {
  const json = (value ?? {}) as Record<string, unknown>;
  const viewType = viewTypeFromJson(field(json, 'viewType'), 'ViewDelta');
  const conversation = field(json, 'conversation');
  if (viewType === 'conversationList') {
    const totalUnread = field(json, 'totalUnread');
    const syncState = field(json, 'syncState');
    return {
      viewType,
      ops: requiredListOfMaps(field(json, 'ops'), 'ops', 'ViewDelta').map((item) => viewDeltaOpFromJson(item)),
      ...(totalUnread !== undefined ? { totalUnread: intValue(totalUnread) } : {}),
      ...(syncState !== undefined ? { syncState: timelineSyncStateFromJson(syncState) } : {}),
    };
  }
  const rows = (name: string) => {
    const list = field(json, name);
    return list === undefined || list === null
      ? []
      : requiredListOfMaps(list, name, 'ViewDelta').map((item) => messageFromJson(item));
  };
  const remove = field(json, 'remove');
  const reorder = field(json, 'reorder');
  return {
    viewType,
    prepend: rows('prepend'),
    append: rows('append'),
    upsert: rows('upsert'),
    remove: remove === undefined || remove === null ? [] : viewDeltaRowKeys(remove, 'remove'),
    ...(reorder !== undefined && reorder !== null ? { reorder: viewDeltaRowKeys(reorder, 'reorder') } : {}),
    hasOlder: boolValue(field(json, 'hasOlder')),
    hasNewer: boolValue(field(json, 'hasNewer')),
    attachedToLatest: boolValue(field(json, 'attachedToLatest')),
    ...(conversation !== undefined && conversation !== null && typeof conversation === 'object'
      ? { conversation: conversationFromJson(conversation as Record<string, unknown>) }
      : {}),
  };
}

export function viewUpdateFromJson(value: unknown | undefined): ViewUpdate {
  const json = (value ?? {}) as Record<string, unknown>;
  const rawKind = field(json, 'kind');
  const kind = typeof rawKind === 'string' ? rawKind.trim() : '';
  if (kind !== 'snapshot' && kind !== 'delta') {
    throw new FlareSdkException('invalidParameter', `invalid view update kind: ${kind || '<empty>'}`, 'view.update.decode', { field: 'kind' });
  }
  const update: ViewUpdate = {
    viewId: requiredStringField(json, 'viewId', 'ViewUpdate'),
    revision: requiredIntField(json, 'revision', 'ViewUpdate'),
    kind,
  };
  if (update.kind === 'delta') {
    return { ...update, delta: viewDeltaFromJson(field(json, 'delta')) };
  }
  return { ...update, snapshot: viewSnapshotFromJson(field(json, 'snapshot')) };
}

export function closeViewResponseFromJson(value: unknown | undefined): CloseViewResponse {
  const json = (value ?? {}) as Record<string, unknown>;
  return {
    closed: boolValue(field(json, 'closed')),
  };
}

// RUST-OWNED WIRE BOUNDARY: BEGIN
/** The FFI wire contract is canonical camelCase SDK JSON. */
export function wireEncodeRequest(value: unknown): unknown {
  return value;
}

/** The FFI wire contract is canonical camelCase SDK JSON. */
export function wireDecodeResponse(value: unknown): unknown {
  return value;
}
// RUST-OWNED WIRE BOUNDARY: END
