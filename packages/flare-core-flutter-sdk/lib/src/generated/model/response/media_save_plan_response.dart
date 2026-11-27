// GENERATED. Do not edit by hand.
import '../entity/media_save_plan_item.dart';

/// media.save_plan answer.
final class MediaSavePlanResponse {
  /// wire: `items`. In message order; empty when the message carries nothing to save.
  final List<MediaSavePlanItem> items;

  const MediaSavePlanResponse({
    this.items = const [],
  });
}
