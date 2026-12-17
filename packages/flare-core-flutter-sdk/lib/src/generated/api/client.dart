// GENERATED. Do not edit by hand.
import 'modules/modules.dart';

typedef JsonObject = Map<String, Object?>;

/// Root SDK client. Create one instance per app/session boundary.
abstract interface class FlareImClient implements SessionApi {
  /// Connection status and manual network lifecycle.
  ConnectionApi get connection;
  /// Platform lifecycle signals the core needs (foreground and background, background wakes, background reach).
  LifecycleApi get lifecycle;
  /// Conversation query and local conversation state.
  ConversationsApi get conversations;
  /// Typed quick-build APIs for all supported message content kinds. Prefer these over raw JSON in adapters.
  MessageBuilderApi get messageBuilder;
  /// Message build, send, query and mutation.
  MessagesApi get messages;
  /// Explicit sync operations.
  SyncApi get sync;
  /// User profile cache (business-fed identity for messages and conversations).
  UserApi get user;
  /// Presence and input state.
  PresenceApi get presence;
  /// Media access URL and local cache operations.
  MediaApi get media;
  /// Capability discovery and optional plugin dispatch through capability dispatch ops.
  CapabilitiesApi get capabilities;
  /// Core observable message/conversation views.
  ViewsApi get views;
  /// Typed SDK event stream.
  EventsApi get events;
  /// SDK version, FFI contract and background reach diagnostics.
  DiagnosticsApi get diagnostics;
  /// Notifications while the live link is up: which conversation is on screen, the user's notification settings, and whether the platform presents alerts in the background. The engine decides and renders every alert itself and hands it over as notification.present, notification.clear and notification.badge events.
  NotificationApi get notification;
}
