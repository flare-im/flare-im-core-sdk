// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/bridge_contract';
import type { EventsApi } from '../../api/modules/events';
import type { SubscribeEventsRequest, Subscription, UnsubscribeRequest } from '../../api/types';
import type { EventCallback, EventSubscription, FlareImEventListener } from '../../listener';
import {
  ConnectionEventName,
  ConnectionPhase,
  ConnectionQuality,
  ConnectionStatus,
  ConnectionSyncStateEvent,
  ConversationEvent,
  ConversationEventName,
  ExtensionEvent,
  LifecycleEvent,
  LifecycleEventName,
  MessageCustomEvent,
  MessageEventName,
  MessageMutationEvent,
  MessageReceivedBatchEvent,
  MessageReceivedEvent,
  MessageSendAckEvent,
  MessageSendFailedEvent,
  NotificationBadgeEvent,
  NotificationClearEvent,
  NotificationEventName,
  NotificationPresentation,
  NotificationReceivedEvent,
  NotificationSettingsUpdatedEvent,
  PluginBundleEvent,
  PluginCapabilityRequestEvent,
  PluginCatalogChangedEvent,
  PluginEventName,
  PluginRealtimeEvent,
  PresenceChangedEvent,
  PresenceDisplay,
  ProgressEventName,
  ReactionChangedEvent,
  ReadReceiptEvent,
  ReadSummariesChangedEvent,
  SdkErrorPayload,
  ServerClockResponse,
  SyncEvent,
  SyncEventName,
  TypingAggregateEvent,
  TypingEvent,
  ViewUpdate,
  ProgressEvent as SdkProgressEvent,
} from '../../model';
import { withoutNullFields } from '../codec/nativeInvoke';
import { messageFromJson, sendAckFromJson, viewUpdateFromJson, wireDecodeResponse } from '../codec/wireCodec';
import { FlareSdkException } from '../../bridge/flareSdkException';

const EVENT_CODE_CONNECTION_SYNC_STATE_CHANGED = 1005;
const EVENT_CODE_CONNECTION_STATUS = 1010;
const EVENT_CODE_CONNECTION_SERVER_CLOCK = 1011;
const EVENT_CODE_MESSAGE_RECEIVED = 2001;
const EVENT_CODE_MESSAGE_RECEIVED_BATCH = 2002;
const EVENT_CODE_MESSAGE_SEND_ACK = 2003;
const EVENT_CODE_MESSAGE_SEND_FAILED = 2004;
const EVENT_CODE_MESSAGE_RECALLED = 2005;
const EVENT_CODE_MESSAGE_TYPING = 2006;
const EVENT_CODE_MESSAGE_EDITED = 2008;
const EVENT_CODE_MESSAGE_REACTION_CHANGED = 2009;
const EVENT_CODE_MESSAGE_DELETED = 2010;
const EVENT_CODE_MESSAGE_READ_RECEIPT = 2011;
const EVENT_CODE_MESSAGE_RETENTION_SCHEDULED = 2012;
const EVENT_CODE_MESSAGE_RETENTION_EXPIRED = 2013;
const EVENT_CODE_MESSAGE_RETENTION_PURGED = 2014;
const EVENT_CODE_MESSAGE_PINNED = 2015;
const EVENT_CODE_MESSAGE_UNPINNED = 2016;
const EVENT_CODE_MESSAGE_MARKED = 2017;
const EVENT_CODE_MESSAGE_UNMARKED = 2018;
const EVENT_CODE_MESSAGE_PRESENCE_CHANGED = 2019;
const EVENT_CODE_MESSAGE_CUSTOM = 2020;
const EVENT_CODE_MESSAGE_TYPING_AGGREGATE = 2021;
const EVENT_CODE_MESSAGE_PLUGIN_STATE_CHANGED = 2022;
const EVENT_CODE_MESSAGE_READ_SUMMARIES_CHANGED = 2023;
const EVENT_CODE_CONVERSATION_SYNCED = 3001;
const EVENT_CODE_CONVERSATION_CREATED = 3002;
const EVENT_CODE_CONVERSATION_UPDATED = 3003;
const EVENT_CODE_CONVERSATION_UNREAD_COUNT_CHANGED = 3004;
const EVENT_CODE_CONVERSATION_DELETED = 3005;
const EVENT_CODE_NOTIFICATION_RECEIVED = 3501;
const EVENT_CODE_NOTIFICATION_PRESENT = 3503;
const EVENT_CODE_NOTIFICATION_CLEAR = 3504;
const EVENT_CODE_NOTIFICATION_BADGE = 3505;
const EVENT_CODE_NOTIFICATION_SETTINGS_UPDATED = 3506;
const EVENT_CODE_SYNC_STARTED = 4001;
const EVENT_CODE_SYNC_FINISHED = 4002;
const EVENT_CODE_SYNC_FAILED = 4003;
const EVENT_CODE_SYNC_PROGRESS = 4004;
const EVENT_CODE_SYNC_TASK_COMPLETED = 4005;
const EVENT_CODE_SYNC_STATE_CHANGED = 4006;
const EVENT_CODE_SYNC_RESYNC_NEEDED = 4007;
const EVENT_CODE_SYNC_READINESS = 4008;
const EVENT_CODE_EXTENSION_EVENT = 5001;
const EVENT_CODE_VIEW_UPDATED = 6001;
const EVENT_CODE_PLUGIN_REALTIME = 7001;
const EVENT_CODE_PLUGIN_CATALOG_CHANGED = 7002;
const EVENT_CODE_PLUGIN_CAPABILITY_REQUEST = 7003;
const EVENT_CODE_PLUGIN_BUNDLE_EVENT = 7004;

