// GENERATED. Do not edit by hand.
import 'body_link_range.dart';
import 'body_link_target.dart';

/// An actionable, display-only annotation of a timeline message body.
final class BodyLink {
  /// wire: `path`. JSON Pointer from the content payload (message.content on the wire, message.content.data in the SDK). At any docJson field, continue into the parsed RichDoc. The empty pointer identifies a root link card.
  final String path;
  /// wire: `range`. Omitted for the entire RichDoc link node or link card.
  final BodyLinkRange? range;
  /// wire: `rawUrl`. Complete source address on every span of a RichDoc link, before normalization. Use it for routing.
  final String rawUrl;
  /// wire: `target`. Destination and activation decision for the annotated text or node.
  final BodyLinkTarget target;

  const BodyLink({
    this.path = '',
    this.range,
    this.rawUrl = '',
    required this.target,
  });
}
