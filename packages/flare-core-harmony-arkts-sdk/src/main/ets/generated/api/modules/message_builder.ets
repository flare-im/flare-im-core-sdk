// GENERATED. Do not edit by hand.
import { BuildAudioMessageRequest, BuildCardMessageRequest, BuildCustomMessageRequest, BuildEmojiMessageRequest, BuildFileMessageRequest, BuildForwardMessageRequest, BuildImageGroupMessageRequest, BuildImageMessageRequest, BuildLinkCardMessageRequest, BuildLocationMessageRequest, BuildNotificationMessageRequest, BuildPlaceholderMessageRequest, BuildQuoteMessageRequest, BuildRichDocMessageRequest, BuildStickerMessageRequest, BuildSystemMessageRequest, BuildTextMessageRequest, BuildThreadReplyMessageRequest, BuildVideoMessageRequest, BuildWithContentMessageRequest, ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, ListMessageBuildCatalogResponse, Message, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NormalizeRichDocFromDocJsonRequest, NormalizeRichDocFromHtmlRequest, NormalizeRichDocFromMarkdownRequest, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, RichDocV2Normalized, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';

/** Typed quick-build APIs for all supported message content kinds. Prefer these over raw JSON in adapters. */
export interface MessageBuilderApi {
  listSupportedBuildOperations(): Promise<ListMessageBuildCatalogResponse>;
  normalizeRichDocFromMarkdown(request: NormalizeRichDocFromMarkdownRequest): Promise<RichDocV2Normalized>;
  normalizeRichDocFromHtml(request: NormalizeRichDocFromHtmlRequest): Promise<RichDocV2Normalized>;
  normalizeRichDocFromDocJson(request: NormalizeRichDocFromDocJsonRequest): Promise<RichDocV2Normalized>;
  buildAudio(request: BuildAudioMessageRequest): Promise<Message>;
  buildCard(request: BuildCardMessageRequest): Promise<Message>;
  buildCustom(request: BuildCustomMessageRequest): Promise<Message>;
  buildEmoji(request: BuildEmojiMessageRequest): Promise<Message>;
  buildFile(request: BuildFileMessageRequest): Promise<Message>;
  buildForward(request: BuildForwardMessageRequest): Promise<Message>;
  buildImage(request: BuildImageMessageRequest): Promise<Message>;
  buildImageGroup(request: BuildImageGroupMessageRequest): Promise<Message>;
  buildLinkCard(request: BuildLinkCardMessageRequest): Promise<Message>;
  buildLocation(request: BuildLocationMessageRequest): Promise<Message>;
  buildNotification(request: BuildNotificationMessageRequest): Promise<Message>;
  buildPlaceholder(request: BuildPlaceholderMessageRequest): Promise<Message>;
  buildQuote(request: BuildQuoteMessageRequest): Promise<Message>;
  buildRichDoc(request: BuildRichDocMessageRequest): Promise<Message>;
  buildSticker(request: BuildStickerMessageRequest): Promise<Message>;
  buildSystem(request: BuildSystemMessageRequest): Promise<Message>;
  buildText(request: BuildTextMessageRequest): Promise<Message>;
  buildThreadReply(request: BuildThreadReplyMessageRequest): Promise<Message>;
  buildVideo(request: BuildVideoMessageRequest): Promise<Message>;
  buildWithContent(request: BuildWithContentMessageRequest): Promise<Message>;
}
