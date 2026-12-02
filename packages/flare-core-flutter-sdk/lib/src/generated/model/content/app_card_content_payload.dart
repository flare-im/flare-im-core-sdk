// GENERATED. Do not edit by hand.
import '../entity/app_card_action_payload.dart';

/// Application card envelope. Payload bytes and action descriptors are supplied by the owner of the card type.
final class AppCardContentPayload {
  /// wire: `appId`. 
  final String appId;
  /// wire: `cardType`. 
  final String cardType;
  /// wire: `title`. 
  final String title;
  /// wire: `subtitle`. 
  final String subtitle;
  /// wire: `summary`. 
  final String summary;
  /// wire: `thumbnailUrl`. 
  final String thumbnailUrl;
  /// wire: `payloadSchema`. 
  final String payloadSchema;
  /// wire: `payload`. 
  final List<int> payload;
  /// wire: `actions`. 
  final List<AppCardActionPayload> actions;
  /// wire: `attributes`. 
  final Map<String, String> attributes;

  const AppCardContentPayload({
    this.appId = '',
    this.cardType = '',
    this.title = '',
    this.subtitle = '',
    this.summary = '',
    this.thumbnailUrl = '',
    this.payloadSchema = '',
    this.payload = const [],
    this.actions = const [],
    this.attributes = const {},
  });
}
