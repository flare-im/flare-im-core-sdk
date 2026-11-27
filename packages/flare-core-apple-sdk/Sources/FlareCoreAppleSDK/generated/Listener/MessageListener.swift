import Foundation

/// GENERATED. Do not edit by hand.
/// Message listener callbacks.
public protocol MessageEventListener: AnyObject {
    /// A single message was received.
    func onMessageReceived(_ event: MessageReceivedEvent)
    /// A batch of messages was received.
    func onMessageReceivedBatch(_ event: MessageReceivedBatchEvent)
    /// A message send operation was acknowledged.
    func onMessageSendAck(_ event: MessageSendAckEvent)
    /// A message send operation failed.
    func onMessageSendFailed(_ event: MessageSendFailedEvent)
    /// A message was recalled.
    func onMessageRecalled(_ event: MessageMutationEvent)
    /// A message was edited.
    func onMessageEdited(_ event: MessageMutationEvent)
    /// A message was deleted.
    func onMessageDeleted(_ event: MessageMutationEvent)
    /// A message read receipt changed.
    func onMessageReadReceipt(_ event: ReadReceiptEvent)
    /// A message reaction changed.
    func onMessageReactionChanged(_ event: ReactionChangedEvent)
    /// A conversation input or typing status changed.
    func onInputStatusChanged(_ event: TypingEvent)
    /// Aggregated typing status changed for a large conversation.
    func onTypingAggregateChanged(_ event: TypingAggregateEvent)
    /// A retention (burn-after-read) countdown started for a message.
    func onMessageRetentionScheduled(_ event: MessageMutationEvent)
    /// A retention countdown ran out: hide the message.
    func onMessageRetentionExpired(_ event: MessageMutationEvent)
    /// A retained message was purged from the device.
    func onMessageRetentionPurged(_ event: MessageMutationEvent)
    /// A message was pinned.
    func onMessagePinned(_ event: MessageMutationEvent)
    /// A message was unpinned.
    func onMessageUnpinned(_ event: MessageMutationEvent)
    /// A user marked a message.
    func onMessageMarked(_ event: MessageMutationEvent)
    /// A user removed a mark from a message.
    func onMessageUnmarked(_ event: MessageMutationEvent)
    /// Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise.
    func onMessagePluginStateChanged(_ event: MessageMutationEvent)
    /// Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself.
    func onMessageReadSummariesChanged(_ event: ReadSummariesChangedEvent)
    /// A presence hint arrived (message.presence_changed); display is the core projection to show.
    func onPresenceChanged(_ event: PresenceChangedEvent)
    /// A custom domain event arrived in a conversation (message.custom).
    func onMessageCustomEvent(_ event: MessageCustomEvent)
}

public extension MessageEventListener {
    func onMessageReceived(_ event: MessageReceivedEvent) {}
    func onMessageReceivedBatch(_ event: MessageReceivedBatchEvent) {}
    func onMessageSendAck(_ event: MessageSendAckEvent) {}
    func onMessageSendFailed(_ event: MessageSendFailedEvent) {}
    func onMessageRecalled(_ event: MessageMutationEvent) {}
    func onMessageEdited(_ event: MessageMutationEvent) {}
    func onMessageDeleted(_ event: MessageMutationEvent) {}
    func onMessageReadReceipt(_ event: ReadReceiptEvent) {}
    func onMessageReactionChanged(_ event: ReactionChangedEvent) {}
    func onInputStatusChanged(_ event: TypingEvent) {}
    func onTypingAggregateChanged(_ event: TypingAggregateEvent) {}
    func onMessageRetentionScheduled(_ event: MessageMutationEvent) {}
    func onMessageRetentionExpired(_ event: MessageMutationEvent) {}
    func onMessageRetentionPurged(_ event: MessageMutationEvent) {}
    func onMessagePinned(_ event: MessageMutationEvent) {}
    func onMessageUnpinned(_ event: MessageMutationEvent) {}
    func onMessageMarked(_ event: MessageMutationEvent) {}
    func onMessageUnmarked(_ event: MessageMutationEvent) {}
    func onMessagePluginStateChanged(_ event: MessageMutationEvent) {}
    func onMessageReadSummariesChanged(_ event: ReadSummariesChangedEvent) {}
    func onPresenceChanged(_ event: PresenceChangedEvent) {}
    func onMessageCustomEvent(_ event: MessageCustomEvent) {}
}