const WEB_EVENT_TYPE_BY_CHANNEL: Record<string, number> = {
  "im://sync_state_changed": EVENT_CODE_CONNECTION_SYNC_STATE_CHANGED,
  "connection://status": EVENT_CODE_CONNECTION_STATUS,
  "connection://server_clock": EVENT_CODE_CONNECTION_SERVER_CLOCK,
  "im://message": EVENT_CODE_MESSAGE_RECEIVED,
  "im://message_batch": EVENT_CODE_MESSAGE_RECEIVED_BATCH,
  "im://send_ack": EVENT_CODE_MESSAGE_SEND_ACK,
  "im://send_failed": EVENT_CODE_MESSAGE_SEND_FAILED,
  "im://message_recalled": EVENT_CODE_MESSAGE_RECALLED,
  "im://typing": EVENT_CODE_MESSAGE_TYPING,
  "im://message_edited": EVENT_CODE_MESSAGE_EDITED,
  "im://message_reaction_changed": EVENT_CODE_MESSAGE_REACTION_CHANGED,
  "im://message_deleted": EVENT_CODE_MESSAGE_DELETED,
  "im://message_read_receipt": EVENT_CODE_MESSAGE_READ_RECEIPT,
  "im://message_retention_scheduled": EVENT_CODE_MESSAGE_RETENTION_SCHEDULED,
  "im://message_retention_expired": EVENT_CODE_MESSAGE_RETENTION_EXPIRED,
  "im://message_retention_purged": EVENT_CODE_MESSAGE_RETENTION_PURGED,
  "im://message_pinned": EVENT_CODE_MESSAGE_PINNED,
  "im://message_unpinned": EVENT_CODE_MESSAGE_UNPINNED,
  "im://message_marked": EVENT_CODE_MESSAGE_MARKED,
  "im://message_unmarked": EVENT_CODE_MESSAGE_UNMARKED,
  "im://presence_changed": EVENT_CODE_MESSAGE_PRESENCE_CHANGED,
  "im://message_custom_event": EVENT_CODE_MESSAGE_CUSTOM,
  "im://message_typing_aggregate": EVENT_CODE_MESSAGE_TYPING_AGGREGATE,
  "im://message_plugin_state_changed": EVENT_CODE_MESSAGE_PLUGIN_STATE_CHANGED,
  "im://message_read_summaries_changed": EVENT_CODE_MESSAGE_READ_SUMMARIES_CHANGED,
  "im://conversations_synced": EVENT_CODE_CONVERSATION_SYNCED,
  "im://conversation_created": EVENT_CODE_CONVERSATION_CREATED,
  "im://conversation_updated": EVENT_CODE_CONVERSATION_UPDATED,
  "im://unread_count_changed": EVENT_CODE_CONVERSATION_UNREAD_COUNT_CHANGED,
  "im://conversation_deleted": EVENT_CODE_CONVERSATION_DELETED,
  "im://notification": EVENT_CODE_NOTIFICATION_RECEIVED,
  "im://notification_present": EVENT_CODE_NOTIFICATION_PRESENT,
  "im://notification_clear": EVENT_CODE_NOTIFICATION_CLEAR,
  "im://notification_badge": EVENT_CODE_NOTIFICATION_BADGE,
  "im://notification_settings_updated": EVENT_CODE_NOTIFICATION_SETTINGS_UPDATED,
  "im://sync_started": EVENT_CODE_SYNC_STARTED,
  "im://sync_finished": EVENT_CODE_SYNC_FINISHED,
  "im://sync_failed": EVENT_CODE_SYNC_FAILED,
  "im://sync_progress": EVENT_CODE_SYNC_PROGRESS,
  "im://sync_completed": EVENT_CODE_SYNC_TASK_COMPLETED,
  "im://sync_notify_state_changed": EVENT_CODE_SYNC_STATE_CHANGED,
  "im://resync_needed": EVENT_CODE_SYNC_RESYNC_NEEDED,
  "im://sync_readiness": EVENT_CODE_SYNC_READINESS,
  "im://extension": EVENT_CODE_EXTENSION_EVENT,
  "im://view_updated": EVENT_CODE_VIEW_UPDATED,
  "im://plugin_realtime": EVENT_CODE_PLUGIN_REALTIME,
  "im://plugin_catalog_changed": EVENT_CODE_PLUGIN_CATALOG_CHANGED,
  "im://plugin_capability_request": EVENT_CODE_PLUGIN_CAPABILITY_REQUEST,
  "im://plugin_bundle_event": EVENT_CODE_PLUGIN_BUNDLE_EVENT,
};

export const WEB_EVENT_CHANNELS = Object.freeze(Object.keys(WEB_EVENT_TYPE_BY_CHANNEL));

export function eventTypeForWebChannel(channel: string): number | undefined {
  return WEB_EVENT_TYPE_BY_CHANNEL[channel];
}

function eventPayloadRecord(payload: unknown): Record<string, unknown> {
  const decoded = wireDecodeResponse(payload);
  return decoded && typeof decoded === 'object' && !Array.isArray(decoded)
    ? decoded as Record<string, unknown>
    : {};
}

function invalidEventField(field: string, expected: string): never {
  throw new FlareSdkException('invalidParameter', `invalid event payload field: ${field}`, 'event.decode', { field, expected });
}

function requiredString(value: unknown, field: string): string {
  if (typeof value === 'string' && value.length > 0) return value;
  return invalidEventField(field, 'non-empty string');
}

// 字段必须在且是字符串，但允许为空：摘要通知没有会话与分组，补提示可能没有消息 ID。
function presentString(value: unknown, field: string): string {
  if (typeof value === 'string') return value;
  return invalidEventField(field, 'string');
}

function optionalString(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'string' && value.length > 0) return value;
  return invalidEventField(field, 'non-empty string');
}

function requiredNumber(value: unknown, field: string): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  return invalidEventField(field, 'finite number');
}

function optionalNumber(value: unknown, field: string): number | undefined {
  if (value === undefined || value === null) return undefined;
  return requiredNumber(value, field);
}

function requiredBoolean(value: unknown, field: string): boolean {
  if (typeof value === 'boolean') return value;
  return invalidEventField(field, 'boolean');
}

function optionalBoolean(value: unknown, field: string): boolean | undefined {
  if (value === undefined || value === null) return undefined;
  return requiredBoolean(value, field);
}

function requiredArray(value: unknown, field: string): unknown[] {
  if (Array.isArray(value)) return value;
  return invalidEventField(field, 'array');
}

function stringRecord(value: unknown, field: string): Record<string, string> {
  if (value === undefined || value === null) return {};
  const record = eventPayloadRecord(value);
  const out: Record<string, string> = {};
  for (const [key, item] of Object.entries(record)) {
    if (typeof item !== 'string') invalidEventField(`${field}.${key}`, 'string');
    out[key] = item;
  }
  return out;
}

/** The server's typed reason; empty for a local failure, which reads as no reason. */
function machineReasonFromJson(value: unknown): string | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  if (typeof value === 'string') return value;
  return invalidEventField('error.machineReason', 'string');
}

