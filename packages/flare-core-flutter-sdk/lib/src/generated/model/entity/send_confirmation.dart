// GENERATED. Do not edit by hand.
import 'send_confirmation_state.dart';

/// Persisted carries the server ID and conversation sequence; failed carries the terminal reason. JavaScript adapters reject a sequence outside the safe integer range.
final class SendConfirmation {
  /// wire: `state`. 
  final SendConfirmationState state;
  /// wire: `serverId`. 
  final String? serverId;
  /// wire: `conversationSeq`. 
  final int? conversationSeq;
  /// wire: `reason`. 
  final String? reason;

  const SendConfirmation({
    required this.state,
    this.serverId,
    this.conversationSeq,
    this.reason,
  });
}
