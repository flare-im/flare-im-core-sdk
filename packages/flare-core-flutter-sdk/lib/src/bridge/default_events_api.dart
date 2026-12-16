import '../generated/api/api.dart';
import '../generated/contract/bridge_contract.dart';
import '../generated/listener/listener.dart';
import '../generated/model/model.dart';
import '../generated/adapter/codec/wire_codec.dart';

typedef _UntypedHandler = void Function(Object event);

/// Local event fan-out for object listeners and typed `on*` registrations.
final class DefaultEventsApi implements EventsApi {
  DefaultEventsApi(this._bridge);

  final NativeBridge _bridge;
  final _subscriptions = <Object, _DefaultEventSubscription>{};
  int _nextId = 1;

  @override
  Future<Map<String, Object?>> subscribeEvents(Map<String, Object?> request) {
    return _bridge.invoke<Map<String, Object?>>(NativeCallMap.eventSubscribe, {
      'handler': _handleNativeEvent,
    });
  }

  @override
  Future<Map<String, Object?>> subscribeEventsBatch(
      Map<String, Object?> request) {
    return _bridge
        .invoke<Map<String, Object?>>(NativeCallMap.eventSubscribeBatch, {
      'handler': _handleNativeEvent,
    });
  }

  @override
  Future<void> unsubscribe(Map<String, Object?> request) {
    return _bridge.invoke<void>(NativeCallMap.eventUnsubscribe, request);
  }

  @override
  Future<void> unsubscribeAll() {
    removeAllListeners();
    return _bridge.invoke<void>(NativeCallMap.eventUnsubscribeAll);
  }

  /// Drops every local listener and keeps the native subscriptions, which the
  /// bridge drops on dispose.
  void removeAllListeners() => _subscriptions.clear();

  @override
  EventSubscription addEventListener(FlareImEventListener listener) {
    return _add(_ListenerHandler(listener));
  }

  @override
  void removeEventListener(EventSubscription subscription) {
    subscription.unsubscribe();
  }

  EventSubscription _add(Object handler) {
    final id = _nextId++;
    final sub = _DefaultEventSubscription(id, () => _subscriptions.remove(id));
    sub.handler = handler;
    _subscriptions[id] = sub;
    return sub;
  }

  void emitLifecycle(LifecycleEvent event) => _emit(event);
  void emitMessageSendAck(MessageSendAckEvent event) => _emit(event);
  void emitMessageSendFailed(MessageSendFailedEvent event) => _emit(event);