function sdkErrorPayloadFromJson(value: unknown): SdkErrorPayload | undefined {
  if (value === undefined || value === null) return undefined;
  const decoded = wireDecodeResponse(value);
  if (typeof decoded === 'string') return undefined;
  if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded)) invalidEventField('error', 'object');
  const record = decoded as Record<string, unknown>;
  return {
    code: requiredString(record.code, 'error.code'),
    machineReason: machineReasonFromJson(record.machineReason),
    message: requiredString(record.message, 'error.message'),
    operation: optionalString(record.operation, 'error.operation'),
    retryable: optionalBoolean(record.retryable, 'error.retryable'),
    details: stringRecord(record.details, 'error.details'),
  };
}

function nullableString(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'string') return value;
  return invalidEventField(field, 'string');
}

function requiredStringList(value: unknown, field: string): string[] {
  return requiredArray(value, field).map((item, index) => requiredString(item, `${field}.${index}`));
}

function enumValue<T extends string>(values: Record<string, T>, value: unknown, field: string): T {
  const known = Object.values(values) as string[];
  if (typeof value === 'string' && known.includes(value)) return value as T;
  return invalidEventField(field, known.join(' | '));
}

/** Decodes a `connection://status` payload. Absent and null fields are left out (never null). */
export function connectionStatusFromJson(payload: unknown): ConnectionStatus {
  const record = eventPayloadRecord(payload);
  const status: ConnectionStatus = {
    phase: enumValue(ConnectionPhase, record.phase, 'phase'),
    attempt: requiredNumber(record.attempt, 'attempt'),
    developmentMode: requiredBoolean(record.developmentMode, 'developmentMode'),
  };
  if (record.quality !== undefined && record.quality !== null) status.quality = enumValue(ConnectionQuality, record.quality, 'quality');
  const protocol = nullableString(record.protocol, 'protocol');
  if (protocol !== undefined) status.protocol = protocol;
  const endpointRevision = optionalNumber(record.endpointRevision, 'endpointRevision');
  if (endpointRevision !== undefined) status.endpointRevision = endpointRevision;
  const rttMs = optionalNumber(record.rttMs, 'rttMs');
  if (rttMs !== undefined) status.rttMs = rttMs;
  const nextRetryAt = optionalNumber(record.nextRetryAt, 'nextRetryAt');
  if (nextRetryAt !== undefined) status.nextRetryAt = nextRetryAt;
  const reason = nullableString(record.reason, 'reason');
  if (reason !== undefined) status.reason = reason;
  return status;
}

function connectionStatusEvent(payload: unknown): ConnectionStatus & Record<string, unknown> {
  return { ...connectionStatusFromJson(payload), type: 'connection', event: ConnectionEventName.Status };
}

function connectionSyncStateEvent(payload: unknown): ConnectionSyncStateEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'connection', event: ConnectionEventName.SyncStateChanged, state: requiredString(record.state, 'state') };
}

function connectionServerClockEvent(payload: unknown): ServerClockResponse & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'connection', event: ConnectionEventName.ServerClock, offsetMs: requiredNumber(record.offsetMs, 'offsetMs'), estimated: requiredBoolean(record.estimated, 'estimated') };
}

/** The event's own payload without the `type` / `event` routing keys the decoder adds. */
function eventPayloadOf<T>(event: unknown): T {
  const { type: _type, event: _event, ...payload } = event as Record<string, unknown>;
  return payload as T;
}

function messageReceivedEvent(payload: unknown): MessageReceivedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'message', event: 'received', message: messageFromJson(record) };
}

function messageReceivedBatchEvent(payload: unknown): MessageReceivedBatchEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const source = requiredArray(record.messages, 'messages');
  return { ...record, type: 'message', event: 'received_batch', messages: source.map((item) => messageFromJson(item)) };
}

function messageSendAckEvent(payload: unknown): MessageSendAckEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { ...record, type: 'message', event: 'send_ack', ack: sendAckFromJson(record.ack) };
}

function messageSendFailedEvent(payload: unknown): MessageSendFailedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const { error: rawError, ...rest } = record;
  const error = sdkErrorPayloadFromJson(rawError);
  return {
    ...rest,
    type: 'message',
    event: 'send_failed',
    clientMsgId: requiredString(record.clientMsgId, 'clientMsgId'),
    reason: requiredString(record.reason, 'reason'),
    ...(error ? { error } : {}),
  };
}

function messageMutationEvent(name: MessageEventName, event: string, payload: unknown): MessageMutationEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return {
    ...record,
    type: 'message',
    event,
    name,
    conversationId: requiredString(record.conversationId, 'conversationId'),
    messageId: optionalString(record.messageId, 'messageId'),
    serverMsgId: optionalString(record.serverMsgId, 'serverMsgId'),
    userId: optionalString(record.userId, 'userId'),
    reason: optionalString(record.reason, 'reason'),
  };
}

function typingEvent(payload: unknown): TypingEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { ...record, type: 'message', event: 'typing', conversationId: requiredString(record.conversationId, 'conversationId'), userId: requiredString(record.userId, 'userId'), typing: requiredBoolean(record.typing, 'typing') };
}

function typingAggregateEvent(payload: unknown): TypingAggregateEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const typingUserIds = requiredArray(record.typingUserIds, 'typingUserIds').map((item, index) => requiredString(item, `typingUserIds.${index}`));
  return { ...record, type: 'message', event: 'typing_aggregate', name: MessageEventName.TypingAggregate, conversationId: requiredString(record.conversationId, 'conversationId'), typingUserIds, typingCount: requiredNumber(record.typingCount, 'typingCount') };
}

function readReceiptEvent(payload: unknown): ReadReceiptEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { ...record, type: 'message', event: 'read_receipt', conversationId: requiredString(record.conversationId, 'conversationId'), userId: requiredString(record.userId, 'userId'), readSeq: requiredNumber(record.readSeq, 'readSeq') };
}

function reactionChangedEvent(payload: unknown): ReactionChangedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { ...record, type: 'message', event: 'reaction_changed', conversationId: requiredString(record.conversationId, 'conversationId'), serverMsgId: requiredString(record.serverMsgId, 'serverMsgId'), userId: requiredString(record.userId, 'userId'), emoji: requiredString(record.emoji, 'emoji'), action: requiredNumber(record.action, 'action') };
}

function presenceChangedEvent(payload: unknown): PresenceChangedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const display = record.display === undefined || record.display === null ? undefined : enumValue(PresenceDisplay, record.display, 'display');
  return { ...record, type: 'message', event: 'presence_changed', conversationId: optionalString(record.conversationId, 'conversationId'), userId: requiredString(record.userId, 'userId'), status: requiredString(record.status, 'status'), ...(display ? { display } : {}), extra: stringRecord(record.extra, 'extra') };
}

