/** GENERATED. Do not edit by hand. */

/** Unread state of one conversation row, projected by the core. */
export interface ConversationUnreadState {
  /** wire: `unreadCount`. Unread messages. */
  unreadCount: number;
  /** wire: `mentionCount`. Unread mentions of the current user. */
  mentionCount: number;
  /** wire: `mentionMe`. Someone mentioned the current user: the mentionMe flag or a mention count above zero. */
  mentionMe: boolean;
  /** wire: `lastReadSeq`. Read position. */
  lastReadSeq: number;
  /** wire: `maxSeq`. Latest conversation seq known locally. */
  maxSeq: number;
  /** wire: `hasUnread`. unreadCount > 0. */
  hasUnread: boolean;
  /** wire: `needsAttention`. Unread messages remain and one of them mentions the current user. */
  needsAttention: boolean;
}
