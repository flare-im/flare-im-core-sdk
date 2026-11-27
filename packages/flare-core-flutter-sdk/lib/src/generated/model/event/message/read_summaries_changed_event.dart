// GENERATED. Do not edit by hand.

/// Read summaries of your own messages in a group changed (message.read_summaries_changed).
final class ReadSummariesChangedEvent {
  /// wire: `conversationId`. Conversation of the messages.
  final String conversationId;
  /// wire: `messageIds`. Server ids of the messages whose summary changed.
  final List<String> messageIds;

  const ReadSummariesChangedEvent({
    this.conversationId = '',
    this.messageIds = const [],
  });
}
