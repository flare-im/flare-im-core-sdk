// GENERATED. Do not edit by hand.
import 'notification_alert_preferences.dart';

/// `notification.change_alert_preferences` 的答复：这次改动落定后页面该显示的值。
final class NotificationAlertSaveResult {
  /// wire: `saveFailed`. 这一轮保存里有一次被拒或失败（别的设备先改了也算），页面提示「没保存上」。
  final bool saveFailed;
  /// wire: `superseded`. 之后又改了一次：这个答复不用管，以最后一次改动的答复为准。
  final bool superseded;
  /// wire: `value`. 保存后存着的值；保存失败时是重新读到的服务端的值。
  final NotificationAlertPreferences value;

  const NotificationAlertSaveResult({
    this.saveFailed = false,
    this.superseded = false,
    required this.value,
  });
}
