// GENERATED. Do not edit by hand.
import '../entity/conversation_participant.dart';
import '../entity/timeline_freshness.dart';

/// The locally projected participant, absent when the member is unknown to this account.
final class ConversationMemberResponse {
  /// wire: `member`. 
  final ConversationParticipant? member;
  /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
  final TimelineFreshness freshness;

  const ConversationMemberResponse({
    this.member,
    required this.freshness,
  });
}
