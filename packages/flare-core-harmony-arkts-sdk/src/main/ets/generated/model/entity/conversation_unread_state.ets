// GENERATED. Do not edit by hand.

/** Unread state of one conversation row, projected by the core. */
export interface ConversationUnreadState {
  /** wire: `unreadCount`. Unread messages. */
  unreadCount: Record<string, Object>;
  /** wire: `mentionCount`. Unread mentions of the current user. */
  mentionCount: Record<string, Object>;
  /** wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero. */
  mentionMe: boolean;
  /** wire: `lastReadSeq`. Read position. */
  lastReadSeq: Record<string, Object>;
  /** wire: `maxSeq`. Latest conversation seq known locally. */
  maxSeq: Record<string, Object>;
  /** wire: `hasUnread`. unreadCount > 0. */
  hasUnread: boolean;
  /** wire: `needsAttention`. Unread messages remain and one of them mentions the current user. */
  needsAttention: boolean;
}
