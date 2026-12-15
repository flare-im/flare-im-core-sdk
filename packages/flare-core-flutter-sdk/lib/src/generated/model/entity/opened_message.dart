// GENERATED. Do not edit by hand.

/// Single-use result. Do not log, persist or cache the content.
final class OpenedMessage {
  /// wire: `expired`. No content may be displayed.
  final bool expired;
  /// wire: `text`. Text for the current viewer.
  final String? text;
  /// wire: `imageBase64`. Inline JPEG or PNG bytes as standard base64.
  final String? imageBase64;
  /// wire: `firstTriggeredAt`. First authorized open in Unix milliseconds.
  final int? firstTriggeredAt;
  /// wire: `expireAt`. Display deadline in Unix milliseconds.
  final int? expireAt;
  /// wire: `remainingMs`. Remaining display time at delivery in milliseconds.
  final int remainingMs;

  const OpenedMessage({
    this.expired = false,
    this.text,
    this.imageBase64,
    this.firstTriggeredAt,
    this.expireAt,
    this.remainingMs = 0,
  });
}
