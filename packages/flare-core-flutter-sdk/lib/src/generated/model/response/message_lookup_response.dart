// GENERATED. Do not edit by hand.
import '../entity/message.dart';
import '../entity/timeline_freshness.dart';

/// A local message lookup and its checkpoint. Missing or ambiguous messages leave the checkpoint available.
final class MessageLookupResponse {
  /// wire: `message`. 
  final Message? message;
  /// wire: `freshness`. Last completed synchronization checkpoint for this projection.
  final TimelineFreshness freshness;

  const MessageLookupResponse({
    this.message,
    required this.freshness,
  });
}
