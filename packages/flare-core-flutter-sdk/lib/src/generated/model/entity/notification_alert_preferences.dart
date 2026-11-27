// GENERATED. Do not edit by hand.
import 'alert_quiet_hours.dart';
import 'multi_device_alert_policy.dart';
import 'notification_preview.dart';

/// 设置页「提醒」三组显示的值。
final class NotificationAlertPreferences {
  /// wire: `multiDevice`. 
  final MultiDeviceAlertPolicy multiDevice;
  /// wire: `preview`. 
  final NotificationPreview preview;
  /// wire: `quietHours`. 
  final AlertQuietHours quietHours;

  const NotificationAlertPreferences({
    required this.multiDevice,
    required this.preview,
    required this.quietHours,
  });
}
