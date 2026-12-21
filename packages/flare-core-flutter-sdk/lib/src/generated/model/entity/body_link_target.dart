// GENERATED. Do not edit by hand.
import 'body_link_activation.dart';

/// A normalized HTTP(S) destination and its activation decision.
final class BodyLinkTarget {
  /// wire: `url`. Normalized HTTP or HTTPS destination.
  final String url;
  /// wire: `host`. Normalized destination host for presentation.
  final String host;
  /// wire: `activation`. Core's decision on direct activation or confirmation.
  final BodyLinkActivation activation;

  const BodyLinkTarget({
    this.url = '',
    this.host = '',
    required this.activation,
  });
}
