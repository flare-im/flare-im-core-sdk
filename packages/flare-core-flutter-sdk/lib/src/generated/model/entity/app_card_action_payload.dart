// GENERATED. Do not edit by hand.

/// An application-defined card action descriptor.
final class AppCardActionPayload {
  /// wire: `id`. 
  final String id;
  /// wire: `label`. 
  final String label;
  /// wire: `actionType`. 
  final String actionType;
  /// wire: `target`. 
  final String target;
  /// wire: `attributes`. 
  final Map<String, String> attributes;

  const AppCardActionPayload({
    this.id = '',
    this.label = '',
    this.actionType = '',
    this.target = '',
    this.attributes = const {},
  });
}
