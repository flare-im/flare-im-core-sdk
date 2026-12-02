/** GENERATED. Do not edit by hand. */
import type { MessageReadSummary } from './message_read_summary';

/** One page of reader identifiers in ascending order, with availability and optional summary and cursor. */
export interface ReadReceiptMembersPage {
  /** wire: `conversationId`.  */
  conversationId: string;
  /** wire: `serverMsgId`.  */
  serverMsgId: string;
  /** wire: `available`.  */
  available: boolean;
  /** wire: `summary`.  */
  summary?: MessageReadSummary;
  /** wire: `userIds`.  */
  userIds: string[];
  /** wire: `nextCursor`.  */
  nextCursor?: string;
  /** wire: `hasMore`.  */
  hasMore: boolean;
}
