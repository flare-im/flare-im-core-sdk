// GENERATED. Do not edit by hand.
import '../entity/conversation.dart';
import '../entity/timeline_freshness.dart';

/// Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available.
final class ConversationLookupResponse {
  /// wire: `conversation`. 
  final Conversation? conversation;
  /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
  final TimelineFreshness freshness;

  const ConversationLookupResponse({
    this.conversation,
    required this.freshness,
  });
}
