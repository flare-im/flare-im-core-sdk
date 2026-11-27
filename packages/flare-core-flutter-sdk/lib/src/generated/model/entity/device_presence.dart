// GENERATED. Do not edit by hand.
import 'connection_quality.dart';

/// One online device of a user.
final class DevicePresence {
  /// wire: `deviceId`. Device id.
  final String deviceId;
  /// wire: `platform`. Device platform.
  final String platform;
  /// wire: `model`. Device model.
  final String model;
  /// wire: `osVersion`. OS version.
  final String osVersion;
  /// wire: `lastActiveTimeMs`. Last activity (ms).
  final Map<String, Object?> lastActiveTimeMs;
  /// wire: `priority`. Device priority.
  final Map<String, Object?> priority;
  /// wire: `tokenVersion`. Token version.
  final Map<String, Object?> tokenVersion;
  /// wire: `connectionQuality`. Link quality when measured.
  final ConnectionQuality? connectionQuality;
  /// wire: `conversationId`. Conversation the device is in, when it reported one.
  final String conversationId;
  /// wire: `gatewayId`. Gateway holding the link.
  final String gatewayId;
  /// wire: `serverId`. Server holding the link.
  final String serverId;

  const DevicePresence({
    this.deviceId = '',
    this.platform = '',
    this.model = '',
    this.osVersion = '',
    required this.lastActiveTimeMs,
    required this.priority,
    required this.tokenVersion,
    this.connectionQuality,
    this.conversationId = '',
    this.gatewayId = '',
    this.serverId = '',
  });
}