function messageCustomEvent(payload: unknown): MessageCustomEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  if (typeof record.payload !== 'string') invalidEventField('payload', 'base64 string');
  return { type: 'message', event: 'custom', conversationId: requiredString(record.conversationId, 'conversationId'), namespace: requiredString(record.namespace, 'namespace'), name: requiredString(record.name, 'name'), version: optionalString(record.version, 'version'), payload: record.payload, attributes: stringRecord(record.attributes, 'attributes') };
}

function readSummariesChangedEvent(payload: unknown): ReadSummariesChangedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'message', event: 'read_summaries_changed', conversationId: requiredString(record.conversationId, 'conversationId'), messageIds: requiredStringList(record.messageIds, 'messageIds') };
}

function pluginRealtimeEvent(payload: unknown): PluginRealtimeEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const body = record.payload;
  if (!body || typeof body !== 'object' || Array.isArray(body)) invalidEventField('payload', 'object');
  return {
    type: 'plugin',
    event: PluginEventName.Realtime,
    pluginId: requiredString(record.pluginId, 'pluginId'),
    packetType: requiredString(record.packetType, 'packetType'),
    conversationId: requiredString(record.conversationId, 'conversationId'),
    payload: body as Record<string, unknown>,
    deliveryId: requiredString(record.deliveryId, 'deliveryId'),
    expiresAtMs: requiredNumber(record.expiresAtMs, 'expiresAtMs'),
  };
}

// Core also publishes binary payloads (as JSON byte arrays); those stay off onExtensionEvent.
function extensionEvent(payload: unknown): Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const body = record.payload;
  if (typeof record.source !== 'string' || typeof record.eventType !== 'string' || !body || typeof body !== 'object' || Array.isArray(body)) {
    return contractEvent('extension', 'raw', payload);
  }
  const event: ExtensionEvent = { source: record.source, eventType: record.eventType, payload: body as Record<string, unknown> };
  return { ...event, type: 'extension', event: 'event' };
}

function pluginCatalogChangedEvent(payload: unknown): PluginCatalogChangedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'plugin', event: PluginEventName.CatalogChanged, version: requiredString(record.version, 'version') };
}

function pluginCapabilityRequestEvent(payload: unknown): PluginCapabilityRequestEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return {
    type: 'plugin',
    event: PluginEventName.CapabilityRequest,
    requestId: requiredNumber(record.requestId, 'requestId'),
    method: requiredString(record.method, 'method'),
    request: eventPayloadRecord(record.request),
  };
}

function pluginBundleEvent(payload: unknown): PluginBundleEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return {
    type: 'plugin',
    event: PluginEventName.BundleEvent,
    sessionId: requiredString(record.sessionId, 'sessionId'),
    envelope: optionalString(record.envelope, 'envelope'),
    close: optionalString(record.close, 'close'),
  };
}

function conversationEvent(name: ConversationEventName, event: string, payload: unknown): ConversationEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const conversationId = optionalString(record.conversationId, 'conversationId');
  const conversationIds = Array.isArray(record.conversationIds)
    ? record.conversationIds.map((item, index) => requiredString(item, `conversationIds.${index}`))
    : conversationId ? [conversationId] : [];
  return { ...record, type: 'conversation', event, name, conversationId, conversationIds, unreadCount: optionalNumber(record.unreadCount, 'unreadCount') };
}

function syncEvent(name: SyncEventName, event: string, payload: unknown): SyncEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const { error: rawError, ...rest } = record;
  const error = sdkErrorPayloadFromJson(rawError);
  return {
    ...rest,
    type: 'sync',
    event,
    name,
    trigger: optionalString(record.trigger, 'trigger'),
    phase: optionalString(record.phase, 'phase'),
    task: optionalString(record.task, 'task'),
    progress: optionalNumber(record.progress, 'progress'),
    ...(error ? { error } : {}),
    ...(typeof rawError === 'string' ? { message: rawError } : {}),
  };
}

function syncProgressEvent(payload: unknown): SdkProgressEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  const progress = requiredNumber(record.progress, 'progress');
  return {
    ...record,
    type: 'sync',
    event: 'progress',
    name: ProgressEventName.SyncProgress,
    operation: optionalString(record.task, 'task') ?? 'sync',
    current: progress,
    total: 100,
    taskId: optionalString(record.task, 'task'),
    detail: optionalString(record.detail, 'detail'),
  };
}

function viewUpdatedEvent(payload: unknown): ViewUpdate & Record<string, unknown> {
  return { ...viewUpdateFromJson(wireDecodeResponse(payload)), type: 'view', event: 'updated' };
}

function notificationReceivedEvent(payload: unknown): NotificationReceivedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'notification', event: 'received', message: messageFromJson(record) };
}

function notificationPresentEvent(payload: unknown): NotificationPresentation & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return {
    type: 'notification',
    event: NotificationEventName.Present,
    collapseId: requiredString(record.collapseId, 'collapseId'),
    threadId: presentString(record.threadId, 'threadId'),
    conversationId: presentString(record.conversationId, 'conversationId'),
    messageId: presentString(record.messageId, 'messageId'),
    seq: requiredNumber(record.seq, 'seq'),
    title: requiredString(record.title, 'title'),
    body: requiredString(record.body, 'body'),
    count: requiredNumber(record.count, 'count'),
    sound: requiredBoolean(record.sound, 'sound'),
    vibrate: requiredBoolean(record.vibrate, 'vibrate'),
    channel: requiredString(record.channel, 'channel'),
    surface: requiredString(record.surface, 'surface'),
    route: optionalString(record.route, 'route'),
  };
}

function notificationClearEvent(payload: unknown): NotificationClearEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'notification', event: NotificationEventName.Clear, collapseIds: requiredStringList(record.collapseIds, 'collapseIds'), all: requiredBoolean(record.all, 'all') };
}

function notificationBadgeEvent(payload: unknown): NotificationBadgeEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'notification', event: NotificationEventName.Badge, count: requiredNumber(record.count, 'count') };
}

function notificationSettingsUpdatedEvent(payload: unknown): NotificationSettingsUpdatedEvent & Record<string, unknown> {
  const record = eventPayloadRecord(payload);
  return { type: 'notification', event: NotificationEventName.SettingsUpdated, settingsVersion: requiredNumber(record.settingsVersion, 'settingsVersion') };
}

