// GENERATED. Do not edit by hand.

/// 勿扰一组显示的值：关着时也带着时间，再打开时从这份时间开始。
final class AlertQuietHours {
  /// wire: `allowMentions`. 
  final bool allowMentions;
  /// wire: `enabled`. 
  final bool enabled;
  /// wire: `endMinute`. 
  final int endMinute;
  /// wire: `startMinute`. 
  final int startMinute;
  /// wire: `weekdays`. 
  final int weekdays;

  const AlertQuietHours({
    this.allowMentions = false,
    this.enabled = false,
    this.endMinute = 0,
    this.startMinute = 0,
    this.weekdays = 0,
  });
}
