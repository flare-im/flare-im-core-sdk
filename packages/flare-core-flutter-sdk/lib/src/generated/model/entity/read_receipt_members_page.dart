// GENERATED. Do not edit by hand.
import 'message_read_summary.dart';

/// One page of reader identifiers in ascending order, with availability and optional summary and cursor.
final class ReadReceiptMembersPage {
  /// wire: `conversationId`. 
  final String conversationId;
  /// wire: `serverMsgId`. 
  final String serverMsgId;
  /// wire: `available`. 
  final bool available;
  /// wire: `summary`. 
  final MessageReadSummary? summary;
  /// wire: `userIds`. 
  final List<String> userIds;
  /// wire: `nextCursor`. 
  final String? nextCursor;
  /// wire: `hasMore`. 
  final bool hasMore;

  const ReadReceiptMembersPage({
    this.conversationId = '',
    this.serverMsgId = '',
    this.available = false,
    this.summary,
    this.userIds = const [],
    this.nextCursor,
    this.hasMore = false,
  });
}