function contractEvent(type: string, event: string, payload: unknown): Record<string, unknown> {
  return { ...eventPayloadRecord(payload), type, event };
}

function emittedEventRecord(event: unknown): { type?: unknown; event?: unknown; name?: unknown } {
  return event && typeof event === 'object'
    ? event as { type?: unknown; event?: unknown; name?: unknown }
    : {};
}

function eventTypeIs(event: unknown, type: string): boolean {
  return String(emittedEventRecord(event).type ?? '') === type;
}

function eventEventIs(event: unknown, type: string, eventName: string): boolean {
  const record = emittedEventRecord(event);
  return String(record.type ?? '') === type && String(record.event ?? '') === eventName;
}

function eventNameIs(event: unknown, type: string, name: string): boolean {
  const record = emittedEventRecord(event);
  return String(record.type ?? '') === type && String(record.name ?? '') === name;
}

function lifecycleNameIs(event: unknown, name: string): boolean {
  return String(emittedEventRecord(event).name ?? '') === name;
}

export function nativeEventFromCode(eventType: number, payload: unknown): unknown {
  switch (eventType) {
    case EVENT_CODE_CONNECTION_SYNC_STATE_CHANGED: return connectionSyncStateEvent(payload);
    case EVENT_CODE_CONNECTION_STATUS: return connectionStatusEvent(payload);
    case EVENT_CODE_CONNECTION_SERVER_CLOCK: return connectionServerClockEvent(payload);
    case EVENT_CODE_MESSAGE_RECEIVED: return messageReceivedEvent(payload);
    case EVENT_CODE_MESSAGE_RECEIVED_BATCH: return messageReceivedBatchEvent(payload);
    case EVENT_CODE_MESSAGE_SEND_ACK: return messageSendAckEvent(payload);
    case EVENT_CODE_MESSAGE_SEND_FAILED: return messageSendFailedEvent(payload);
    case EVENT_CODE_MESSAGE_RECALLED: return messageMutationEvent(MessageEventName.Recalled, "recalled", payload);
    case EVENT_CODE_MESSAGE_TYPING: return typingEvent(payload);
    case EVENT_CODE_MESSAGE_EDITED: return messageMutationEvent(MessageEventName.Edited, "edited", payload);
    case EVENT_CODE_MESSAGE_REACTION_CHANGED: return reactionChangedEvent(payload);
    case EVENT_CODE_MESSAGE_DELETED: return messageMutationEvent(MessageEventName.Deleted, "deleted", payload);
    case EVENT_CODE_MESSAGE_READ_RECEIPT: return readReceiptEvent(payload);
    case EVENT_CODE_MESSAGE_RETENTION_SCHEDULED: return messageMutationEvent(MessageEventName.RetentionScheduled, "retention_scheduled", payload);
    case EVENT_CODE_MESSAGE_RETENTION_EXPIRED: return messageMutationEvent(MessageEventName.RetentionExpired, "retention_expired", payload);
    case EVENT_CODE_MESSAGE_RETENTION_PURGED: return messageMutationEvent(MessageEventName.RetentionPurged, "retention_purged", payload);
    case EVENT_CODE_MESSAGE_PINNED: return messageMutationEvent(MessageEventName.Pinned, "pinned", payload);
    case EVENT_CODE_MESSAGE_UNPINNED: return messageMutationEvent(MessageEventName.Unpinned, "unpinned", payload);
    case EVENT_CODE_MESSAGE_MARKED: return messageMutationEvent(MessageEventName.Marked, "marked", payload);
    case EVENT_CODE_MESSAGE_UNMARKED: return messageMutationEvent(MessageEventName.Unmarked, "unmarked", payload);
    case EVENT_CODE_MESSAGE_PRESENCE_CHANGED: return presenceChangedEvent(payload);
    case EVENT_CODE_MESSAGE_CUSTOM: return messageCustomEvent(payload);
    case EVENT_CODE_MESSAGE_TYPING_AGGREGATE: return typingAggregateEvent(payload);
    case EVENT_CODE_MESSAGE_PLUGIN_STATE_CHANGED: return messageMutationEvent(MessageEventName.PluginStateChanged, "plugin_state_changed", payload);
    case EVENT_CODE_MESSAGE_READ_SUMMARIES_CHANGED: return readSummariesChangedEvent(payload);
    case EVENT_CODE_CONVERSATION_SYNCED: return conversationEvent(ConversationEventName.Synced, "synced", payload);
    case EVENT_CODE_CONVERSATION_CREATED: return conversationEvent(ConversationEventName.Created, "created", payload);
    case EVENT_CODE_CONVERSATION_UPDATED: return conversationEvent(ConversationEventName.Updated, "updated", payload);
    case EVENT_CODE_CONVERSATION_UNREAD_COUNT_CHANGED: return conversationEvent(ConversationEventName.UnreadCountChanged, "unread_count_changed", payload);
    case EVENT_CODE_CONVERSATION_DELETED: return conversationEvent(ConversationEventName.Deleted, "deleted", payload);
    case EVENT_CODE_NOTIFICATION_RECEIVED: return notificationReceivedEvent(payload);
    case EVENT_CODE_NOTIFICATION_PRESENT: return notificationPresentEvent(payload);
    case EVENT_CODE_NOTIFICATION_CLEAR: return notificationClearEvent(payload);
    case EVENT_CODE_NOTIFICATION_BADGE: return notificationBadgeEvent(payload);
    case EVENT_CODE_NOTIFICATION_SETTINGS_UPDATED: return notificationSettingsUpdatedEvent(payload);
    case EVENT_CODE_SYNC_STARTED: return syncEvent(SyncEventName.Started, "started", payload);
    case EVENT_CODE_SYNC_FINISHED: return syncEvent(SyncEventName.Finished, "finished", payload);
    case EVENT_CODE_SYNC_FAILED: return syncEvent(SyncEventName.Failed, "failed", payload);
    case EVENT_CODE_SYNC_PROGRESS: return syncProgressEvent(payload);
    case EVENT_CODE_SYNC_TASK_COMPLETED: return syncEvent(SyncEventName.TaskCompleted, "task_completed", payload);
    case EVENT_CODE_SYNC_STATE_CHANGED: return syncEvent(SyncEventName.StateChanged, "state_changed", payload);
    case EVENT_CODE_SYNC_RESYNC_NEEDED: return syncEvent(SyncEventName.ResyncNeeded, "resync_needed", payload);
    case EVENT_CODE_SYNC_READINESS: return syncEvent(SyncEventName.Readiness, "readiness", payload);
    case EVENT_CODE_EXTENSION_EVENT: return extensionEvent(payload);
    case EVENT_CODE_VIEW_UPDATED: return viewUpdatedEvent(payload);
    case EVENT_CODE_PLUGIN_REALTIME: return pluginRealtimeEvent(payload);
    case EVENT_CODE_PLUGIN_CATALOG_CHANGED: return pluginCatalogChangedEvent(payload);
    case EVENT_CODE_PLUGIN_CAPABILITY_REQUEST: return pluginCapabilityRequestEvent(payload);
    case EVENT_CODE_PLUGIN_BUNDLE_EVENT: return pluginBundleEvent(payload);
    default: return {
      type: 'unknown',
      name: 'unknown',
      event: 'unknown',
      eventType,
      payload,
    };
  }
}

