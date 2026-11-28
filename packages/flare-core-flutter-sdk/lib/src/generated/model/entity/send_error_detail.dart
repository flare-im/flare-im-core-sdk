// GENERATED. Do not edit by hand.

/// Structured rejection the server attached to a failed send ACK.
final class SendErrorDetail {
  /// wire: `code`. Server error code.
  final int code;
  /// wire: `reason`. Machine-readable reason, e.g. a PreSend rejection code.
  final String reason;
  /// wire: `message`. Human-readable message.
  final String message;
  /// wire: `track`. Trace id for support; may be empty.
  final String track;

  const SendErrorDetail({
    this.code = 0,
    this.reason = '',
    this.message = '',
    this.track = '',
  });
}
