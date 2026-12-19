// GENERATED. Do not edit by hand.
import 'alert_quiet_hours.dart';
import 'multi_device_alert_policy.dart';
import 'notification_preview.dart';

/// 设置页「提醒」显示的值。
final class NotificationAlertPreferences {
  /// wire: `multiDevice`. 
  final MultiDeviceAlertPolicy multiDevice;
  /// wire: `preview`. 
  final NotificationPreview preview;
  /// wire: `quietHours`. 
  final AlertQuietHours quietHours;
  /// wire: `sound`. Allow the notification alert sound.
  final bool sound;
  /// wire: `vibration`. Allow vibration on devices that support it.
  final bool vibration;

  const NotificationAlertPreferences({
    required this.multiDevice,
    required this.preview,
    required this.quietHours,
    this.sound = true,
    this.vibration = true,
  });
}
