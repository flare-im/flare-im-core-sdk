/** GENERATED. Do not edit by hand. */
export * from './common';
export * from './connection';
export * from './conversation';
export * from './extension';
export * from './lifecycle';
export * from './media';
export * from './message';
export * from './notification';
export * from './plugin';
export * from './sync';
export * from './view';

import type { ConnectionEventListener } from './connection';
import type { ConversationEventListener } from './conversation';
import type { ExtensionEventListener } from './extension';
import type { LifecycleEventListener } from './lifecycle';
import type { MediaEventListener } from './media';
import type { MessageEventListener } from './message';
import type { NotificationEventListener } from './notification';
import type { PluginEventListener } from './plugin';
import type { SyncEventListener } from './sync';
import type { ViewEventListener } from './view';

/** Optional callback surface for apps that prefer one listener object. */
export interface FlareImEventListener extends ConnectionEventListener, ConversationEventListener, ExtensionEventListener, LifecycleEventListener, MediaEventListener, MessageEventListener, NotificationEventListener, PluginEventListener, SyncEventListener, ViewEventListener {}