class DefaultEventSubscription implements EventSubscription {
  constructor(
    readonly id: string,
    private readonly onDispose: () => void,
    public handler?: unknown,
  ) {}

  unsubscribe(): void {
    this.onDispose();
  }
}

export class DefaultEventsApi implements EventsApi {
  private subscriptions: Map<number, DefaultEventSubscription> = new Map();
  private nextId = 1;

  constructor(private readonly bridge: NativeBridge) {}

  async subscribeEvents(request: SubscribeEventsRequest): Promise<Subscription> {
    return this.bridge.invoke<Subscription>(NativeCallMap.eventSubscribe, this.requestWithDefaultHandler(request));
  }

  async subscribeEventsBatch(request: SubscribeEventsRequest): Promise<Subscription> {
    return this.bridge.invoke<Subscription>(NativeCallMap.eventSubscribeBatch, this.requestWithDefaultHandler(request));
  }

  async unsubscribe(request: Record<string, unknown>): Promise<void> {
    await this.bridge.invoke<void>(NativeCallMap.eventUnsubscribe, request);
  }

  async unsubscribeAll(): Promise<void> {
    this.subscriptions.clear();
    await this.bridge.invoke<void>(NativeCallMap.eventUnsubscribeAll);
  }

  emit(event: unknown): void {
    const subscriptions = this.subscriptions;
    if (subscriptions.size === 0) {
      return;
    }
    // Fast path: a single subscription (the common case) needs no snapshot allocation.
    if (subscriptions.size === 1) {
      const handler = subscriptions.values().next().value?.handler;
      if (handler) {
        this.dispatchSafely(handler, event);
      }
      return;
    }
    // Snapshot so listeners added/removed during dispatch don't change this fan-out.
    for (const subscription of Array.from(subscriptions.values())) {
      if (subscription.handler) {
        this.dispatchSafely(subscription.handler, event);
      }
    }
  }

  private dispatchSafely(handler: unknown, event: unknown): void {
    try {
      if (typeof handler === 'function') {
        (handler as EventCallback<unknown>)(event);
      } else {
        this.dispatchToListener(handler as FlareImEventListener, event);
      }
    } catch (error) {
      console.error('[flare-core] event listener failed', error);
    }
  }

  addEventListener(listener: FlareImEventListener): EventSubscription {
    return this.register(listener);
  }

  removeEventListener(subscription: EventSubscription): void {
    subscription.unsubscribe();
  }

  emitNativeEvent(eventType: number, payload: unknown): void {
    this.emit(nativeEventFromCode(eventType, payload));
  }

