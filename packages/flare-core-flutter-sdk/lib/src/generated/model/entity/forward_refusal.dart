// GENERATED. Do not edit by hand.
import 'forward_refusal_scope.dart';

/// Core refused the forward; nothing was sent.
final class ForwardRefusal {
  /// wire: `scope`. some or all of the picked messages.
  final ForwardRefusalScope scope;
  /// wire: `messageIds`. The refused messages as Core names them (server id, else client id).
  final List<String> messageIds;

  const ForwardRefusal({
    required this.scope,
    this.messageIds = const [],
  });
}
