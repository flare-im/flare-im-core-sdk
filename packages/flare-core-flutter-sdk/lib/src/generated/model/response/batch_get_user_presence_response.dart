// GENERATED. Do not edit by hand.
import '../entity/user_presence.dart';

/// Presence of the requested users, one entry per distinct requested id, in request order.
final class BatchGetUserPresenceResponse {
  /// wire: `presences`. One entry per requested user.
  final List<UserPresence> presences;

  const BatchGetUserPresenceResponse({
    this.presences = const [],
  });
}
