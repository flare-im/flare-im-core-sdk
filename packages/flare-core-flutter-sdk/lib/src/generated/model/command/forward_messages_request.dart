// GENERATED. Do not edit by hand.

/// message.forward request.
final class ForwardMessagesRequest {
  /// wire: `targetIds`. Conversations to forward to, in order.
  final List<String> targetIds;
  /// wire: `sourceMessageIds`. The picked messages (client or server ids), in the order they go out.
  final List<String> sourceMessageIds;
  /// wire: `merge`. One merged record per target; false (default) forwards one record per message.
  final bool? merge;
  /// wire: `forwardTitle`. Title of a merged record; empty lets the kit name it.
  final String? forwardTitle;
  /// wire: `deliveredKeys`. deliveredKeys of the previous answer for the same pick: those records are not sent again.
  final List<String>? deliveredKeys;

  const ForwardMessagesRequest({
    this.targetIds = const [],
    this.sourceMessageIds = const [],
    this.merge,
    this.forwardTitle,
    this.deliveredKeys,
  });
}
