// GENERATED. Do not edit by hand.
import '../entity/conversation.dart';
import '../entity/timeline_freshness.dart';

/// Conversation list response.
final class ListConversationsResponse {
  /// wire: `conversations`. Returned conversations.
  final List<Conversation> conversations;
  /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
  final TimelineFreshness freshness;

  const ListConversationsResponse({
    this.conversations = const [],
    required this.freshness,
  });
}
