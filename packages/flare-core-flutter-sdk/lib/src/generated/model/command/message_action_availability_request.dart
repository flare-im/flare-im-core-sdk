// GENERATED. Do not edit by hand.

/// message.action_availability request: the message plus the UI state Core cannot see.
final class MessageActionAvailabilityRequest {
  /// wire: `messageId`. Client or server message id.
  final String messageId;
  /// wire: `multiSelectMode`. The timeline is in multi-select mode.
  final bool multiSelectMode;
  /// wire: `isPending`. The message is still waiting to be sent.
  final bool isPending;
  /// wire: `isFailed`. The send failed.
  final bool isFailed;
  /// wire: `isPinned`. The message is pinned in its conversation.
  final bool isPinned;
  /// wire: `isConnected`. The client is connected right now.
  final bool isConnected;

  const MessageActionAvailabilityRequest({
    this.messageId = '',
    this.multiSelectMode = false,
    this.isPending = false,
    this.isFailed = false,
    this.isPinned = false,
    this.isConnected = false,
  });
}
