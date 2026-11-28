// GENERATED. Do not edit by hand.

/// Create a text message draft for a conversation.
final class CreateTextMessageRequest {
  /// wire: `conversationId`. Target conversation id.
  final String conversationId;
  /// wire: `text`. Text body.
  final String text;
  /// wire: `mentionUsers`. User ids mentioned in the text body; Core resolves @userId spans into typed mentions.
  final List<String>? mentionUsers;
  /// wire: `mentionAll`. Whether the message mentions every member of the conversation.
  final bool? mentionAll;

  const CreateTextMessageRequest({
    this.conversationId = '',
    this.text = '',
    this.mentionUsers,
    this.mentionAll,
  });
}
