// GENERATED. Do not edit by hand.

/// Wait for the active sender's queued message with a bounded timeout in milliseconds.
final class ConfirmationRequest {
  /// wire: `conversationId`. 
  final String conversationId;
  /// wire: `senderId`. 
  final String senderId;
  /// wire: `clientMsgId`. 
  final String clientMsgId;
  /// wire: `timeoutMs`. 
  final int timeoutMs;

  const ConfirmationRequest({
    this.conversationId = '',
    this.senderId = '',
    this.clientMsgId = '',
    this.timeoutMs = 0,
  });
}