  void _handleNativeEvent(int eventType, Object? payload) {
    final eventPayload = payload is Map ? payload : const <Object?, Object?>{};
    switch (eventType) {
      case EventCode.connectionStatus:
        _emit(connectionStatusFromJson(eventPayload));
      case EventCode.connectionSyncStateChanged:
        _emit(connectionSyncStateEventFromJson(eventPayload));
      case EventCode.connectionServerClock:
        _emit(serverClockResponseFromJson(eventPayload));


      case EventCode.messageSendAck:
        final rawAck = eventPayload['ack'];
        _emit(MessageSendAckEvent(
          ack: sendAckFromJson(
            rawAck is Map ? _requiredEventMap(rawAck, 'ack') : eventPayload,
          ),
        ));
      case EventCode.messageSendFailed:
        _emit(MessageSendFailedEvent(
          clientMsgId:
              _requiredEventString(eventPayload['clientMsgId'], 'clientMsgId'),
          reason: _requiredEventString(eventPayload['reason'], 'reason'),
          error: sdkErrorPayloadFromJson(eventPayload['error']),
        ));
      case EventCode.messageReceived:
        _emit(
          MessageReceivedEvent(
            message: messageFromJson(
              _messagePayloadFromReceivedEvent(eventPayload),
            ),
          ),
        );
      case EventCode.messageReceivedBatch:
        _emit(
          MessageReceivedBatchEvent(
            messages: _requiredEventListOfMaps(
              eventPayload['messages'],
              'messages',
            ).map(messageFromJson).toList(growable: false),
          ),
        );
      case EventCode.messageTyping:
        _emit(TypingEvent(
          conversationId: _requiredEventString(
            eventPayload['conversationId'],
            'conversationId',
          ),
          userId: _requiredEventString(eventPayload['userId'], 'userId'),
          typing: _requiredEventBool(eventPayload['typing'], 'typing'),
        ));
      case EventCode.messageTypingAggregate:
        _emit(TypingAggregateEvent(
          conversationId: _requiredEventString(
            eventPayload['conversationId'],
            'conversationId',
          ),
          typingUserIds: _requiredEventStringList(
            eventPayload['typingUserIds'],
            'typingUserIds',
          ),
          typingCount:
              _requiredEventInt(eventPayload['typingCount'], 'typingCount'),
        ));
      case EventCode.messageReadReceipt:
        _emit(ReadReceiptEvent(
          conversationId: _requiredEventString(
            eventPayload['conversationId'],
            'conversationId',
          ),
          userId: _requiredEventString(eventPayload['userId'], 'userId'),
          readSeq:
              _requiredPositiveEventInt(eventPayload['readSeq'], 'readSeq'),
        ));
      case EventCode.messageReactionChanged:
        _emit(ReactionChangedEvent(
          conversationId: _requiredEventString(
            eventPayload['conversationId'],
            'conversationId',
          ),
          serverMsgId:
              _requiredEventString(eventPayload['serverMsgId'], 'serverMsgId'),
          userId: _requiredEventString(eventPayload['userId'], 'userId'),
          emoji: _requiredEventString(eventPayload['emoji'], 'emoji'),
          action: _requiredEventInt(eventPayload['action'], 'action'),
        ));
      case EventCode.messageRecalled:
        _emit(messageMutationFromPayload(
          MessageEventName.recalled,
          eventPayload,
        ));
      case EventCode.messageEdited:
        _emit(messageMutationFromPayload(
          MessageEventName.edited,
          eventPayload,
        ));
      case EventCode.messageDeleted:
        _emit(messageMutationFromPayload(
          MessageEventName.deleted,
          eventPayload,
        ));
      case EventCode.messagePinned:
        _emit(messageMutationFromPayload(
          MessageEventName.pinned,
          eventPayload,
        ));
      case EventCode.messageUnpinned:
        _emit(messageMutationFromPayload(
          MessageEventName.unpinned,
          eventPayload,
        ));
      case EventCode.messageMarked:
        _emit(messageMutationFromPayload(
          MessageEventName.marked,
          eventPayload,
        ));
      case EventCode.messageUnmarked:
        _emit(messageMutationFromPayload(
          MessageEventName.unmarked,
          eventPayload,
        ));
      case EventCode.messagePluginStateChanged:
        _emit(messageMutationFromPayload(
          MessageEventName.pluginStateChanged,
          eventPayload,
        ));
      case EventCode.messageRetentionScheduled:
        _emit(messageMutationFromPayload(
          MessageEventName.retentionScheduled,
          eventPayload,
        ));
      case EventCode.messageRetentionExpired:
        _emit(messageMutationFromPayload(
          MessageEventName.retentionExpired,
          eventPayload,
        ));
      case EventCode.messageRetentionPurged:
        _emit(messageMutationFromPayload(
          MessageEventName.retentionPurged,
          eventPayload,
        ));
      case EventCode.conversationSynced:
      case EventCode.conversationCreated:
      case EventCode.conversationUpdated:
      case EventCode.conversationUnreadCountChanged:
      case EventCode.conversationDeleted:
        _emit(conversationEventFromCode(eventType, eventPayload));
      case EventCode.syncStarted:
      case EventCode.syncFinished:
      case EventCode.syncFailed:
      case EventCode.syncProgress:
      case EventCode.syncTaskCompleted:
      case EventCode.syncStateChanged:
      case EventCode.syncResyncNeeded:
      case EventCode.syncReadiness:
        _emit(syncEventFromCode(eventType, eventPayload));
      case EventCode.messagePresenceChanged:
        final display = _optionalEventString(eventPayload['display'], 'display');
        _emit(PresenceChangedEvent(
          conversationId: _optionalEventString(
              eventPayload['conversationId'], 'conversationId'),
          userId: _requiredEventString(eventPayload['userId'], 'userId'),
          status: _requiredEventString(eventPayload['status'], 'status'),
          display: display == null
              ? null
              : PresenceDisplay.values.firstWhere(
                  (value) => value.name == display,
                  orElse: () => _invalidEventField(
                      'display', 'online, busy, away or offline'),
                ),
          extra: _optionalEventStringMap(eventPayload['extra'], 'extra'),
        ));
      case EventCode.messageCustom:
        final body = eventPayload['payload'];
        if (body is! String) _invalidEventField('payload', 'base64 string');
        _emit(MessageCustomEvent(
          conversationId: _requiredEventString(
              eventPayload['conversationId'], 'conversationId'),
          namespace:
              _requiredEventString(eventPayload['namespace'], 'namespace'),
          name: _requiredEventString(eventPayload['name'], 'name'),
          version: _optionalEventString(eventPayload['version'], 'version'),
          payload: body,
          attributes: _optionalEventStringMap(
              eventPayload['attributes'], 'attributes'),
        ));
      case EventCode.messageReadSummariesChanged:
        _emit(ReadSummariesChangedEvent(
          conversationId: _requiredEventString(
              eventPayload['conversationId'], 'conversationId'),
          messageIds: _requiredEventStringList(
              eventPayload['messageIds'], 'messageIds'),
        ));
      case EventCode.notificationReceived:
        _emit(NotificationReceivedEvent(message: messageFromJson(eventPayload)));
      case EventCode.pluginRealtime:
        _emit(PluginRealtimeEvent(
          pluginId: _requiredEventString(eventPayload['pluginId'], 'pluginId'),
          packetType:
              _requiredEventString(eventPayload['packetType'], 'packetType'),
          conversationId: _requiredEventString(
            eventPayload['conversationId'],
            'conversationId',
          ),
          payload: _requiredEventObject(eventPayload['payload'], 'payload'),
          deliveryId:
              _requiredEventString(eventPayload['deliveryId'], 'deliveryId'),
          expiresAtMs:
              _requiredEventInt(eventPayload['expiresAtMs'], 'expiresAtMs'),
        ));
      case EventCode.pluginCatalogChanged:
        _emit(PluginCatalogChangedEvent(
          version: _requiredEventString(eventPayload['version'], 'version'),
        ));
      case EventCode.pluginCapabilityRequest:
        _emit(PluginCapabilityRequestEvent(
          requestId: _requiredEventInt(eventPayload['requestId'], 'requestId'),
          method: _requiredEventString(eventPayload['method'], 'method'),
          request: _requiredEventObject(eventPayload['request'], 'request'),
        ));
      case EventCode.pluginBundleEvent:
        _emit(PluginBundleEvent(
          sessionId:
              _requiredEventString(eventPayload['sessionId'], 'sessionId'),
          envelope: _optionalEventString(eventPayload['envelope'], 'envelope'),
          close: _optionalEventString(eventPayload['close'], 'close'),
        ));
      case EventCode.notificationPresent:
        _emit(notificationPresentationFromJson(eventPayload));
      case EventCode.notificationClear:
        _emit(NotificationClearEvent(
          collapseIds: _requiredEventStringList(
            eventPayload['collapseIds'],
            'collapseIds',
          ),
          all: _requiredEventBool(eventPayload['all'], 'all'),
        ));
      case EventCode.notificationBadge:
        _emit(NotificationBadgeEvent(
          count: _requiredEventInt(eventPayload['count'], 'count'),
        ));
      case EventCode.notificationSettingsUpdated:
        _emit(NotificationSettingsUpdatedEvent(
          settingsVersion: _requiredEventInt(eventPayload['settingsVersion'], 'settingsVersion'),
        ));
      case EventCode.viewUpdated:
        _emit(viewUpdateFromJson(eventPayload));
      // Core also publishes binary payloads (as JSON byte arrays); those stay
      // off onExtensionEvent.
      case EventCode.extensionEvent
          when eventPayload['source'] is String &&
              eventPayload['eventType'] is String &&
              eventPayload['payload'] is Map:
        _emit(ExtensionEvent(
          source: eventPayload['source'] as String,
          eventType: eventPayload['eventType'] as String,
          payload: _requiredEventObject(eventPayload['payload'], 'payload'),
        ));
      default:
        _emit(<String, Object?>{
          'type': 'unknown',
          'name': 'unknown',
          'event': 'unknown',
          'eventType': eventType,
          'payload': eventPayload,
        });
    }
  }

