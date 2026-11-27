// GENERATED. Do not edit by hand.

/// Unread state of one conversation row, projected by the core.
final class ConversationUnreadState {
  /// wire: `unreadCount`. Unread messages.
  final Map<String, Object?> unreadCount;
  /// wire: `mentionCount`. Unread mentions of the current user.
  final Map<String, Object?> mentionCount;
  /// wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero.
  final bool mentionMe;
  /// wire: `lastReadSeq`. Read position.
  final Map<String, Object?> lastReadSeq;
  /// wire: `maxSeq`. Latest conversation seq known locally.
  final Map<String, Object?> maxSeq;
  /// wire: `hasUnread`. unreadCount > 0.
  final bool hasUnread;
  /// wire: `needsAttention`. Unread messages remain and one of them mentions the current user.
  final bool needsAttention;

  const ConversationUnreadState({
    required this.unreadCount,
    required this.mentionCount,
    this.mentionMe = false,
    required this.lastReadSeq,
    required this.maxSeq,
    this.hasUnread = false,
    this.needsAttention = false,
  });
}
