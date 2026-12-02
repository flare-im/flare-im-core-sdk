// GENERATED. Do not edit by hand.
import 'device_presence.dart';
import 'presence_display.dart';
import 'presence_freshness.dart';

/// A user's presence as the core reads it.
final class UserPresence {
  /// wire: `userId`. User id.
  final String userId;
  /// wire: `isOnline`. Whether any device is online.
  final bool isOnline;
  /// wire: `status`. Status the user set (online, busy, away, offline, invisible).
  final String status;
  /// wire: `lastSeenMs`. Last time seen (ms); 0 when never seen.
  final int lastSeenMs;
  /// wire: `devices`. Online devices.
  final List<DevicePresence> devices;
  /// wire: `display`. Presence to show, projected by the core: busy or away while online with that status, otherwise online; offline when seen before; absent for a user never seen.
  final PresenceDisplay? display;
  /// wire: `freshness`. Freshness of the locally observed or fetched presence.
  final PresenceFreshness freshness;

  const UserPresence({
    this.userId = '',
    this.isOnline = false,
    this.status = '',
    this.lastSeenMs = 0,
    this.devices = const [],
    this.display,
    required this.freshness,
  });
}
