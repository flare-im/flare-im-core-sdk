// GENERATED. Do not edit by hand.
import 'content_visibility.dart';
import 'message_retention_lifecycle.dart';

/// Viewer-specific retention projection. All timestamps are Unix milliseconds.
final class MessageRetentionState {
  /// wire: `lifecycle`. Retention lifecycle.
  final MessageRetentionLifecycle lifecycle;
  /// wire: `contentVisibility`. Visibility of the stored content.
  final ContentVisibility contentVisibility;
  /// wire: `firstTriggeredAt`. Time of the first authorized open.
  final int? firstTriggeredAt;
  /// wire: `expireAt`. Server deadline.
  final int? expireAt;
  /// wire: `expiredAt`. Time of expiry.
  final int? expiredAt;
  /// wire: `purgedAt`. Time of deletion.
  final int? purgedAt;

  const MessageRetentionState({
    required this.lifecycle,
    required this.contentVisibility,
    this.firstTriggeredAt,
    this.expireAt,
    this.expiredAt,
    this.purgedAt,
  });
}