  onInitializing(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.Initializing));
  }

  onInitialized(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.Initialized));
  }

  onInitFailed(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.InitFailed));
  }

  onLoginSucceeded(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.LoginSucceeded));
  }

  onLoginFailed(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.LoginFailed));
  }

  onLoggedOut(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.LoggedOut));
  }

  onDisposed(listener: EventCallback<LifecycleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => lifecycleNameIs(event, LifecycleEventName.Disposed));
  }

  onConnectionStatusChanged(listener: EventCallback<ConnectionStatus>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'connection', ConnectionEventName.Status), eventPayloadOf);
  }

  onConnectionSyncStateChanged(listener: EventCallback<ConnectionSyncStateEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'connection', ConnectionEventName.SyncStateChanged), eventPayloadOf);
  }

  onServerClockChanged(listener: EventCallback<ServerClockResponse>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'connection', ConnectionEventName.ServerClock), eventPayloadOf);
  }

  onMessageReceived(listener: EventCallback<MessageReceivedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.Received));
  }

  onMessageReceivedBatch(listener: EventCallback<MessageReceivedBatchEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.ReceivedBatch));
  }

  onMessageSendAck(listener: EventCallback<MessageSendAckEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.SendAck));
  }

  onMessageSendFailed(listener: EventCallback<MessageSendFailedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.SendFailed));
  }

  onMessageRecalled(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'message', MessageEventName.Recalled));
  }

  onMessageEdited(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'message', MessageEventName.Edited));
  }

  onMessageDeleted(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'message', MessageEventName.Deleted));
  }

  onMessageReadReceipt(listener: EventCallback<ReadReceiptEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.ReadReceipt));
  }

  onMessageReactionChanged(listener: EventCallback<ReactionChangedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.ReactionChanged));
  }

  onInputStatusChanged(listener: EventCallback<TypingEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.Typing));
  }

  onTypingAggregateChanged(listener: EventCallback<TypingAggregateEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', MessageEventName.TypingAggregate));
  }

  onMessageRetentionScheduled(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'retention_scheduled'));
  }

  onMessageRetentionExpired(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'retention_expired'));
  }

  onMessageRetentionPurged(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'retention_purged'));
  }

  onMessagePinned(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'message', MessageEventName.Pinned));
  }

  onMessageUnpinned(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'message', MessageEventName.Unpinned));
  }

  onMessageMarked(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'marked'));
  }

  onMessageUnmarked(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'unmarked'));
  }

  onMessagePluginStateChanged(listener: EventCallback<MessageMutationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'message', MessageEventName.PluginStateChanged));
  }

  onMessageReadSummariesChanged(listener: EventCallback<ReadSummariesChangedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'read_summaries_changed'));
  }

  onPresenceChanged(listener: EventCallback<PresenceChangedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'presence_changed'));
  }

  onMessageCustomEvent(listener: EventCallback<MessageCustomEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'message', 'custom'));
  }

  onViewUpdated(listener: EventCallback<ViewUpdate>): EventSubscription {
    return this.registerWhere(listener, (event) => eventTypeIs(event, 'view'));
  }

  onNewConversation(listener: EventCallback<ConversationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'conversation', ConversationEventName.Created));
  }

  onConversationsSynced(listener: EventCallback<ConversationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'conversation', 'synced'));
  }

  onConversationChanged(listener: EventCallback<ConversationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'conversation', ConversationEventName.Updated));
  }

  onTotalUnreadMessageCountChanged(listener: EventCallback<ConversationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'conversation', ConversationEventName.UnreadCountChanged));
  }

  onConversationDeleted(listener: EventCallback<ConversationEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'conversation', ConversationEventName.Deleted));
  }

  onSyncServerStart(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'sync', SyncEventName.Started));
  }

  onSyncServerFinish(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'sync', SyncEventName.Finished));
  }

  onSyncServerFailed(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'sync', SyncEventName.Failed));
  }

  onSyncProgress(listener: EventCallback<SdkProgressEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'sync', ProgressEventName.SyncProgress));
  }

  onSyncTaskCompleted(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'sync', 'task_completed'));
  }

  onSyncStateChanged(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'sync', 'state_changed'));
  }

  onSyncResyncNeeded(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'sync', 'resync_needed'));
  }

  onSyncReadiness(listener: EventCallback<SyncEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'sync', 'readiness'));
  }

  onUploadProgress(listener: EventCallback<SdkProgressEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'progress', ProgressEventName.UploadProgress));
  }

  onDownloadProgress(listener: EventCallback<SdkProgressEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventNameIs(event, 'progress', ProgressEventName.DownloadProgress));
  }

  onPluginRealtime(listener: EventCallback<PluginRealtimeEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'plugin', PluginEventName.Realtime));
  }

  onPluginCatalogChanged(listener: EventCallback<PluginCatalogChangedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'plugin', PluginEventName.CatalogChanged));
  }

  onPluginCapabilityRequest(listener: EventCallback<PluginCapabilityRequestEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'plugin', PluginEventName.CapabilityRequest));
  }

  onPluginBundleEvent(listener: EventCallback<PluginBundleEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'plugin', PluginEventName.BundleEvent));
  }

  onExtensionEvent(listener: EventCallback<ExtensionEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'extension', 'event'));
  }

  onNotificationReceived(listener: EventCallback<NotificationReceivedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'notification', 'received'));
  }

  onNotificationPresent(listener: EventCallback<NotificationPresentation>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'notification', NotificationEventName.Present));
  }

  onNotificationClear(listener: EventCallback<NotificationClearEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'notification', NotificationEventName.Clear));
  }

  onNotificationBadge(listener: EventCallback<NotificationBadgeEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'notification', NotificationEventName.Badge));
  }

  onNotificationSettingsUpdated(listener: EventCallback<NotificationSettingsUpdatedEvent>): EventSubscription {
    return this.registerWhere(listener, (event) => eventEventIs(event, 'notification', NotificationEventName.SettingsUpdated));
  }

  private requestWithDefaultHandler(request: SubscribeEventsRequest): SubscribeEventsRequest {
    const record = request as Record<string, unknown>;
    if (record.handler !== undefined) {
      return request;
    }
    return {
      ...record,
      handler: (eventType: number, payload: unknown) => this.emitNativeEvent(eventType, payload),
    } as SubscribeEventsRequest;
  }

  private register(handler: unknown): EventSubscription {
    const subscriptionId = this.nextId++;
    const subscription = new DefaultEventSubscription(
      subscriptionId.toString(),
      () => this.subscriptions.delete(subscriptionId),
      handler,
    );
    this.subscriptions.set(subscriptionId, subscription);
    return subscription;
  }

  private registerTyped<T>(listener: EventCallback<T>): EventSubscription {
    return this.register((event: unknown) => {
      listener(event as T);
    });
  }

  private registerWhere<T>(
    listener: EventCallback<T>,
    predicate: (event: unknown) => boolean,
    project: (event: unknown) => T = (event) => event as T,
  ): EventSubscription {
    return this.register((event: unknown) => {
      if (predicate(event)) {
        listener(project(event));
      }
    });
  }

  private dispatchToListener(listener: FlareImEventListener, event: unknown): void {
    if (lifecycleNameIs(event, LifecycleEventName.Initializing)) {
      listener.onInitializing?.(event as LifecycleEvent);
      return;
    }
    if (lifecycleNameIs(event, LifecycleEventName.Initialized)) {
      listener.onInitialized?.(event as LifecycleEvent);
      return;
    }
    if (lifecycleNameIs(event, LifecycleEventName.InitFailed)) {
      listener.onInitFailed?.(event as LifecycleEvent);
      return;
    }
    if (lifecycleNameIs(event, LifecycleEventName.LoginSucceeded)) {
      listener.onLoginSucceeded?.(event as LifecycleEvent);
      return;
    }
    if (lifecycleNameIs(event, LifecycleEventName.LoginFailed)) {
      listener.onLoginFailed?.(event as LifecycleEvent);
      return;
    }
    if (lifecycleNameIs(event, LifecycleEventName.LoggedOut)) {
      listener.onLoggedOut?.(event as LifecycleEvent);
      return;
    }
    if (lifecycleNameIs(event, LifecycleEventName.Disposed)) {
      listener.onDisposed?.(event as LifecycleEvent);
      return;
    }
    if (eventEventIs(event, 'connection', ConnectionEventName.Status)) {
      listener.onConnectionStatusChanged?.(eventPayloadOf<ConnectionStatus>(event));
      return;
    }
    if (eventEventIs(event, 'connection', ConnectionEventName.SyncStateChanged)) {
      listener.onConnectionSyncStateChanged?.(eventPayloadOf<ConnectionSyncStateEvent>(event));
      return;
    }
    if (eventEventIs(event, 'connection', ConnectionEventName.ServerClock)) {
      listener.onServerClockChanged?.(eventPayloadOf<ServerClockResponse>(event));
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.Received)) {
      listener.onMessageReceived?.(event as MessageReceivedEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.ReceivedBatch)) {
      listener.onMessageReceivedBatch?.(event as MessageReceivedBatchEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.SendAck)) {
      listener.onMessageSendAck?.(event as MessageSendAckEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.SendFailed)) {
      listener.onMessageSendFailed?.(event as MessageSendFailedEvent);
      return;
    }
    if (eventNameIs(event, 'message', MessageEventName.Recalled)) {
      listener.onMessageRecalled?.(event as MessageMutationEvent);
      return;
    }
    if (eventNameIs(event, 'message', MessageEventName.Edited)) {
      listener.onMessageEdited?.(event as MessageMutationEvent);
      return;
    }
    if (eventNameIs(event, 'message', MessageEventName.Deleted)) {
      listener.onMessageDeleted?.(event as MessageMutationEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.ReadReceipt)) {
      listener.onMessageReadReceipt?.(event as ReadReceiptEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.ReactionChanged)) {
      listener.onMessageReactionChanged?.(event as ReactionChangedEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.Typing)) {
      listener.onInputStatusChanged?.(event as TypingEvent);
      return;
    }
    if (eventEventIs(event, 'message', MessageEventName.TypingAggregate)) {
      listener.onTypingAggregateChanged?.(event as TypingAggregateEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'retention_scheduled')) {
      listener.onMessageRetentionScheduled?.(event as MessageMutationEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'retention_expired')) {
      listener.onMessageRetentionExpired?.(event as MessageMutationEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'retention_purged')) {
      listener.onMessageRetentionPurged?.(event as MessageMutationEvent);
      return;
    }
    if (eventNameIs(event, 'message', MessageEventName.Pinned)) {
      listener.onMessagePinned?.(event as MessageMutationEvent);
      return;
    }
    if (eventNameIs(event, 'message', MessageEventName.Unpinned)) {
      listener.onMessageUnpinned?.(event as MessageMutationEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'marked')) {
      listener.onMessageMarked?.(event as MessageMutationEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'unmarked')) {
      listener.onMessageUnmarked?.(event as MessageMutationEvent);
      return;
    }
    if (eventNameIs(event, 'message', MessageEventName.PluginStateChanged)) {
      listener.onMessagePluginStateChanged?.(event as MessageMutationEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'read_summaries_changed')) {
      listener.onMessageReadSummariesChanged?.(event as ReadSummariesChangedEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'presence_changed')) {
      listener.onPresenceChanged?.(event as PresenceChangedEvent);
      return;
    }
    if (eventEventIs(event, 'message', 'custom')) {
      listener.onMessageCustomEvent?.(event as MessageCustomEvent);
      return;
    }
    if (eventTypeIs(event, 'view')) {
      listener.onViewUpdated?.(event as ViewUpdate);
      return;
    }
    if (eventNameIs(event, 'conversation', ConversationEventName.Created)) {
      listener.onNewConversation?.(event as ConversationEvent);
      return;
    }
    if (eventEventIs(event, 'conversation', 'synced')) {
      listener.onConversationsSynced?.(event as ConversationEvent);
      return;
    }
    if (eventNameIs(event, 'conversation', ConversationEventName.Updated)) {
      listener.onConversationChanged?.(event as ConversationEvent);
      return;
    }
    if (eventNameIs(event, 'conversation', ConversationEventName.UnreadCountChanged)) {
      listener.onTotalUnreadMessageCountChanged?.(event as ConversationEvent);
      return;
    }
    if (eventNameIs(event, 'conversation', ConversationEventName.Deleted)) {
      listener.onConversationDeleted?.(event as ConversationEvent);
      return;
    }
    if (eventNameIs(event, 'sync', SyncEventName.Started)) {
      listener.onSyncServerStart?.(event as SyncEvent);
      return;
    }
    if (eventNameIs(event, 'sync', SyncEventName.Finished)) {
      listener.onSyncServerFinish?.(event as SyncEvent);
      return;
    }
    if (eventNameIs(event, 'sync', SyncEventName.Failed)) {
      listener.onSyncServerFailed?.(event as SyncEvent);
      return;
    }
    if (eventNameIs(event, 'sync', ProgressEventName.SyncProgress)) {
      listener.onSyncProgress?.(event as SdkProgressEvent);
      return;
    }
    if (eventEventIs(event, 'sync', 'task_completed')) {
      listener.onSyncTaskCompleted?.(event as SyncEvent);
      return;
    }
    if (eventEventIs(event, 'sync', 'state_changed')) {
      listener.onSyncStateChanged?.(event as SyncEvent);
      return;
    }
    if (eventEventIs(event, 'sync', 'resync_needed')) {
      listener.onSyncResyncNeeded?.(event as SyncEvent);
      return;
    }
    if (eventEventIs(event, 'sync', 'readiness')) {
      listener.onSyncReadiness?.(event as SyncEvent);
      return;
    }
    if (eventNameIs(event, 'progress', ProgressEventName.UploadProgress)) {
      listener.onUploadProgress?.(event as SdkProgressEvent);
      return;
    }
    if (eventNameIs(event, 'progress', ProgressEventName.DownloadProgress)) {
      listener.onDownloadProgress?.(event as SdkProgressEvent);
      return;
    }
    if (eventEventIs(event, 'plugin', PluginEventName.Realtime)) {
      listener.onPluginRealtime?.(event as PluginRealtimeEvent);
      return;
    }
    if (eventEventIs(event, 'plugin', PluginEventName.CatalogChanged)) {
      listener.onPluginCatalogChanged?.(event as PluginCatalogChangedEvent);
      return;
    }
    if (eventEventIs(event, 'plugin', PluginEventName.CapabilityRequest)) {
      listener.onPluginCapabilityRequest?.(event as PluginCapabilityRequestEvent);
      return;
    }
    if (eventEventIs(event, 'plugin', PluginEventName.BundleEvent)) {
      listener.onPluginBundleEvent?.(event as PluginBundleEvent);
      return;
    }
    if (eventEventIs(event, 'extension', 'event')) {
      listener.onExtensionEvent?.(event as ExtensionEvent);
      return;
    }
    if (eventEventIs(event, 'notification', 'received')) {
      listener.onNotificationReceived?.(event as NotificationReceivedEvent);
      return;
    }
    if (eventEventIs(event, 'notification', NotificationEventName.Present)) {
      listener.onNotificationPresent?.(event as NotificationPresentation);
      return;
    }
    if (eventEventIs(event, 'notification', NotificationEventName.Clear)) {
      listener.onNotificationClear?.(event as NotificationClearEvent);
      return;
    }
    if (eventEventIs(event, 'notification', NotificationEventName.Badge)) {
      listener.onNotificationBadge?.(event as NotificationBadgeEvent);
      return;
    }
    if (eventEventIs(event, 'notification', NotificationEventName.SettingsUpdated)) {
      listener.onNotificationSettingsUpdated?.(event as NotificationSettingsUpdatedEvent);
      return;
    }
  }
}
