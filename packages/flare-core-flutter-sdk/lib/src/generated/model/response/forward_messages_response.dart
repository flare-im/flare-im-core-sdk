// GENERATED. Do not edit by hand.
import '../entity/forward_refusal.dart';

/// message.forward answer.
final class ForwardMessagesResponse {
  /// wire: `failedTargetIds`. Targets that did not get every record, in request order.
  final List<String> failedTargetIds;
  /// wire: `deliveredKeys`. Every record of this pick sent so far; pass back to retry.
  final List<String> deliveredKeys;
  /// wire: `refusal`. Set when Core refused some or all sources.
  final ForwardRefusal? refusal;

  const ForwardMessagesResponse({
    this.failedTargetIds = const [],
    this.deliveredKeys = const [],
    this.refusal,
  });
}
