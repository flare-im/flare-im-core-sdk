// GENERATED. Do not edit by hand.
import '../entity/user_ref.dart';

/// Identifies a member of a conversation in the active account's local projection.
final class ConversationMemberRequest {
  /// wire: `conversationId`. 
  final String conversationId;
  /// wire: `user`. 
  final UserRef user;

  const ConversationMemberRequest({
    this.conversationId = '',
    required this.user,
  });
}
