// GENERATED. Do not edit by hand.
import 'device_connection_quality.dart';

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
  final int lastActiveTimeMs;
  /// wire: `priority`. Device priority.
  final int priority;
  /// wire: `tokenVersion`. Token version.
  final int tokenVersion;
  /// wire: `connectionQuality`. Link quality when measured.
  final DeviceConnectionQuality? connectionQuality;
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
    this.lastActiveTimeMs = 0,
    this.priority = 0,
    this.tokenVersion = 0,
    this.connectionQuality,
    this.conversationId = '',
    this.gatewayId = '',
    this.serverId = '',
  });
}
