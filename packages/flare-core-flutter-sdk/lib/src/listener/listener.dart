// GENERATED. Do not edit by hand.
export 'common.dart';
export 'connection.dart';
export 'conversation.dart';
export 'extension.dart';
export 'lifecycle.dart';
export 'media.dart';
export 'message.dart';
export 'notification.dart';
export 'plugin.dart';
export 'sync.dart';
export 'view.dart';

import 'connection.dart';
import 'conversation.dart';
import 'extension.dart';
import 'lifecycle.dart';
import 'media.dart';
import 'message.dart';
import 'notification.dart';
import 'plugin.dart';
import 'sync.dart';
import 'view.dart';

/// Optional callback surface for apps that prefer one listener object.
abstract class FlareImEventListener
    implements ConnectionEventListener, ConversationEventListener, ExtensionEventListener, LifecycleEventListener, MediaEventListener, MessageEventListener, NotificationEventListener, PluginEventListener, SyncEventListener, ViewEventListener {
  const FlareImEventListener();
}
