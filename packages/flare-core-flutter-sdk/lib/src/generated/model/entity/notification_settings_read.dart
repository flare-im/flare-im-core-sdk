// GENERATED. Do not edit by hand.
import 'timeline_freshness.dart';
import 'user_notification_settings.dart';

/// Local notification settings and their completed checkpoint.
final class NotificationSettingsRead {
  /// wire: `value`. 
  final UserNotificationSettings? value;
  /// wire: `freshness`. 
  final TimelineFreshness freshness;

  const NotificationSettingsRead({
    this.value,
    required this.freshness,
  });
}
