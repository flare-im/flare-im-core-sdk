// GENERATED. Do not edit by hand.
import '../../entity/presence_display.dart';

/// Presence notification payload.
final class PresenceChangedEvent {
  /// wire: `conversationId`. Conversation id when presence is scoped to a conversation.
  final String? conversationId;
  /// wire: `userId`. User id.
  final String userId;
  /// wire: `status`. Presence status.
  final String status;
  /// wire: `display`. Presence to show for the status, projected by the core with the presence.get rule: offline for offline or invisible, busy or away for that status, otherwise online.
  final PresenceDisplay? display;
  /// wire: `extra`. Opaque presence details.
  final Map<String, String> extra;

  const PresenceChangedEvent({
    this.conversationId,
    this.userId = '',
    this.status = '',
    this.display,
    this.extra = const {},
  });
}
