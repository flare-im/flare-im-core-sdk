// GENERATED. Do not edit by hand.
import 'conversation.dart';
import 'message.dart';
import 'timeline_freshness.dart';

/// ConversationTimelineSnapshot
final class ConversationTimelineSnapshot {
  /// wire: `conversation`. 
  final Conversation? conversation;
  /// wire: `freshness`. Last completed synchronization checkpoint for the conversation.
  final TimelineFreshness freshness;
  /// wire: `hasMore`. 
  final bool hasMore;
  /// wire: `messages`. 
  final List<Message> messages;

  const ConversationTimelineSnapshot({
    this.conversation,
    required this.freshness,
    this.hasMore = false,
    this.messages = const [],
  });
}
