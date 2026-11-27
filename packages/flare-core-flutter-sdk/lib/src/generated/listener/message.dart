// GENERATED. Do not edit by hand.
import '../model/model.dart';

/// Message listener callbacks.
abstract class MessageEventListener {
  const MessageEventListener();
  /// A single message was received.
  void onMessageReceived(MessageReceivedEvent event) {}
  /// A batch of messages was received.
  void onMessageReceivedBatch(MessageReceivedBatchEvent event) {}
  /// A message send operation was acknowledged.
  void onMessageSendAck(MessageSendAckEvent event) {}
  /// A message send operation failed.
  void onMessageSendFailed(MessageSendFailedEvent event) {}
  /// A message was recalled.
  void onMessageRecalled(MessageMutationEvent event) {}
  /// A message was edited.
  void onMessageEdited(MessageMutationEvent event) {}
  /// A message was deleted.
  void onMessageDeleted(MessageMutationEvent event) {}
  /// A message read receipt changed.
  void onMessageReadReceipt(ReadReceiptEvent event) {}
  /// A message reaction changed.
  void onMessageReactionChanged(ReactionChangedEvent event) {}
  /// A conversation input or typing status changed.
  void onInputStatusChanged(TypingEvent event) {}
  /// Aggregated typing status changed for a large conversation.
  void onTypingAggregateChanged(TypingAggregateEvent event) {}
  /// A retention (burn-after-read) countdown started for a message.
  void onMessageRetentionScheduled(MessageMutationEvent event) {}
  /// A retention countdown ran out: hide the message.
  void onMessageRetentionExpired(MessageMutationEvent event) {}
  /// A retained message was purged from the device.
  void onMessageRetentionPurged(MessageMutationEvent event) {}
  /// A message was pinned.
  void onMessagePinned(MessageMutationEvent event) {}
  /// A message was unpinned.
  void onMessageUnpinned(MessageMutationEvent event) {}
  /// A user marked a message.
  void onMessageMarked(MessageMutationEvent event) {}
  /// A user removed a mark from a message.
  void onMessageUnmarked(MessageMutationEvent event) {}
  /// Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise.
  void onMessagePluginStateChanged(MessageMutationEvent event) {}
  /// Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself.
  void onMessageReadSummariesChanged(ReadSummariesChangedEvent event) {}
  /// A presence hint arrived (message.presence_changed); display is the core projection to show.
  void onPresenceChanged(PresenceChangedEvent event) {}
  /// A custom domain event arrived in a conversation (message.custom).
  void onMessageCustomEvent(MessageCustomEvent event) {}
}
