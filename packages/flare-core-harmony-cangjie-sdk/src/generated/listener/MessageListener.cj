package flare_core_harmony_cangjie_sdk.listener

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Message listener callbacks.
public interface MessageEventListener {
    // A single message was received.
    func onMessageReceived(event: MessageReceivedEvent): Unit
    // A batch of messages was received.
    func onMessageReceivedBatch(event: MessageReceivedBatchEvent): Unit
    // A message send operation was acknowledged.
    func onMessageSendAck(event: MessageSendAckEvent): Unit
    // A message send operation failed.
    func onMessageSendFailed(event: MessageSendFailedEvent): Unit
    // A message was recalled.
    func onMessageRecalled(event: MessageMutationEvent): Unit
    // A message was edited.
    func onMessageEdited(event: MessageMutationEvent): Unit
    // A message was deleted.
    func onMessageDeleted(event: MessageMutationEvent): Unit
    // A message read receipt changed.
    func onMessageReadReceipt(event: ReadReceiptEvent): Unit
    // A message reaction changed.
    func onMessageReactionChanged(event: ReactionChangedEvent): Unit
    // A conversation input or typing status changed.
    func onInputStatusChanged(event: TypingEvent): Unit
    // Aggregated typing status changed for a large conversation.
    func onTypingAggregateChanged(event: TypingAggregateEvent): Unit
    // A retention (burn-after-read) countdown started for a message.
    func onMessageRetentionScheduled(event: MessageMutationEvent): Unit
    // A retention countdown ran out: hide the message.
    func onMessageRetentionExpired(event: MessageMutationEvent): Unit
    // A retained message was purged from the device.
    func onMessageRetentionPurged(event: MessageMutationEvent): Unit
    // A message was pinned.
    func onMessagePinned(event: MessageMutationEvent): Unit
    // A message was unpinned.
    func onMessageUnpinned(event: MessageMutationEvent): Unit
    // A user marked a message.
    func onMessageMarked(event: MessageMutationEvent): Unit
    // A user removed a mark from a message.
    func onMessageUnmarked(event: MessageMutationEvent): Unit
    // Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise.
    func onMessagePluginStateChanged(event: MessageMutationEvent): Unit
    // Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself.
    func onMessageReadSummariesChanged(event: ReadSummariesChangedEvent): Unit
    // A presence hint arrived (message.presence_changed); display is the core projection to show.
    func onPresenceChanged(event: PresenceChangedEvent): Unit
    // A custom domain event arrived in a conversation (message.custom).
    func onMessageCustomEvent(event: MessageCustomEvent): Unit
}

// Direct callback for `messages.sendMessage(request, callback)` progress and terminal states.
public interface MessageSendCallback {
    // Message upload or send progress changed.
    func onProgress(event: ProgressEvent): Unit
    // Message send completed successfully.
    func onSuccess(event: MessageSendAckEvent): Unit
    // Message send failed.
    func onFailure(event: MessageSendFailedEvent): Unit
}
