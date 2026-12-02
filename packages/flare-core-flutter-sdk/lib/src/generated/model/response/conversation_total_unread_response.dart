// GENERATED. Do not edit by hand.
import '../entity/timeline_freshness.dart';

/// Core-owned unread total for the conversations tab badge.
final class ConversationTotalUnreadResponse {
  /// wire: `totalUnread`. Unread total across all conversations: archived ones count nothing, muted ones count only their mentions.
  final int totalUnread;
  /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
  final TimelineFreshness freshness;

  const ConversationTotalUnreadResponse({
    this.totalUnread = 0,
    required this.freshness,
  });
}
