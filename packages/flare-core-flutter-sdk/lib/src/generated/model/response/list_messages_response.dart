// GENERATED. Do not edit by hand.
import '../entity/message.dart';
import '../entity/timeline_freshness.dart';

/// Message page response.
final class ListMessagesResponse {
  /// wire: `messages`. Returned messages.
  final List<Message> messages;
  /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
  final TimelineFreshness freshness;

  const ListMessagesResponse({
    this.messages = const [],
    required this.freshness,
  });
}