  void _emit(Object event) {
    final current = List<_DefaultEventSubscription>.of(_subscriptions.values);
    for (final sub in current) {
      try {
        sub.dispatch(event);
      } catch (error, stackTrace) {
        _reportListenerError(error, stackTrace);
      }
    }
  }

  @override
  EventSubscription onInitializing(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.initializing);
  @override
  EventSubscription onInitialized(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.initialized);
  @override
  EventSubscription onInitFailed(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.initFailed);
  @override
  EventSubscription onLoginSucceeded(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.loginSucceeded);
  @override
  EventSubscription onLoginFailed(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.loginFailed);
  @override
  EventSubscription onLoggedOut(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.loggedOut);
  @override
  EventSubscription onDisposed(EventCallback<LifecycleEvent> listener) =>
      _addWhere(listener, (event) => event.name == LifecycleEventName.disposed);
  @override
  EventSubscription onConnectionStatusChanged(EventCallback<ConnectionStatus> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onConnectionSyncStateChanged(EventCallback<ConnectionSyncStateEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onServerClockChanged(EventCallback<ServerClockResponse> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageReceived(EventCallback<MessageReceivedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageReceivedBatch(EventCallback<MessageReceivedBatchEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageSendAck(EventCallback<MessageSendAckEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageSendFailed(EventCallback<MessageSendFailedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageRecalled(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.recalled);
  @override
  EventSubscription onMessageEdited(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.edited);
  @override
  EventSubscription onMessageDeleted(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.deleted);
  @override
  EventSubscription onMessageReadReceipt(EventCallback<ReadReceiptEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageReactionChanged(EventCallback<ReactionChangedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onInputStatusChanged(EventCallback<TypingEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onTypingAggregateChanged(EventCallback<TypingAggregateEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageRetentionScheduled(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.retentionScheduled);
  @override
  EventSubscription onMessageRetentionExpired(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.retentionExpired);
  @override
  EventSubscription onMessageRetentionPurged(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.retentionPurged);
  @override
  EventSubscription onMessagePinned(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.pinned);
  @override
  EventSubscription onMessageUnpinned(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.unpinned);
  @override
  EventSubscription onMessageMarked(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.marked);
  @override
  EventSubscription onMessageUnmarked(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.unmarked);
  @override
  EventSubscription onMessagePluginStateChanged(EventCallback<MessageMutationEvent> listener) =>
      _addWhere(listener, (event) => event.name == MessageEventName.pluginStateChanged);
  @override
  EventSubscription onMessageReadSummariesChanged(EventCallback<ReadSummariesChangedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onPresenceChanged(EventCallback<PresenceChangedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onMessageCustomEvent(EventCallback<MessageCustomEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onViewUpdated(EventCallback<ViewUpdate> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onNewConversation(EventCallback<ConversationEvent> listener) =>
      _addWhere(listener, (event) => event.name == ConversationEventName.created);
  @override
  EventSubscription onConversationsSynced(EventCallback<ConversationEvent> listener) =>
      _addWhere(listener, (event) => event.name == ConversationEventName.synced);
  @override
  EventSubscription onConversationChanged(EventCallback<ConversationEvent> listener) =>
      _addWhere(listener, (event) => event.name == ConversationEventName.updated);
  @override
  EventSubscription onTotalUnreadMessageCountChanged(EventCallback<ConversationEvent> listener) =>
      _addWhere(listener, (event) => event.name == ConversationEventName.unreadCountChanged);
  @override
  EventSubscription onConversationDeleted(EventCallback<ConversationEvent> listener) =>
      _addWhere(listener, (event) => event.name == ConversationEventName.deleted);
  @override
  EventSubscription onSyncServerStart(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.started);
  @override
  EventSubscription onSyncServerFinish(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.finished);
  @override
  EventSubscription onSyncServerFailed(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.failed);
  @override
  EventSubscription onSyncProgress(EventCallback<ProgressEvent> listener) =>
      _add((Object event) {
        final progress = _syncProgressOf(event);
        if (progress != null) listener(progress);
      });
  @override
  EventSubscription onSyncTaskCompleted(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.taskCompleted);
  @override
  EventSubscription onSyncStateChanged(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.stateChanged);
  @override
  EventSubscription onSyncResyncNeeded(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.resyncNeeded);
  @override
  EventSubscription onSyncReadiness(EventCallback<SyncEvent> listener) =>
      _addWhere(listener, (event) => event.name == SyncEventName.readiness);
  @override
  EventSubscription onUploadProgress(EventCallback<ProgressEvent> listener) =>
      _addWhere(listener, (event) => event.name == ProgressEventName.uploadProgress);
  @override
  EventSubscription onDownloadProgress(EventCallback<ProgressEvent> listener) =>
      _addWhere(listener, (event) => event.name == ProgressEventName.downloadProgress);
  @override
  EventSubscription onPluginRealtime(EventCallback<PluginRealtimeEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onPluginCatalogChanged(EventCallback<PluginCatalogChangedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onPluginCapabilityRequest(EventCallback<PluginCapabilityRequestEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onPluginBundleEvent(EventCallback<PluginBundleEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onExtensionEvent(EventCallback<ExtensionEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onNotificationReceived(EventCallback<NotificationReceivedEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onNotificationPresent(EventCallback<NotificationPresentation> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onNotificationClear(EventCallback<NotificationClearEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onNotificationBadge(EventCallback<NotificationBadgeEvent> listener) =>
      _addTyped(listener);
  @override
  EventSubscription onNotificationSettingsUpdated(EventCallback<NotificationSettingsUpdatedEvent> listener) =>
      _addTyped(listener);

  EventSubscription _addTyped<T>(EventCallback<T> callback) {
    return _addWhere(callback, (_) => true);
  }

  EventSubscription _addWhere<T>(
    EventCallback<T> callback,
    bool Function(dynamic event) test,
  ) {
    return _add((Object event) {
      if (event is T && test(event)) {
        callback(event as T);
      }
    });
  }
}

void _reportListenerError(Object error, StackTrace stackTrace) {
  // Generated SDK code must isolate listener failures while still surfacing them.
  // ignore: avoid_print
  print('flare-core event listener failed: $error\n$stackTrace');
}

final class _DefaultEventSubscription implements EventSubscription {
  _DefaultEventSubscription(this.id, this._unsubscribe);

  @override
  final Object id;
  final void Function() _unsubscribe;
  Object? handler;
  bool _active = true;

  void dispatch(Object event) {
    if (!_active) {
      return;
    }
    final current = handler;
    if (current is _UntypedHandler) {
      current(event);
    } else if (current is _ListenerHandler) {
      current.dispatch(event);
    }
  }

  @override
  void unsubscribe() {
    if (_active) {
      _active = false;
      _unsubscribe();
    }
  }
}

final class _ListenerHandler {
  const _ListenerHandler(this.listener);

  final FlareImEventListener listener;

  // The object listener gets each event through the same match as its `on*`
  // registration.
  void dispatch(Object event) {
    if (event is LifecycleEvent && event.name == LifecycleEventName.initializing) return listener.onInitializing(event);
    if (event is LifecycleEvent && event.name == LifecycleEventName.initialized) return listener.onInitialized(event);
    if (event is LifecycleEvent && event.name == LifecycleEventName.initFailed) return listener.onInitFailed(event);
    if (event is LifecycleEvent && event.name == LifecycleEventName.loginSucceeded) return listener.onLoginSucceeded(event);
    if (event is LifecycleEvent && event.name == LifecycleEventName.loginFailed) return listener.onLoginFailed(event);
    if (event is LifecycleEvent && event.name == LifecycleEventName.loggedOut) return listener.onLoggedOut(event);
    if (event is LifecycleEvent && event.name == LifecycleEventName.disposed) return listener.onDisposed(event);
    if (event is ConnectionStatus) return listener.onConnectionStatusChanged(event);
    if (event is ConnectionSyncStateEvent) return listener.onConnectionSyncStateChanged(event);
    if (event is ServerClockResponse) return listener.onServerClockChanged(event);
    if (event is MessageReceivedEvent) return listener.onMessageReceived(event);
    if (event is MessageReceivedBatchEvent) return listener.onMessageReceivedBatch(event);
    if (event is MessageSendAckEvent) return listener.onMessageSendAck(event);
    if (event is MessageSendFailedEvent) return listener.onMessageSendFailed(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.recalled) return listener.onMessageRecalled(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.edited) return listener.onMessageEdited(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.deleted) return listener.onMessageDeleted(event);
    if (event is ReadReceiptEvent) return listener.onMessageReadReceipt(event);
    if (event is ReactionChangedEvent) return listener.onMessageReactionChanged(event);
    if (event is TypingEvent) return listener.onInputStatusChanged(event);
    if (event is TypingAggregateEvent) return listener.onTypingAggregateChanged(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.retentionScheduled) return listener.onMessageRetentionScheduled(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.retentionExpired) return listener.onMessageRetentionExpired(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.retentionPurged) return listener.onMessageRetentionPurged(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.pinned) return listener.onMessagePinned(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.unpinned) return listener.onMessageUnpinned(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.marked) return listener.onMessageMarked(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.unmarked) return listener.onMessageUnmarked(event);
    if (event is MessageMutationEvent && event.name == MessageEventName.pluginStateChanged) return listener.onMessagePluginStateChanged(event);
    if (event is ReadSummariesChangedEvent) return listener.onMessageReadSummariesChanged(event);
    if (event is PresenceChangedEvent) return listener.onPresenceChanged(event);
    if (event is MessageCustomEvent) return listener.onMessageCustomEvent(event);
    if (event is ViewUpdate) return listener.onViewUpdated(event);
    if (event is ConversationEvent && event.name == ConversationEventName.created) return listener.onNewConversation(event);
    if (event is ConversationEvent && event.name == ConversationEventName.synced) return listener.onConversationsSynced(event);
    if (event is ConversationEvent && event.name == ConversationEventName.updated) return listener.onConversationChanged(event);
    if (event is ConversationEvent && event.name == ConversationEventName.unreadCountChanged) return listener.onTotalUnreadMessageCountChanged(event);
    if (event is ConversationEvent && event.name == ConversationEventName.deleted) return listener.onConversationDeleted(event);
    if (event is SyncEvent && event.name == SyncEventName.started) return listener.onSyncServerStart(event);
    if (event is SyncEvent && event.name == SyncEventName.finished) return listener.onSyncServerFinish(event);
    if (event is SyncEvent && event.name == SyncEventName.failed) return listener.onSyncServerFailed(event);
    final progress = _syncProgressOf(event);
    if (progress != null) return listener.onSyncProgress(progress);
    if (event is SyncEvent && event.name == SyncEventName.taskCompleted) return listener.onSyncTaskCompleted(event);
    if (event is SyncEvent && event.name == SyncEventName.stateChanged) return listener.onSyncStateChanged(event);
    if (event is SyncEvent && event.name == SyncEventName.resyncNeeded) return listener.onSyncResyncNeeded(event);
    if (event is SyncEvent && event.name == SyncEventName.readiness) return listener.onSyncReadiness(event);
    if (event is ProgressEvent && event.name == ProgressEventName.uploadProgress) return listener.onUploadProgress(event);
    if (event is ProgressEvent && event.name == ProgressEventName.downloadProgress) return listener.onDownloadProgress(event);
    if (event is PluginRealtimeEvent) return listener.onPluginRealtime(event);
    if (event is PluginCatalogChangedEvent) return listener.onPluginCatalogChanged(event);
    if (event is PluginCapabilityRequestEvent) return listener.onPluginCapabilityRequest(event);
    if (event is PluginBundleEvent) return listener.onPluginBundleEvent(event);
    if (event is ExtensionEvent) return listener.onExtensionEvent(event);
    if (event is NotificationReceivedEvent) return listener.onNotificationReceived(event);
    if (event is NotificationPresentation) return listener.onNotificationPresent(event);
    if (event is NotificationClearEvent) return listener.onNotificationClear(event);
    if (event is NotificationBadgeEvent) return listener.onNotificationBadge(event);
    if (event is NotificationSettingsUpdatedEvent) return listener.onNotificationSettingsUpdated(event);
  }
}

/// Sync progress arrives as a SyncEvent from the native stream and as a
/// ProgressEvent from local emitters; both reach onSyncProgress.
ProgressEvent? _syncProgressOf(Object event) {
  if (event is ProgressEvent && event.name == ProgressEventName.syncProgress) {
    return event;
  }
  if (event is SyncEvent && event.name == SyncEventName.progress) {
    return ProgressEvent(
      name: ProgressEventName.syncProgress,
      operation: event.task ?? event.phase ?? 'sync',
      current: event.progress ?? 0,
      total: 100,
    );
  }
  return null;
}

Map<dynamic, dynamic> _messagePayloadFromReceivedEvent(
  Map<dynamic, dynamic> payload,
) {
  final wrapped = payload['message'];
  return wrapped is Map ? _requiredEventMap(wrapped, 'message') : payload;
}

MessageMutationEvent messageMutationFromPayload(
  MessageEventName name,
  Map<dynamic, dynamic> json,
) {
  return MessageMutationEvent(
    name: name,
    conversationId:
        _requiredEventString(json['conversationId'], 'conversationId'),
    messageId: _optionalEventString(json['messageId'], 'messageId'),
    serverMsgId: _optionalEventString(json['serverMsgId'], 'serverMsgId'),
    userId: _optionalEventString(json['userId'], 'userId'),
    reason: _optionalEventString(json['reason'], 'reason'),
    version: _optionalEventInt(json['version'], 'version'),
  );
}

ConversationEvent conversationEventFromCode(
  int eventType,
  Map<dynamic, dynamic> json,
) {
  return ConversationEvent(
    name: switch (eventType) {
      EventCode.conversationSynced => ConversationEventName.synced,
      EventCode.conversationCreated => ConversationEventName.created,
      EventCode.conversationUpdated => ConversationEventName.updated,
      EventCode.conversationUnreadCountChanged =>
        ConversationEventName.unreadCountChanged,
      EventCode.conversationDeleted => ConversationEventName.deleted,
      _ => throw FormatException('invalid conversation event type: $eventType'),
    },
    conversationId:
        _optionalEventString(json['conversationId'], 'conversationId'),
    conversationIds:
        _optionalEventStringList(json['conversationIds'], 'conversationIds'),
    unreadCount: _optionalEventInt(json['unreadCount'], 'unreadCount'),
  );
}

SyncEvent syncEventFromCode(int eventType, Map<dynamic, dynamic> json) {
  final name = switch (eventType) {
    EventCode.syncStateChanged => SyncEventName.stateChanged,
    EventCode.syncStarted => SyncEventName.started,
    EventCode.syncFinished => SyncEventName.finished,
    EventCode.syncFailed => SyncEventName.failed,
    EventCode.syncProgress => SyncEventName.progress,
    EventCode.syncTaskCompleted => SyncEventName.taskCompleted,
    EventCode.syncResyncNeeded => SyncEventName.resyncNeeded,
    EventCode.syncReadiness => SyncEventName.readiness,
    _ => throw FormatException('invalid sync event type: $eventType'),
  };
  return SyncEvent(
    name: name,
    runId: _optionalEventString(json['runId'], 'runId'),
    trigger: _optionalEventString(json['trigger'], 'trigger'),
    scope: _optionalEventString(json['scope'], 'scope'),
    visibility: _optionalEventString(json['visibility'], 'visibility'),
    reason: _optionalEventString(json['reason'], 'reason'),
    phase: _optionalEventString(json['phase'], 'phase'),
    task: _optionalEventString(json['task'], 'task'),
    stage: _optionalEventString(json['stage'], 'stage'),
    droppedEvents: _optionalEventInt(json['droppedEvents'], 'droppedEvents'),
    progress: _optionalProgressPercent(json['progress']),
    error: name == SyncEventName.failed
        ? sdkErrorPayloadFromJson(json['error'])
        : null,
  );
}

Never _invalidEventField(String field, String expected) {
  throw FormatException(
    'invalid event payload field: $field',
    {'field': field, 'expected': expected},
  );
}

Map<dynamic, dynamic> _requiredEventMap(Object? value, String field) {
  if (value is Map) return value;
  _invalidEventField(field, 'object');
}

Map<String, Object?> _requiredEventObject(Object? value, String field) {
  return _requiredEventMap(value, field)
      .map((key, item) => MapEntry(key.toString(), item));
}

String _requiredEventString(Object? value, String field) {
  if (value is String && value.isNotEmpty) return value;
  _invalidEventField(field, 'non-empty string');
}

String? _optionalEventString(Object? value, String field) {
  if (value == null) return null;
  if (value is String && value.isNotEmpty) return value;
  _invalidEventField(field, 'non-empty string');
}

int _requiredEventInt(Object? value, String field) {
  if (value is int && value >= 0) return value;
  if (value is double &&
      value.isFinite &&
      value >= 0 &&
      value.truncateToDouble() == value) {
    return value.toInt();
  }
  _invalidEventField(field, 'unsigned integer');
}

int _requiredPositiveEventInt(Object? value, String field) {
  final parsed = _requiredEventInt(value, field);
  if (parsed > 0) return parsed;
  _invalidEventField(field, 'positive integer');
}

int? _optionalEventInt(Object? value, String field) {
  if (value == null) return null;
  return _requiredEventInt(value, field);
}

/// 同步进度是纯展示字段（0–100 百分比）：任何有限数字都四舍五入并钳到 [0,100]，
/// null/NaN/非数字回退 null。**绝不抛异常**——进度值格式绝不能崩掉整个事件流
/// （历史 bug：core 曾发 0–1 浮点比例，强类型整数解码在 0.5 上抛 FormatException
/// 冒泡到 go_router redirect 崩 app）。
int? _optionalProgressPercent(Object? value) {
  if (value is int) return value.clamp(0, 100);
  if (value is double) {
    if (!value.isFinite) return null;
    return value.round().clamp(0, 100);
  }
  if (value is String) {
    final parsed = double.tryParse(value);
    if (parsed != null && parsed.isFinite) return parsed.round().clamp(0, 100);
  }
  return null;
}

bool _requiredEventBool(Object? value, String field) {
  if (value is bool) return value;
  _invalidEventField(field, 'boolean');
}

List<Map<dynamic, dynamic>> _requiredEventListOfMaps(
  Object? value,
  String field,
) {
  if (value is! Iterable) {
    _invalidEventField(field, 'array');
  }
  var index = 0;
  final out = <Map<dynamic, dynamic>>[];
  for (final item in value) {
    if (item is! Map<dynamic, dynamic>) {
      _invalidEventField('$field.$index', 'object');
    }
    out.add(item);
    index += 1;
  }
  return out;
}

List<String> _optionalEventStringList(Object? value, String field) {
  if (value == null) return const [];
  if (value is! Iterable) {
    _invalidEventField(field, 'array');
  }
  var index = 0;
  final out = <String>[];
  for (final item in value) {
    out.add(_requiredEventString(item, '$field.$index'));
    index += 1;
  }
  return out;
}

List<String> _requiredEventStringList(Object? value, String field) {
  if (value is! Iterable) {
    _invalidEventField(field, 'array');
  }
  var index = 0;
  final out = <String>[];
  for (final item in value) {
    out.add(_requiredEventString(item, '$field.$index'));
    index += 1;
  }
  return out;
}

Map<String, String> _optionalEventStringMap(Object? value, String field) {
  if (value == null) return const <String, String>{};
  return _requiredEventMap(value, field).map(
    (key, item) => MapEntry(
      key.toString(),
      item is String ? item : _invalidEventField('$field.$key', 'string'),
    ),
  );
}
