// GENERATED. Do not edit by hand.

/// Unread state of one conversation row, projected by the core.
final class ConversationUnreadState {
  /// wire: `unreadCount`. Unread messages.
  final int unreadCount;
  /// wire: `mentionCount`. Unread mentions of the current user.
  final int mentionCount;
  /// wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero.
  final bool mentionMe;
  /// wire: `lastReadSeq`. Read position.
  final int lastReadSeq;
  /// wire: `maxSeq`. Latest conversation seq known locally.
  final int maxSeq;
  /// wire: `hasUnread`. unreadCount > 0.
  final bool hasUnread;
  /// wire: `needsAttention`. Unread messages remain and one of them mentions the current user.
  final bool needsAttention;

  const ConversationUnreadState({
    this.unreadCount = 0,
    this.mentionCount = 0,
    this.mentionMe = false,
    this.lastReadSeq = 0,
    this.maxSeq = 0,
    this.hasUnread = false,
    this.needsAttention = false,
  });
}
