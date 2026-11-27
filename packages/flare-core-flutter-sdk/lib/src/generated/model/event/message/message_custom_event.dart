// GENERATED. Do not edit by hand.

/// A custom domain event in a conversation (message.custom).
final class MessageCustomEvent {
  /// wire: `conversationId`. Conversation the event belongs to.
  final String conversationId;
  /// wire: `namespace`. Business namespace of the event.
  final String namespace;
  /// wire: `name`. Event name inside the namespace.
  final String name;
  /// wire: `version`. Event version tag; absent when the sender gave none.
  final String? version;
  /// wire: `payload`. Event payload bytes, base64 (standard alphabet, padded).
  final String payload;
  /// wire: `attributes`. String attributes the sender attached.
  final Map<String, String> attributes;

  const MessageCustomEvent({
    this.conversationId = '',
    this.namespace = '',
    this.name = '',
    this.version,
    this.payload = '',
    this.attributes = const {},
  });
}
