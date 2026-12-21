# Client Model Reference

> Generated from split sdk-spec files

Models are generated from `sdk-spec/models/*.json` and mirror stable message/conversation fields from `flare-im-core-sdk`.
Field names shown here are SDK-facing lowerCamelCase names; `wireName` records the current core JSON field.

## Connection

Core-owned DTOs derived from Rust JsonSchema.

### CoreEndpoints

CoreEndpoints

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `baseUrl` | `baseUrl` | `String` | yes | Core API base URL, including any deployment path prefix. |
| `mediaBaseUrl` | `mediaBaseUrl` | `String` | no | Optional media API base. Defaults to the Core API base. |
| `quicUrl` | `quicUrl` | `String` | no | Optional native QUIC gateway; WebSocket remains available. |
| `serviceBaseUrls` | `serviceBaseUrls` | `StringMap` | yes | HTTP base per service namespace (route id). The namespace names a route only; its credential policy comes from the route registered for it. |
| `websocketUrl` | `websocketUrl` | `String` | yes | Fully qualified WebSocket gateway URL. |

### EndpointUpdate

Result of accepting a new set of addresses. Link readiness is reported separately through normal connection status.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `changed` | `changed` | `Boolean` | yes |  |
| `revision` | `revision` | `UInt32` | yes | Accepted endpoint generation for this initialized client. |

## Conversations

Core-owned conversation DTOs derived from Rust JsonSchema.

### Enums

- `ConversationType`: ConversationType Values: `unspecified`, `single`, `group`, `ai`, `system`, `customer`, `temp`, `channel`, `broadcast`

- `TimelineSyncState`: TimelineSyncState Values: `localReady`, `synced`, `partial`

### ConversationParticipant

SDK 本地会话参与者快照。单聊不依赖该结构；群聊/频道/客服等非单聊用它支撑群通话、成员面板和后续设置页。

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `attributes` | `attributes` | `StringMap` | yes |  |
| `joinedAt` | `joinedAt` | `UInt64` | yes |  |
| `muted` | `muted` | `Boolean` | yes |  |
| `name` | `name` | `DisplayName` | yes | 成员在这个会话里显示成什么（成员列表、@ 选择用）：别名、会话内昵称、资料名， 都没有时为结构化的「无名」。读取时由核心投影，不落库；SDK 交出的成员都带它。 |
| `nickname` | `nickname` | `String` | yes |  |
| `pinned` | `pinned` | `Boolean` | yes |  |
| `roles` | `roles` | `StringList` | yes |  |
| `userId` | `userId` | `String` | yes |  |

### MessagePreview

MessagePreview

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messageId` | `messageId` | `String` | yes |  |
| `senderId` | `senderId` | `String` | yes |  |
| `text` | `text` | `String` | yes |  |
| `time` | `time` | `UInt64` | yes | 毫秒时间戳 |
| `type` | `type` | `Int32` | yes |  |

### Conversation

SDK 层会话类型：内部统一使用，从 proto ConversationSummary 获取后即转换为此类型。 与 message.rs 的 IMMessage 一致：扁平字段、serde camelCase。

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `avatarLocalPath` | `avatarLocalPath` | `String` | no | This device's cached copy of `avatarUrl`, written by the core when it reads the conversation; absent until the file is cached. The core caches a stable public `avatarUrl` of this deployment while a conversation list view shows the row. |
| `avatarUrl` | `avatarUrl` | `String` | yes |  |
| `badge` | `badge` | `String` | no |  |
| `businessType` | `businessType` | `String` | yes |  |
| `channelId` | `channelId` | `String` | yes | 会话路由 ID：单聊为对方 user_id；群/频道为业务 channel（与 proto `channel_id` 一致） |
| `conversationId` | `conversationId` | `String` | yes |  |
| `conversationType` | `conversationType` | `ConversationType` | yes |  |
| `createdAt` | `createdAt` | `UInt64` | yes |  |
| `description` | `description` | `String` | no |  |
| `displayName` | `displayName` | `String` | yes | 业务名（服务端或业务 SDK 给的会话名），可为空，永不为 id；列表标题读 `title`。 |
| `draft` | `draft` | `String` | no |  |
| `ext` | `ext` | `StringMap` | yes | 扩展键值（与 proto ext 对应） |
| `isArchived` | `isArchived` | `Boolean` | yes |  |
| `isMentionOnly` | `isMentionOnly` | `Boolean` | no | Notification preference. None means the sync source did not supply it. |
| `isMuted` | `isMuted` | `Boolean` | yes |  |
| `isPinned` | `isPinned` | `Boolean` | yes |  |
| `lastMessage` | `lastMessage` | `MessagePreview` | no |  |
| `lastMessageAt` | `lastMessageAt` | `UInt64` | no |  |
| `lastMessageId` | `lastMessageId` | `String` | no |  |
| `lastMessagePreview` | `lastMessagePreview` | `String` | no |  |
| `lastReadSeq` | `lastReadSeq` | `UInt64` | yes | 已读序列号（与 read_seq 同义） |
| `lastSender` | `lastSender` | `DisplayName` | no | 最后一条消息的发送者名（人名解析链，群会话含会话内昵称）；没有最后一条消息时缺省。 读取时由核心投影，不落库。 |
| `lastSenderAvatarUrl` | `lastSenderAvatarUrl` | `String` | yes | 最后一条消息发送者头像 URL |
| `lastSenderId` | `lastSenderId` | `String` | no |  |
| `lastSenderNickname` | `lastSenderNickname` | `String` | yes | 旧字段：最后一条消息发送者在身份缓存里的资料名（是真名字时），否则为本地已存的名字或空串， 永不为 id。列表读 `last_sender`。 |
| `maxSeq` | `maxSeq` | `UInt64` | yes |  |
| `memberPreview` | `memberPreview` | `ConversationParticipantList` | yes | 摘要级成员预览，最多少量成员，不能作为完整成员列表使用。 |
| `membersCount` | `membersCount` | `UInt32` | yes |  |
| `mentionCount` | `mentionCount` | `UInt32` | yes |  |
| `mentionMe` | `mentionMe` | `Boolean` | yes |  |
| `notifyAll` | `notifyAll` | `Boolean` | yes | In a large group, whether the current user turned on notifications for every message (large groups otherwise alert only on mentions). False when never turned on. |
| `participantVersion` | `participantVersion` | `UInt64` | yes | 服务端成员读模型版本。完整成员通过独立 participants 同步拉取。 |
| `participants` | `participants` | `ConversationParticipantList` | yes | 已按需同步到本地的完整成员快照；会话摘要同步不会填充该字段。 |
| `peerReadSeq` | `peerReadSeq` | `UInt64` | yes | 对端（其他成员）最大已读序列号；用于发送方已读双勾在重连/重登后恢复。 由服务端同步摘要 `ext.peer_read_seq` 下发并持久化。 |
| `remark` | `remark` | `String` | no |  |
| `role` | `role` | `String` | no |  |
| `title` | `title` | `DisplayName` | yes | 列表与聊天头显示的会话标题：备注、单聊对端人名、业务名、无名群的成员名拼接， 都没有时为结构化的「无名」。读取时由核心投影，不落库；SDK 交出的会话都带它。 |
| `unreadCount` | `unreadCount` | `UInt32` | yes |  |
| `unreadState` | `unreadState` | `ConversationUnreadState` | yes | 列表行的未读状态（[`super::ConversationUnreadState`]）。读取时由核心投影；存下的值不作数。 |
| `updatedAt` | `updatedAt` | `UInt64` | yes |  |
| `updatedAtTs` | `updatedAtTs` | `UInt64` | no | 更新时间戳（毫秒，用于排序/筛选） |
| `version` | `version` | `UInt64` | yes |  |
| `visibleAfterSeq` | `visibleAfterSeq` | `UInt64` | yes | 当前用户的历史可见边界；seq <= visible_after_seq 的消息不可见，不参与冷启动回灌。 |

### TimelineFreshness

Last successfully materialized synchronization checkpoint for this read scope.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `firstSyncComplete` | `firstSyncComplete` | `Boolean` | yes | Whether the local projection has finished an initial synchronization. |
| `lastSyncedAt` | `lastSyncedAt` | `UInt64` | no | Time of the last completed synchronization, in Unix milliseconds. |
| `localVersion` | `localVersion` | `UInt64` | no | Local checkpoint version (summary watermark for home, sequence for a conversation). |

### BootstrapHomeTimelineRequest

BootstrapHomeTimelineRequest

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationLimit` | `conversationLimit` | `UInt32` | yes |  |

### OpenConversationTimelineRequest

OpenConversationTimelineRequest

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes |  |
| `messageLimit` | `messageLimit` | `UInt32` | yes |  |

### HomeTimelineSnapshot

HomeTimelineSnapshot

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversations` | `conversations` | `ConversationList` | yes |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for the home timeline. |
| `syncState` | `syncState` | `TimelineSyncState` | yes |  |
| `totalUnread` | `totalUnread` | `UInt64` | yes | Unread total across all conversations, not only the returned ones (the rule of `conversation.total_unread`). |

### ConversationTimelineSnapshot

ConversationTimelineSnapshot

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversation` | `conversation` | `Conversation` | no |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for the conversation. |
| `hasMore` | `hasMore` | `Boolean` | yes |  |
| `messages` | `messages` | `MessageList` | yes |  |

### ConversationListQuery

ConversationListQuery

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationTypes` | `conversationTypes` | `ConversationTypeList` | yes |  |
| `cursor` | `cursor` | `String` | no | cursor 为会话 ID，表示从该会话之后开始。 |
| `hasDraftOnly` | `hasDraftOnly` | `Boolean` | yes |  |
| `hasMarkedMessages` | `hasMarkedMessages` | `Boolean` | yes | 标记消息所在会话。core 当前没有“会话标签”模型，因此只支持消息标记聚合。 |
| `includeArchived` | `includeArchived` | `Boolean` | yes |  |
| `keyword` | `keyword` | `String` | no |  |
| `limit` | `limit` | `UInt32` | no |  |
| `mentionMeOnly` | `mentionMeOnly` | `Boolean` | yes |  |
| `mutedOnly` | `mutedOnly` | `Boolean` | no |  |
| `pinnedOnly` | `pinnedOnly` | `Boolean` | yes |  |
| `unreadOnly` | `unreadOnly` | `Boolean` | yes |  |

## Diagnostics

Core-owned DTOs derived from Rust JsonSchema.

### ReachDiagnosisRequest

Device facts only the platform can read, sent with `diagnostics.reach`. Every field is optional: a check whose fact is missing is left out. Unknown fields and values outside a field's set are refused.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `autoStartSettings` | `autoStartSettings` | `Boolean` | no | The device has a vendor auto-start settings page (Android). |
| `backgroundRestricted` | `backgroundRestricted` | `Boolean` | no | The system restricts the app in the background (Android). |
| `batteryExempt` | `batteryExempt` | `Boolean` | no | The app is exempt from battery optimization (Android). |
| `lastExit` | `lastExit` | `String` | no | Why the system last ended the app's process (Android): `userRequested` (a force stop or a swipe from recents), `lowMemory` or `other`. |
| `lastExitAtMs` | `lastExitAtMs` | `UInt64` | no | When that happened, in Unix milliseconds. |
| `notificationPermission` | `notificationPermission` | `String` | no | Whether the user allows notifications: `granted`, `denied`, `notDetermined` or `unsupported`. Desktop and web rely on it; on a phone the engine's own permission decides and this only tells a user never asked from one who refused. |
| `standbyBucket` | `standbyBucket` | `String` | no | The app standby bucket (Android): `active`, `workingSet`, `frequent`, `rare` or `restricted`. |

### ReachCheck

One row of the reach diagnosis. Hosts and kits skip a row whose `id` or `status` they do not know, and draw no button for an `action` they do not know.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `action` | `action` | `String` | no | What the host can do about it: `requestNotificationPermission`, `openNotificationSettings`, `requestBatteryExemption`, `openBatterySettings`, `openAutoStartSettings`, `enableResidentLink` or `openConnectionDiagnostics`. |
| `id` | `id` | `String` | yes | What was checked: `notifications`, `push`, `residentLink`, `batteryOptimization`, `standbyBucket`, `lastExit`, `autoStart` or `link`. |
| `status` | `status` | `String` | yes | `ok`, `advice`, `warn` or `fail`. |
| `value` | `value` | `String` | no | What was found. `push`: `ready`, `notEnabled`, `unavailable` or `pending`. `residentLink`: `running`, `pausedForPowerSaver`, `notNeeded`, `forbidden`, `off` or `notRunning`. `batteryOptimization`: `restricted`, `exempt` or `optimized`. `standbyBucket`: the bucket. `lastExit`: `userRequested` or `lowMemory`. `link`: the `connection://status` phase. Absent for `notifications` and `autoStart`. |

### ReachDiagnosis

How well the app can alert the user to new messages in the background, judged from what the engine and the platform know.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `catchUpAlerts` | `catchUpAlerts` | `UInt32` | yes | How many alerts background catch-up showed since the process started. |
| `checks` | `checks` | `ReachCheckList` | yes | The checks, worst first (`fail`, `warn`, `advice`, `ok`), then in a fixed order. |
| `lastAlertAtMs` | `lastAlertAtMs` | `UInt64` | no | When the engine last showed a system notification since the process started (Unix milliseconds). |
| `lastRemotePushAtMs` | `lastRemotePushAtMs` | `UInt64` | no | When the platform last handed the engine a remote push since the process started (Unix milliseconds). |
| `level` | `level` | `ReachLevel` | yes | Who alerts the user to a new message in the background. |
| `report` | `report` | `String` | yes | A redacted report for support, as compact JSON (`schema` `flare.reach-diagnosis/v1`, at most 4 KiB): only enums, flags, counts, millisecond times and push channel names. The host copies it as is. |
| `status` | `status` | `String` | yes | The worst status among the checks (`ok`, `advice`, `warn` or `fail`); `ok` when there is none. |

## Lifecycle

Core-owned DTOs derived from Rust JsonSchema.

### Enums

- `ReachLevel`: Who alerts the user to a new message while the app is in the background. Platforms treat a value they do not know as `foreground`. Values: `push`, `link`, `periodic`, `foreground`

### WakeRequest

A short span of CPU time the platform got in the background (an Android alarm).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `budgetMs` | `budgetMs` | `UInt32` | yes | How long the platform holds the device awake, in milliseconds; the engine uses at most 30000 of it. |

### WakeResult

What a wake found, and when the platform should wake the engine again.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `nextWakeInMs` | `nextWakeInMs` | `UInt64` | no | Milliseconds until the link's next heartbeat is due. Absent when the platform need not wake the engine: the app is in the foreground, the platform hands the link to the push channel in the background (iOS), or there is no usable session. |
| `online` | `online` | `Boolean` | yes | The link is connected and synced when the answer is given. |

### ReachFacts

Facts the platform reports about keeping the app reachable in the background. A field left out keeps its last reported value; each starts as `false`.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `powerSaver` | `powerSaver` | `Boolean` | no | The system power saver is on. |
| `residentRunning` | `residentRunning` | `Boolean` | no | The resident background service is running now. |
| `residentSwitch` | `residentSwitch` | `Boolean` | no | The user's switch for the resident background service is on. |

### ReachPlan

What the platform should do to keep the app reachable in the background.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `backgroundLink` | `backgroundLink` | `Boolean` | yes | Keep the resident background service running (start it again if the system refused or killed it). |
| `level` | `level` | `ReachLevel` | yes | Who alerts the user to a new message in the background. |
| `periodicCatchUp` | `periodicCatchUp` | `Boolean` | yes | Schedule the periodic background task that catches up. |

## Messages

Core-owned message DTOs derived from Rust JsonSchema.

### Enums

- `MessageSearchKind`: MessageSearchKind Values: `image`, `video`, `audio`, `message`, `text`, `media`, `file`

### ReactionEntry

ReactionEntry

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `count` | `count` | `UInt32` | yes |  |
| `emoji` | `emoji` | `String` | yes |  |
| `userIds` | `userIds` | `StringList` | yes |  |

### MessageLocalState

MessageLocalState

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `failed` | `failed` | `Boolean` | yes | 是否失败 |
| `isLocal` | `isLocal` | `Boolean` | yes | 本地消息 |
| `pendingUploads` | `pendingUploads` | `MediaSourceList` | yes | Local sources `send` still uploads before the message leaves; empty once uploaded. |
| `sendOriginal` | `sendOriginal` | `Boolean` | yes | Pictures go up as they were picked (「原图」) instead of compressed. |
| `sending` | `sending` | `Boolean` | yes | 是否发送中 |
| `sortTs` | `sortTs` | `UInt64` | yes | 本地列表排序时间（毫秒），**不是**服务端会话 `conversation_seq`。 用途：待发/未 ACK 消息常保持 `conversation_seq == 0`，可用本字段稳定停留在本地时间线尾部。 已分配 `conversation_seq` 的服务端消息必须回到 seq 优先排序，避免设备时钟偏移污染权威顺序。 |
| `uploadProgress` | `uploadProgress` | `UInt32` | yes | 本地媒体上传进度，范围 0..=100。 |
| `uploading` | `uploading` | `Boolean` | yes | 本地媒体上传中；仅用于 SDK 本地时间线展示，不写入服务端协议语义。 |

### Message

SDK 层消息类型：与 message.proto 的 Message 属性一致，content 为解码后的 Elem； 另保留 raw_content 与 proto 一致用于持久化/网络，并增加发送者展示字段。

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `attributes` | `attributes` | `StringMap` | yes |  |
| `channelId` | `channelId` | `String` | yes | 会话频道 ID：单聊=对方 user_id，群聊=群 ID，频道/话题=对应 ID |
| `clientCreatedAt` | `clientCreatedAt` | `UInt64` | yes | 客户端本地创建时间，Unix epoch millis。 |
| `clientMsgId` | `clientMsgId` | `String` | yes | 客户端生成ID（去重） |
| `content` | `content` | `MessageContent` | no | proto结构 |
| `conversationId` | `conversationId` | `String` | yes | 会话ID |
| `conversationSeq` | `conversationSeq` | `UInt64` | yes | 会话内持久化 replay 序列号。 |
| `conversationType` | `conversationType` | `Int32` | yes | 会话类型 |
| `createdAt` | `createdAt` | `UInt64` | yes | 消息创建时间，Unix epoch millis。 |
| `extensions` | `extensions` | `BinaryMap` | yes | 扩展数据；未提供时为空。 |
| `isEdited` | `isEdited` | `Boolean` | yes |  |
| `isRead` | `isRead` | `Boolean` | yes |  |
| `isRecalled` | `isRecalled` | `Boolean` | yes |  |
| `localState` | `localState` | `MessageLocalState` | no |  |
| `mentionAll` | `mentionAll` | `Boolean` | yes |  |
| `mentionUsers` | `mentionUsers` | `StringList` | yes |  |
| `messageType` | `messageType` | `Int32` | yes | 消息类型 |
| `quotePreview` | `quotePreview` | `String` | no |  |
| `reactions` | `reactions` | `ReactionEntryList` | yes | 表情反应快照（由 ReactionEvent 驱动更新并持久化） |
| `replyTo` | `replyTo` | `String` | no |  |
| `retentionPolicy` | `retentionPolicy` | `String` | no | The only client-selectable policy is afterRead. The engine supplies its limits. |
| `retentionState` | `retentionState` | `MessageRetentionState` | no | 保留/过期生命周期（服务端权威）。 |
| `sender` | `sender` | `DisplayName` | yes | 发送者名：别名、群会话里的会话内昵称、资料名、发送时快照（`sender_name`），都没有时为 结构化的「无名」。读取时由核心投影，不落库；SDK 交出的消息都带它。 |
| `senderAvatar` | `senderAvatar` | `String` | yes |  |
| `senderAvatarLocalPath` | `senderAvatarLocalPath` | `String` | no | This device's cached copy of `senderAvatar`, written by the core when it reads the message; absent until the file is cached. |
| `senderDisplayName` | `senderDisplayName` | `String` | yes | 旧字段：身份缓存里发送者的资料名（是真名字时），否则为空，永不为 id。读发送者名用 `sender`。 |
| `senderId` | `senderId` | `String` | yes | 发送者 |
| `senderName` | `senderName` | `String` | yes |  |
| `serverId` | `serverId` | `String` | yes | 服务端唯一ID |
| `source` | `source` | `Int32` | yes | 消息来源 |
| `status` | `status` | `Int32` | yes |  |
| `textPreview` | `textPreview` | `String` | yes | 列表、搜索、绑定层使用的纯文本预览。 |
| `threadId` | `threadId` | `String` | no | 话题/线程根消息 ID；普通消息为空，话题回复使用该 typed field。 |
| `updatedAt` | `updatedAt` | `UInt64` | yes |  |
| `version` | `version` | `UInt64` | yes |  |
| `bodyLinks` | `bodyLinks` | `BodyLinkList` | no | Rust-derived activations on full timeline bodies. An absent field provides no actionable links. |
| `timelineKey` | `timelineKey` | `String` | yes | Core-computed stable row key for timeline rendering. |
| `timelineSortTs` | `timelineSortTs` | `UInt64` | yes | Core-computed timeline sort timestamp in milliseconds. |
| `receipt` | `receipt` | `MessageReceiptView` | no | Core-computed receipt projection (status and, on the viewer's own group messages, the read summary); always present on messages the SDK returns. |

### MessageSearchQuery

MessageSearchQuery

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | no |  |
| `fromTime` | `fromTime` | `UInt64` | no | 起始消息时间（毫秒，含）。 |
| `includeRecalled` | `includeRecalled` | `Boolean` | yes | 默认排除已撤回消息。 |
| `keyword` | `keyword` | `String` | no |  |
| `kinds` | `kinds` | `MessageSearchKindList` | yes |  |
| `limit` | `limit` | `UInt32` | yes |  |
| `senderId` | `senderId` | `String` | no |  |
| `toTime` | `toTime` | `UInt64` | no | 截止消息时间（毫秒，含）。 |

## Notification

Core-owned notification DTOs (user notification settings, focus, background presenter, snapshot directory, background refresh) derived from Rust JsonSchema.

### Enums

- `NotificationPreview`: How much of a message a notification shows. Values: `full`, `senderOnly`, `hidden`

- `MultiDeviceAlertPolicy`: What a phone does with an alert while another device of the same user is in use. Values: `delay`, `immediate`, `badgeOnly`

### NotificationClearEvent

Payload of notification.clear: remove these notifications of the app.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `all` | `all` | `Boolean` | yes | Remove every notification of the app (the session ended); collapseIds is then empty. |
| `collapseIds` | `collapseIds` | `StringList` | yes | Collapse ids of the notifications to remove. |

### NotificationBadgeEvent

Payload of notification.badge: the app badge as an absolute value.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `count` | `count` | `UInt32` | yes | Unread total, counted like the conversation list (archived conversations do not count, muted ones only with mentions). |

### QuietHours

Do-not-disturb hours, in the device's local time.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `allowMentions` | `allowMentions` | `Boolean` | yes | Whether messages that mention the user still ring inside the window. |
| `endMinute` | `endMinute` | `UInt32` | yes | End, minute of the day (0..1439), exclusive. Equal to the start: all day. Smaller than the start: the window crosses midnight. |
| `startMinute` | `startMinute` | `UInt32` | yes | Start, minute of the day (0..1439), inclusive. |
| `weekdays` | `weekdays` | `UInt32` | yes | Days the window starts on: bit0 Monday .. bit6 Sunday; 0 means every day. |

### UserNotificationSettings

The user's notification settings, shared by all of the user's devices.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `multiDevice` | `multiDevice` | `MultiDeviceAlertPolicy` | yes | What a phone does while another device of the user is in use. |
| `preview` | `preview` | `NotificationPreview` | yes | How much a notification shows. |
| `quietHours` | `quietHours` | `QuietHours` | no | Do-not-disturb hours; absent when the user has none. |
| `settingsVersion` | `settingsVersion` | `UInt64` | yes | Version of the settings; 0 when the user never changed them. Pass it back as baseSettingsVersion so a concurrent change elsewhere is not overwritten. |
| `sound` | `sound` | `Boolean` | yes | Allow the notification alert sound. |
| `vibration` | `vibration` | `Boolean` | yes | Allow vibration on devices that support it. |

### AlertQuietHours

勿扰一组显示的值：关着时也带着时间，再打开时从这份时间开始。

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `allowMentions` | `allowMentions` | `Boolean` | yes |  |
| `enabled` | `enabled` | `Boolean` | yes |  |
| `endMinute` | `endMinute` | `UInt32` | yes |  |
| `startMinute` | `startMinute` | `UInt32` | yes |  |
| `weekdays` | `weekdays` | `UInt32` | yes |  |

### NotificationAlertPreferences

设置页「提醒」显示的值。

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `multiDevice` | `multiDevice` | `MultiDeviceAlertPolicy` | yes |  |
| `preview` | `preview` | `NotificationPreview` | yes |  |
| `quietHours` | `quietHours` | `AlertQuietHours` | yes |  |
| `sound` | `sound` | `Boolean` | yes | Allow the notification alert sound. |
| `vibration` | `vibration` | `Boolean` | yes | Allow vibration on devices that support it. |

### NotificationAlertSaveResult

`notification.change_alert_preferences` 的答复：这次改动落定后页面该显示的值。

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `saveFailed` | `saveFailed` | `Boolean` | yes | 这一轮保存里有一次被拒或失败（别的设备先改了也算），页面提示「没保存上」。 |
| `superseded` | `superseded` | `Boolean` | yes | 之后又改了一次：这个答复不用管，以最后一次改动的答复为准。 |
| `value` | `value` | `NotificationAlertPreferences` | yes | 保存后存着的值；保存失败时是重新读到的服务端的值。 |

### UpdateUserNotificationSettingsRequest

A partial update of the user's notification settings: items left out keep their value; at least one item must be given.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `baseSettingsVersion` | `baseSettingsVersion` | `UInt64` | yes | The settingsVersion the change is based on; 0 skips the check. When the stored settings changed in the meantime the whole update is rejected: read them again and retry. |
| `clearQuietHours` | `clearQuietHours` | `Boolean` | yes | Remove the do-not-disturb hours. Rejected together with quietHours. |
| `multiDevice` | `multiDevice` | `MultiDeviceAlertPolicy` | no | New multi-device policy. |
| `preview` | `preview` | `NotificationPreview` | no | New preview mode. |
| `quietHours` | `quietHours` | `QuietHours` | no | New do-not-disturb hours, replacing the old ones. |
| `sound` | `sound` | `Boolean` | no | Enable or disable the notification alert sound. |
| `vibration` | `vibration` | `Boolean` | no | Enable or disable vibration on devices that support it. |

### SetNotificationFocusRequest

The conversation the user is looking at.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | no | Conversation on screen; absent when no conversation is open. |

### SetBackgroundPresenterRequest

Whether the platform presents alerts itself while the app is in the background.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `attached` | `attached` | `Boolean` | yes | The platform push module posts local notifications for the engine while the app is in the background. |

### SetBadgeContributionRequest

What business code adds to the app icon badge under an opaque key.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `count` | `count` | `UInt32` | yes | Items the key adds to the badge; 0 removes the key. |
| `key` | `key` | `String` | yes | The caller's own key, 1 to 128 bytes; setting it again replaces its count. |

### SetNotificationSnapshotDirectoryRequest

Where the engine keeps the notification snapshot an iOS notification service extension reads.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `directory` | `directory` | `String` | no | Directory shared with the extension (the App Group container on iOS). The engine writes snapshot.json there and reads the extension's receipts.log from it. Absent: stop writing; files already there are left alone. |

### BackgroundRefreshRequest

One background refresh the platform granted the app (iOS BGAppRefreshTask).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `budgetMs` | `budgetMs` | `UInt32` | yes | Time the platform grants, in milliseconds; the engine uses at most 25000 of it. |

### BackgroundRefreshResult

How a background refresh ended.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `completed` | `completed` | `Boolean` | yes | The link came up and the incremental sync finished within the budget. False when the budget ran out or no session could connect. |

## Session

Core-owned DTOs derived from Rust JsonSchema.

### PushTokenInput

PushTokenInput

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `appBundle` | `appBundle` | `String` | no | iOS bundle id or Android applicationId. The server sends APNs to this topic. |
| `appVersion` | `appVersion` | `String` | no | App version string. |
| `capabilities` | `capabilities` | `StringList` | no | What the app can do with a push: dataMessages (Android FCM data messages) and serviceExtension (iOS notification service extension). Unknown values are rejected. |
| `environment` | `environment` | `String` | no | APNs environment for direct APNs or iOS JPush: sandbox or production. |
| `locale` | `locale` | `String` | no | BCP 47 language tag the server renders notification text in, e.g. zh-CN. |
| `platform` | `platform` | `String` | yes | Native platform: android, ios or harmony. |
| `provider` | `provider` | `String` | yes | OS delivery provider, such as fcm, apns, getui or jpush. |
| `timeZone` | `timeZone` | `String` | no | IANA time zone, e.g. Asia/Shanghai. |
| `token` | `token` | `String` | yes | OS-issued token. Never log or persist outside protected native storage. |

### ClearPushTokenRequest

ClearPushTokenRequest

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `provider` | `provider` | `String` | yes | Provider whose current desired OS token is invalidated. |

### SetPushPermissionRequest

SetPushPermissionRequest

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `allowed` | `allowed` | `Boolean` | yes | Current OS permission, including explicit denial or revocation. |

### PushLifecycleStatus

PushLifecycleStatus

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `configuredProviders` | `configuredProviders` | `UInt32` | yes | Number of OS providers configured in memory. |
| `lastError` | `lastError` | `String` | no | Fixed safe error category; no token, URL, bearer or driver detail. |
| `pendingRevocations` | `pendingRevocations` | `UInt32` | yes | Unresolved revoke intents, including writes with an unknown result. |
| `registeredProviders` | `registeredProviders` | `UInt32` | yes | Providers confirmed for the current session, not vendor delivery. |
| `state` | `state` | `String` | yes | disabled, waitingForSession, waitingForToken, pending or registered. |

### HandleRemoteMessageRequest

One remote push the platform push module received.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `budgetMs` | `budgetMs` | `UInt32` | no | Background execution time the platform holds for this push, in milliseconds. Above zero the engine also wakes the link for one incremental sync within it; the answer never waits for that. |
| `payload` | `payload` | `StringMap` | yes | The push payload flattened to strings (snake_case keys): uid, app_id, conversation_id, message_id, seq, collapse_id, thread_id, disposition, alert_class, count, badge, title, body, sound, vibrate, route. Keys the engine does not know are ignored. |
| `provider` | `provider` | `String` | yes | Push channel that delivered the message. |

### RemoteMessageOutcome

How the platform should show one remote push.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `action` | `action` | `String` | yes | present (a new notification, may sound), update (silently replace the notification with the same collapse id), clear (remove the notifications in clearCollapseIds), badgeOnly (only set the badge) or ignore. |
| `badge` | `badge` | `UInt32` | no | Absolute app badge, when the payload carried one. |
| `clearCollapseIds` | `clearCollapseIds` | `StringList` | yes | Collapse ids of the notifications to remove, for clear. |
| `presentation` | `presentation` | `NotificationPresentation` | no | What to show, for present and update. |
| `reason` | `reason` | `String` | no | Why the push is ignored (diagnostic): otherAccount, notLoggedIn, stale, alreadyAlerted or malformed. |

### NotificationPresentation

One notification to show (or to replace in place).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `body` | `body` | `String` | yes | Body, already rendered in the app's language. |
| `channel` | `channel` | `String` | yes | messages, quiet, mentions or urgent (Android channel flare.<channel>). |
| `collapseId` | `collapseId` | `String` | yes | Notification identity: one per conversation (one per notice for the user's inbox). Used as the iOS notification identifier and the Android notification tag, so a later notification for the same conversation replaces it. |
| `conversationId` | `conversationId` | `String` | yes | Conversation the notification belongs to; empty for the digest notification and for a personal notice from the user's inbox (its route says where a tap leads). |
| `count` | `count` | `UInt32` | yes | Unread messages the notification stands for, at least 1. |
| `messageId` | `messageId` | `String` | yes | Server id of the newest message it stands for; empty for a catch-up without a loaded message and for the digest notification. |
| `route` | `route` | `String` | no | Where a tap leads, as the business set it (`OfflinePushInfo.payload`); opaque to the engine. Absent when the notification has none. |
| `seq` | `seq` | `UInt64` | yes | Conversation seq of the newest message it stands for; 0 for the digest notification. |
| `sound` | `sound` | `Boolean` | yes | Whether to play a sound; a silent replacement never sounds. |
| `threadId` | `threadId` | `String` | yes | Grouping key in the notification centre. |
| `title` | `title` | `String` | yes | Title, already rendered in the app's language. |
| `vibrate` | `vibrate` | `Boolean` | yes | Whether to vibrate. Silent replacements never vibrate. |

### ResolveNotificationTapRequest

The payload of a notification the user tapped.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `payload` | `payload` | `StringMap` | yes | The push payload flattened to strings, as in handleRemoteMessage. |

### NotificationTapResult

Where a tapped notification leads; every field is absent when the payload is not for the current account.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | no | Conversation to open; absent for a personal notice from the user's inbox. |
| `messageId` | `messageId` | `String` | no | Message to scroll to, when the payload named one. |
| `route` | `route` | `String` | no | Where the business wants the tap to lead (the payload's route); opaque to the engine. |
| `seq` | `seq` | `UInt64` | no | Conversation seq of that message. |

## Sync

Core-owned sync DTOs derived from Rust JsonSchema.

### ConversationVersion

Version stamp used by sync summary reconciliation.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes |  |
| `version` | `version` | `UInt64` | yes |  |

### SyncConversationSummariesRequest

Request for summary sync with client-known conversation versions.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `knownVersions` | `knownVersions` | `ConversationVersionList` | yes |  |

### SyncConversationSummariesResponse

Conversations whose local version is missing or newer than the caller's snapshot.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `changedConversations` | `changedConversations` | `ConversationVersionList` | yes |  |

### StartupHomeSyncRequest

Core-owned startup sync policy shared by all platform SDKs.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `backfillVisibleHistories` | `backfillVisibleHistories` | `Boolean` | yes |  |
| `conversationLimit` | `conversationLimit` | `UInt32` | yes |  |
| `historyBackfillLimit` | `historyBackfillLimit` | `Int32` | yes |  |
| `historyBackfillMaxConversations` | `historyBackfillMaxConversations` | `UInt32` | yes |  |
| `historyBackfillMaxPagesPerConversation` | `historyBackfillMaxPagesPerConversation` | `UInt32` | yes |  |
| `startBackgroundConvergence` | `startBackgroundConvergence` | `Boolean` | yes |  |

### StartupHomeSyncResponse

First usable home snapshot plus diagnostics about the startup sync path.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `backgroundConvergenceStarted` | `backgroundConvergenceStarted` | `Boolean` | yes |  |
| `coldSyncPerformed` | `coldSyncPerformed` | `Boolean` | yes |  |
| `degradedReason` | `degradedReason` | `String` | no |  |
| `servedFromLocal` | `servedFromLocal` | `Boolean` | yes |  |
| `snapshot` | `snapshot` | `HomeTimelineSnapshot` | yes |  |

## Session

Session utility request and response models.

### CreateClientResponse

Opaque process-local native handle. Release it only through the owning bridge.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `handle` | `handle` | `UInt64` | yes |  |

### CurrentUserIdResponse

Response fields for CurrentUserIdResponse.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `userId` | `userId` | `String` | yes |  |

### SetHeartbeatNatTimeoutRequest

Runtime NAT timeout hint for adaptive heartbeat scheduling. Omit or pass null to clear the hint.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `natTimeoutSecs` | `natTimeoutSecs` | `UInt32` | no | Observed NAT idle timeout in seconds. |

### HeartbeatEffectiveIntervalResponse

Currently effective heartbeat interval for diagnostics and platform observability.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `connected` | `connected` | `Boolean` | yes | Whether a live transport is available. |
| `intervalMs` | `intervalMs` | `UInt64` | no | Effective heartbeat interval in milliseconds when connected. |
| `intervalSecs` | `intervalSecs` | `UInt64` | no | Effective heartbeat interval in seconds when connected. |

### SetConnectTokenRefresherRequest

Installs or removes the host's connect token refresher at the native boundary. Platform packages build it from their one host function; hosts do not send it themselves.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `enabled` | `enabled` | `Boolean` | yes | Whether a refresher is installed. |

### CompleteConnectTokenRefreshRequest

Answer to one connect token refresh request.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `requestId` | `requestId` | `UInt64` | yes | Request id the core asked with. |
| `token` | `token` | `String` | no | The new connect token; omitted or empty when none could be obtained. |

## Connection

Connection status, network-change notifications and the server clock.

### Enums

- `NetworkInterfaceKind`: Standardized platform network interface kind, part of the local network fingerprint. Values: `unknown`, `wifi`, `cellular`, `ethernet`, `other`

- `ConnectionPhase`: Where the link supervisor is: the one connection state hosts and the Kit ConnectionNotice read. Values: `idle`, `connecting`, `syncing`, `online`, `switching`, `reconnecting`, `waitingForNetwork`, `serviceUnavailable`, `actionRequired`

- `ConnectionQuality`: Line quality while online. Neither value shows a banner; poor shows on the diagnostics page. Values: `good`, `poor`

- `PresenceDisplay`: Presence shown next to a user's avatar or in a chat header, projected by the core. Values: `online`, `busy`, `away`, `offline`

### SetProtocolModeRequest

Select the IM connection transport.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `mode` | `mode` | `String` | yes | Transport mode: ws, quic, or race. |

### NetworkChangeRequest

Platform network-change notification. The link supervisor alone decides whether and how to reconnect.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `available` | `available` | `Boolean` | no | Whether a network route is currently available. Omitted means available. |
| `interface` | `interface` | `NetworkInterfaceKind` | no | Standardized platform network interface hint. |
| `expensive` | `expensive` | `Boolean` | no | Whether the active route is considered expensive by the platform. |
| `metered` | `metered` | `Boolean` | no | Whether the active route is metered. |
| `reason` | `reason` | `String` | no | Optional platform reason string for diagnostics. |
| `fingerprintHint` | `fingerprintHint` | `String` | no | Coarse network identity (native: a 16-hex-digit SHA-256 digest of the interface kind and the default gateway, plus the DNS servers on Android, or the cellular MCC-MNC; web: navigator.connection.type). Hashed locally with interface into the network fingerprint that keys heartbeat observations; never sent anywhere. Never pass an SSID or a raw address. |

### ConnectionStatus

Payload of connection://status and the value of connection.getStatus. Hosts replace their copy whole on every event. endpointRevision is present for host-selected endpoints.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `phase` | `phase` | `ConnectionPhase` | yes | Where the link supervisor is. |
| `quality` | `quality` | `ConnectionQuality` | no | Line quality; set only while online. |
| `protocol` | `protocol` | `String` | no | Transport of the current connection: quic or ws. |
| `endpointRevision` | `endpointRevision` | `UInt32` | no | Generation of the accepted host-selected address group. |
| `rttMs` | `rttMs` | `UInt32` | no | Latest heartbeat round trip (the handshake time before the first sample). |
| `attempt` | `attempt` | `UInt32` | yes | Which round of the current recovery this is; zero once online. |
| `nextRetryAt` | `nextRetryAt` | `Int64` | no | When the next round starts: Unix milliseconds on the device clock (not the server clock, not a delay). |
| `reason` | `reason` | `String` | no | actionRequired: kicked, expired, upgradeRequired or appUnavailable. switching: drain, manual or failure (an online link failed and a round started at once). reconnecting: transportUnavailable. serviceUnavailable (only when the server says so): overloaded or unavailable. |
| `developmentMode` | `developmentMode` | `Boolean` | yes | Endpoints come from development-mode configuration: the Kit shows its development badge in every phase. |

### ServerClockResponse

The core's estimate of how far the server clock is from this device's.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `offsetMs` | `offsetMs` | `Int64` | yes | Server clock minus device clock, in milliseconds; 0 until estimated. |
| `estimated` | `estimated` | `Boolean` | yes | Whether the offset rests on a server frame received this session. |

### DeviceConnectionQuality

A device link's measured quality.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `rttMs` | `rttMs` | `Int64` | yes | Round-trip time in milliseconds. |
| `packetLossRate` | `packetLossRate` | `Double` | yes | Packet loss rate, 0 to 1. |
| `lastMeasuredAt` | `lastMeasuredAt` | `Int64` | yes | When it was measured (ms). |
| `networkType` | `networkType` | `String` | yes | Network type the device reported. |
| `signalStrength` | `signalStrength` | `Int32` | yes | Signal strength the device reported. |

### DevicePresence

One online device of a user.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `deviceId` | `deviceId` | `String` | yes | Device id. |
| `platform` | `platform` | `String` | yes | Device platform. |
| `model` | `model` | `String` | yes | Device model. |
| `osVersion` | `osVersion` | `String` | yes | OS version. |
| `lastActiveTimeMs` | `lastActiveTimeMs` | `Int64` | yes | Last activity (ms). |
| `priority` | `priority` | `Int32` | yes | Device priority. |
| `tokenVersion` | `tokenVersion` | `Int64` | yes | Token version. |
| `connectionQuality` | `connectionQuality` | `DeviceConnectionQuality` | no | Link quality when measured. |
| `conversationId` | `conversationId` | `String` | yes | Conversation the device is in, when it reported one. |
| `gatewayId` | `gatewayId` | `String` | yes | Gateway holding the link. |
| `serverId` | `serverId` | `String` | yes | Server holding the link. |

### PresenceFreshness

The local checkpoint for a user's presence in the current account session.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `localVersion` | `localVersion` | `UInt64` | no | Local projection version, absent until a hint or snapshot has arrived. |
| `lastSyncedAt` | `lastSyncedAt` | `Int64` | no | Unix milliseconds at which a complete presence snapshot was applied. |
| `firstSyncComplete` | `firstSyncComplete` | `Boolean` | yes | Whether the current cache entry has a complete presence snapshot. |

### UserPresence

A user's presence as the core reads it.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `userId` | `userId` | `String` | yes | User id. |
| `isOnline` | `isOnline` | `Boolean` | yes | Whether any device is online. |
| `status` | `status` | `String` | yes | Status the user set (online, busy, away, offline, invisible). |
| `lastSeenMs` | `lastSeenMs` | `Int64` | yes | Last time seen (ms); 0 when never seen. |
| `devices` | `devices` | `DevicePresenceList` | yes | Online devices. |
| `display` | `display` | `PresenceDisplay` | no | Presence to show, projected by the core: busy or away while online with that status, otherwise online; offline when seen before; absent for a user never seen. |
| `freshness` | `freshness` | `PresenceFreshness` | yes | Freshness of the locally observed or fetched presence. |

### BatchGetUserPresenceResponse

Presence of the requested users, one entry per distinct requested id, in request order.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `presences` | `presences` | `UserPresenceList` | yes | One entry per requested user. |

## Lifecycle

Platform lifecycle signals.

### Enums

- `AppState`: Whether the app is in the foreground or the background. Values: `foreground`, `background`

### SetAppStateRequest

Foreground and background notification from the platform lifecycle.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `appState` | `appState` | `AppState` | yes | Current application state. |

## Diagnostics

Runtime diagnostics and observability models.

### SdkVersion

Response fields for SdkVersion.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `version` | `version` | `String` | yes |  |
| `runtime` | `runtime` | `String` | no |  |

### FfiContractVersion

Response fields for FfiContractVersion.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `version` | `version` | `String` | yes |  |

### DataRootResponse

Response fields for DataRootResponse.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `dataRoot` | `dataRoot` | `String` | yes |  |
| `developmentMode` | `developmentMode` | `Boolean` | no |  |
| `appId` | `appId` | `String` | no |  |

### RuntimeHealthResponse

Runtime health snapshot including metrics and event drop counters.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `metricsEnabled` | `metricsEnabled` | `Boolean` | yes | Whether SDK metrics collection is enabled for this session. |
| `state` | `state` | `String` | yes | Current SDK connection state. |
| `stateCode` | `stateCode` | `Int32` | yes | Numeric SDK state code used by lower-level FFI state calls. |
| `sessionGeneration` | `sessionGeneration` | `UInt64` | yes | Current SDK session generation. |
| `rawSubscriberDroppedTotal` | `rawSubscriberDroppedTotal` | `UInt64` | yes | Total raw subscriber events dropped because bounded queues were full. |
| `metricsJson` | `metricsJson` | `String` | yes | JSON string for the metrics snapshot containing counters, gauges, and histograms. |

## Conversations

Conversation models mirrored from flare-im-core-engine/src/domain/conversation/model/conversation.rs.

### Enums

- `DisplayNameKind`: Shape of a projected DisplayName. Values: `named`, `members`, `unnamed`

- `NameSource`: Where a named DisplayName came from; for tests and diagnostics, never rendered differently. Values: `alias`, `memberNickname`, `profile`, `snapshot`, `remark`, `name`

- `NameEntity`: What an unnamed DisplayName names; follows ConversationType (single chats and unknown types are a person). Values: `person`, `group`, `system`, `ai`, `customer`, `channel`, `broadcast`, `temp`

### UserRef

References a user by their opaque ID.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `userId` | `userId` | `String` | yes |  |

### ConversationMemberRequest

Identifies a member of a conversation in the active account's local projection.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes |  |
| `user` | `user` | `UserRef` | yes |  |

### ConversationMemberResponse

The locally projected participant, absent when the member is unknown to this account.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `member` | `member` | `ConversationParticipant` | no |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for this projection. |

### DisplayName

Final name of a person or conversation projected by core-sdk (title-and-name-projection). Tagged by kind: named {text, source}; members {names, total} for an unnamed group titled by up to three named members other than the current user (total counts every member, the current user included); unnamed {entity, idTail} where idTail is the last four characters of the id (empty when there is none). Hosts render it with the kit's flareDisplayNameText; an id is never a name.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `kind` | `kind` | `DisplayNameKind` | yes | named, members or unnamed. |
| `text` | `text` | `String` | no | The name; present when kind is named. |
| `source` | `source` | `NameSource` | no | Where the name came from; present when kind is named. |
| `names` | `names` | `StringList` | no | Up to three member names in server order; present when kind is members. |
| `total` | `total` | `UInt32` | no | Member count including the current user; present when kind is members. |
| `entity` | `entity` | `NameEntity` | no | What is unnamed; present when kind is unnamed. |
| `idTail` | `idTail` | `String` | no | Last four characters of the id, empty without an id; present when kind is unnamed. |

### ConversationUnreadState

Unread state of one conversation row, projected by the core.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `unreadCount` | `unreadCount` | `UInt32` | yes | Unread messages. |
| `mentionCount` | `mentionCount` | `UInt32` | yes | Unread mentions of the current user. |
| `mentionMe` | `mentionMe` | `Boolean` | yes | Someone mentioned the current user: the mentionMe flag or a mention count above zero. |
| `lastReadSeq` | `lastReadSeq` | `UInt64` | yes | Read position. |
| `maxSeq` | `maxSeq` | `UInt64` | yes | Latest conversation seq known locally. |
| `hasUnread` | `hasUnread` | `Boolean` | yes | unreadCount > 0. |
| `needsAttention` | `needsAttention` | `Boolean` | yes | Unread messages remain and one of them mentions the current user. |

### UpdateConversationDraftRequest

Typed request for updating the current user's synced conversation draft.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id whose draft is being updated. |
| `draft` | `draft` | `String` | no | Draft text. Omit or set null to clear the draft. |

### ConversationLookupResponse

Conversation lookup and its local checkpoint. An absent conversation leaves the checkpoint available.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversation` | `conversation` | `Conversation` | no |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for this projection. |

### ListConversationsResponse

Conversation list response.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversations` | `conversations` | `ConversationList` | yes | Returned conversations. |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for this projection. |

### ConversationTotalUnreadResponse

Core-owned unread total for the conversations tab badge.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `totalUnread` | `totalUnread` | `UInt64` | yes | Unread total across all conversations: archived ones count nothing, muted ones count only their mentions. |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for this projection. |

## Views

Core observable view models.

### OpenTimelineViewRequest

Request for opening an observable conversation timeline view.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id to observe. |
| `messageLimit` | `messageLimit` | `UInt32` | yes | Page size: rows in the initial window and in each older or newer page when a paging request does not give its own (core default 40, at most 100). |
| `anchor` | `anchor` | `TimelineAnchor` | no | Open around this message instead of at the latest messages; the window holds half a page on each side of it. |

### TimelineAnchor

The message a timeline view opens around (a search result, a quote, a pinned message).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messageId` | `messageId` | `String` | no | Server id or client id of the target. Its local seq is used when the message is stored locally. |
| `seq` | `seq` | `UInt64` | no | Conversation seq of the target, used when the message is not stored locally. When messageId is uncached and seq is omitted, the view opens at the latest window and locates the message once sync delivers it. |

### OpenConversationListViewRequest

Request for opening an observable conversation list view.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationLimit` | `conversationLimit` | `UInt32` | yes | Maximum conversations to include in the initial snapshot. |

### LoadOlderTimelineViewRequest

Request for extending an open timeline view with older messages.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | Timeline view id returned from openTimeline. |
| `messageLimit` | `messageLimit` | `UInt32` | yes | Maximum older messages to load in this page. |

### LoadNewerTimelineViewRequest

Request for extending a timeline view that is not attached to the latest with newer messages.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | Timeline view id returned from openTimeline. |
| `messageLimit` | `messageLimit` | `UInt32` | yes | Maximum newer messages to load in this page. |

### TimelineViewRequest

Request naming an open timeline view (jumpToLatestTimeline, timelineSnapshot).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | Timeline view id returned from openTimeline. |

### PrefetchGalleryRequest

Request for prefetchGallery: a gallery opened on, or paged to, a picture message of an open timeline view.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | Timeline view id returned from openTimeline that the gallery was opened from. |
| `messageId` | `messageId` | `String` | yes | Server or client id of the picture message the gallery shows; it must be a row of the view. |

### CloseViewRequest

Request for closing an observable view.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | View id returned from an open view call. |

### TimelineViewSnapshot

The window of a timeline view: rows in timeline order and where it stands.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversation` | `conversation` | `Conversation` | no | Conversation header. |
| `messages` | `messages` | `MessageList` | yes | Rows in timeline order (oldest first); pending rows trail when the window is attached to the latest. |
| `hasOlder` | `hasOlder` | `Boolean` | yes | More visible messages exist below the oldest row; answered by the proven seq ranges only. |
| `hasNewer` | `hasNewer` | `Boolean` | yes | More messages exist above the newest row; true exactly when attachedToLatest is false. |
| `attachedToLatest` | `attachedToLatest` | `Boolean` | yes | The newest row is the latest local message and live messages are appended. |
| `anchorKey` | `anchorKey` | `String` | no | Row key of the target when the view was opened around a message. |
| `freshness` | `freshness` | `TimelineFreshness` | no | Last completed synchronization checkpoint for the open timeline. |

### ViewSnapshot

Tagged snapshot emitted by core observable views.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewType` | `viewType` | `String` | yes | Snapshot tag: timeline or conversationList. |
| `data` | `data` | `JsonObject` | yes | Snapshot payload selected by viewType: TimelineViewSnapshot for timeline, HomeTimelineSnapshot for conversationList. |

### ViewOpenResponse

Response returned when opening an observable view and by timelineSnapshot.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | View id. |
| `revision` | `revision` | `UInt64` | yes | Revision of this snapshot; every later view.updated event for the view carries the next revision. |
| `snapshot` | `snapshot` | `ViewSnapshot` | yes | Snapshot of the view at that revision. |

### ViewDeltaOp

One operation in a conversation-list view delta.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `op` | `op` | `String` | yes | Delta operation: insert, update, remove, or move. |
| `key` | `key` | `String` | yes | Stable item key owned by core. |
| `index` | `index` | `UInt32` | yes | Target index after applying the operation. |
| `fromIndex` | `fromIndex` | `UInt32` | no | Previous index for move operations. |
| `item` | `item` | `JsonObject` | no | Inserted or updated item payload. |

### ViewDelta

Typed delta emitted by core observable views. A timeline delta works by the message timelineKey (canonical server identity for confirmed rows; ACK migrates the local row identity): remove the keys in remove, replace the rows in upsert in place, put prepend first and append last, reorder by every key when reorder is present, then take the three state fields and conversation. A conversation-list delta is the indexed ops list.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewType` | `viewType` | `String` | yes | Delta tag: timeline or conversationList. |
| `prepend` | `prepend` | `MessageList` | no | Timeline: older rows to put before the first row, in timeline order. |
| `append` | `append` | `MessageList` | no | Timeline: newer rows to put after the last row, in timeline order. |
| `upsert` | `upsert` | `MessageList` | no | Timeline: new content of rows already in the window, replaced in place by row key. |
| `remove` | `remove` | `StringList` | no | Timeline: row keys leaving the window. |
| `reorder` | `reorder` | `StringList` | no | Timeline: every row key in the new order; only when the order changed in a way the other steps cannot express. |
| `hasOlder` | `hasOlder` | `Boolean` | no | Timeline: whether more visible messages exist below the window. |
| `hasNewer` | `hasNewer` | `Boolean` | no | Timeline: whether more messages exist above the window. |
| `attachedToLatest` | `attachedToLatest` | `Boolean` | no | Timeline: whether the window is attached to the latest. |
| `conversation` | `conversation` | `Conversation` | no | Timeline: the conversation header, only when it changed. |
| `ops` | `ops` | `ViewDeltaOpList` | no | Conversation list: ordered indexed operations. |
| `totalUnread` | `totalUnread` | `UInt64` | no | Conversation list: latest total unread value. |
| `syncState` | `syncState` | `String` | no | Conversation list: latest sync state. |

### ViewUpdate

Observable view update event payload (view.updated). Every update a view publishes carries the next revision; a host that sees a revision that is not its applied revision plus 1 drops it when it is not newer, otherwise replaces its window with timelineSnapshot.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | Updated view id. |
| `revision` | `revision` | `UInt64` | yes | Revision this update brings the view to. |
| `kind` | `kind` | `String` | yes | Update kind: snapshot or delta. |
| `snapshot` | `snapshot` | `ViewSnapshot` | no | Whole view when kind is snapshot. |
| `delta` | `delta` | `ViewDelta` | no | View delta when kind is delta. |

### TimelineViewPageResponse

Response of loadOlderTimeline, loadNewerTimeline and jumpToLatestTimeline. The rows themselves arrive only through view.updated.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `viewId` | `viewId` | `String` | yes | Timeline view id. |
| `loadedCount` | `loadedCount` | `UInt32` | yes | Rows this call added to the window. |
| `revision` | `revision` | `UInt64` | yes | Revision that contains this page (0 when the view was already closed). |

### CloseViewResponse

Response returned when closing an observable view.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `closed` | `closed` | `Boolean` | yes | Whether a view registration was closed. |

## Sync

Explicit sync reconciliation models.

### ConversationHistoryBackfillRequest

Request to backfill one conversation's historical messages into the local store.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Stable conversation id. |
| `limit` | `limit` | `Int32` | no | Maximum messages per backfill page. |
| `maxPages` | `maxPages` | `UInt32` | no | Maximum historical pages to request for this call. |

### ConversationHistoryBackfillResponse

Result of direct local-store historical backfill for one conversation.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Stable conversation id. |
| `pagesLoaded` | `pagesLoaded` | `UInt32` | yes | Number of older pages that advanced the local oldest seq. |
| `oldestSeqBefore` | `oldestSeqBefore` | `UInt64` | yes | Oldest local conversation seq before backfill. |
| `oldestSeqAfter` | `oldestSeqAfter` | `UInt64` | yes | Oldest local conversation seq after backfill. |
| `hasMore` | `hasMore` | `Boolean` | yes | Whether the server reported more history remains. |
| `completed` | `completed` | `Boolean` | yes | True when this call reached the earliest visible history or the server reported no more pages. |

## Messages

Message models mirrored from flare-im-core-engine/src/domain/message/model/message.rs and src/domain/content/model/message_elem/.

### Enums

- `BodyLinkActivation`: Decision required before a message body link can be opened. Values: `direct`, `confirmHidden`, `confirmSuspicious`

- `MessageRetentionLifecycle`: Server retention lifecycle. Values: `unspecified`, `none`, `active`, `scheduled`, `expired`, `purged`

- `ContentVisibility`: Server projection of content availability. Values: `unspecified`, `available`, `hidden`, `redacted`, `purged`

- `SendConfirmationState`: Terminal outcome of a queued message. Values: `persisted`, `failed`

- `MessageSendStage`: Stage reached by an outbound message. Values: `queued`, `accepted`, `persisted`, `failed`

- `MessageContentType`: Decoded message content discriminator. Values: `text`, `image`, `video`, `audio`, `file`, `location`, `card`, `sticker`, `emoji`, `quote`, `link_card`, `forward`, `thread`, `app_card`, `rich_text`, `image_group`, `system`, `notification`, `custom`, `placeholder`

- `MessageReceiptStatus`: Receipt state the core SDK projects for a message: pending (built locally, not yet sending), sending (no server sequence yet, media uploading included), sent (the server has it), read (single chat: the peer read it; group: the read summary says all members read it), failed (retryable). There is no delivered state. Values: `pending`, `sending`, `sent`, `read`, `failed`

- `ForwardRefusalScope`: Whether Core refused some of the picked messages (the rest could go) or all of them. Values: `some`, `all`

### MessageRetentionState

Viewer-specific retention projection. All timestamps are Unix milliseconds.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `lifecycle` | `lifecycle` | `MessageRetentionLifecycle` | yes | Retention lifecycle. |
| `contentVisibility` | `contentVisibility` | `ContentVisibility` | yes | Visibility of the stored content. |
| `firstTriggeredAt` | `firstTriggeredAt` | `Int64` | no | Time of the first authorized open. |
| `expireAt` | `expireAt` | `Int64` | no | Server deadline. |
| `expiredAt` | `expiredAt` | `Int64` | no | Time of expiry. |
| `purgedAt` | `purgedAt` | `Int64` | no | Time of deletion. |

### OpenedMessage

Single-use result. Do not log, persist or cache the content.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `expired` | `expired` | `Boolean` | yes | No content may be displayed. |
| `text` | `text` | `String` | no | Text for the current viewer. |
| `imageBase64` | `imageBase64` | `String` | no | Inline JPEG or PNG bytes as standard base64. |
| `firstTriggeredAt` | `firstTriggeredAt` | `Int64` | no | First authorized open in Unix milliseconds. |
| `expireAt` | `expireAt` | `Int64` | no | Display deadline in Unix milliseconds. |
| `remainingMs` | `remainingMs` | `Int64` | yes | Remaining display time at delivery in milliseconds. |

### ReadReceiptMembersPage

One page of reader identifiers in ascending order, with availability and optional summary and cursor.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes |  |
| `serverMsgId` | `serverMsgId` | `String` | yes |  |
| `available` | `available` | `Boolean` | yes |  |
| `summary` | `summary` | `MessageReadSummary` | no |  |
| `userIds` | `userIds` | `StringList` | yes |  |
| `nextCursor` | `nextCursor` | `String` | no |  |
| `hasMore` | `hasMore` | `Boolean` | yes |  |

### MessageLookupResponse

A local message lookup and its checkpoint. Missing or ambiguous messages leave the checkpoint available.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `message` | `message` | `Message` | no |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for this projection. |

### MessageContent

Decoded content envelope. Type-specific payload lives in `data` until per-content models are generated.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `contentType` | `contentType` | `MessageContentType` | yes | Content discriminator. |
| `data` | `data` | `JsonObject` | yes | Content payload object. An image_group may have sparse thumbnails. Each entry has an imageIndex (zero-based in images) and a thumbnail with the picture metadata and its independent file id. |

### MessageReadSummary

Who read one of the viewer's own messages in a group, the sender excluded: total = readCount + unreadCount, always above 0.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `readCount` | `readCount` | `UInt32` | yes | Members who read the message. |
| `unreadCount` | `unreadCount` | `UInt32` | yes | Members who have not read it yet. |
| `total` | `total` | `UInt32` | yes | Members the message counts, the sender excluded. |

### MessageReceiptView

The receipt projection of a message, computed by the core SDK; kits draw it as is (no host mapping from status, isRead or localState). Incoming messages carry one too, kits show no receipt for them.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `status` | `status` | `MessageReceiptStatus` | yes | Receipt state. |
| `readSummary` | `readSummary` | `MessageReadSummary` | no | Only on the viewer's own messages in groups, once the core SDK has read it from Core for a message a view shows (and refreshed on read receipts); absent in single chats, in groups above the large-group threshold, and before it is known. Never a made-up number. |

### MessageKey



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes |  |
| `senderId` | `senderId` | `String` | yes |  |
| `clientMsgId` | `clientMsgId` | `String` | yes |  |

### ConfirmationRequest

Wait for the active sender's queued message with a bounded timeout in milliseconds.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes |  |
| `senderId` | `senderId` | `String` | yes |  |
| `clientMsgId` | `clientMsgId` | `String` | yes |  |
| `timeoutMs` | `timeoutMs` | `UInt64` | yes |  |

### SendConfirmation

Persisted carries the server ID and conversation sequence; failed carries the terminal reason. JavaScript adapters reject a sequence outside the safe integer range.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `state` | `state` | `SendConfirmationState` | yes |  |
| `serverId` | `serverId` | `String` | no |  |
| `conversationSeq` | `conversationSeq` | `UInt64` | no |  |
| `reason` | `reason` | `String` | no |  |

### BodyLinkTarget

A normalized HTTP(S) destination and its activation decision.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `url` | `url` | `String` | yes | Normalized HTTP or HTTPS destination. |
| `host` | `host` | `String` | yes | Normalized destination host for presentation. |
| `activation` | `activation` | `BodyLinkActivation` | yes | Core's decision on direct activation or confirmation. |

### BodyLinkRange

UTF-16 code units within the referenced text field.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `start` | `start` | `UInt32` | yes | Zero-based offset from the start of the text field. |
| `length` | `length` | `UInt32` | yes | Number of UTF-16 code units in the link span. |

### BodyLink

An actionable, display-only annotation of a timeline message body.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `path` | `path` | `String` | yes | JSON Pointer from the content payload (message.content on the wire, message.content.data in the SDK). At any docJson field, continue into the parsed RichDoc. The empty pointer identifies a root link card. |
| `range` | `range` | `BodyLinkRange` | no | Omitted for the entire RichDoc link node or link card. |
| `rawUrl` | `rawUrl` | `String` | yes | Complete source address on every span of a RichDoc link, before normalization. Use it for routing. |
| `target` | `target` | `BodyLinkTarget` | yes | Destination and activation decision for the annotated text or node. |

### CreateTextMessageRequest

Create a text message draft for a conversation.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `text` | `text` | `String` | yes | Text body. |
| `mentionUsers` | `mentionUsers` | `StringList` | no | User ids mentioned in the text body; Core resolves @userId spans into typed mentions. |
| `mentionAll` | `mentionAll` | `Boolean` | no | Whether the message mentions every member of the conversation. |

### SendMessageRequest

Send a fully built message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `message` | `message` | `Message` | yes | Message to send. |
| `expectedUserId` | `expectedUserId` | `String` | no | Optional active-user precondition; cannot override the authenticated sender. |

### SendErrorDetail

Structured rejection the server attached to a failed send ACK.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `code` | `code` | `Int32` | yes | Server error code. |
| `reason` | `reason` | `String` | yes | Machine-readable reason, e.g. a PreSend rejection code. |
| `message` | `message` | `String` | yes | Human-readable message. |
| `track` | `track` | `String` | yes | Trace id for support; may be empty. |

### SendMessageResponse

Send acknowledgement returned by core-sdk.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `ackId` | `ackId` | `String` | yes | ACK id assigned by the transport layer, if present. |
| `serverId` | `serverId` | `String` | yes | Server-assigned message id. |
| `clientMsgId` | `clientMsgId` | `String` | yes | Client message id acknowledged by the server. |
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `seq` | `seq` | `UInt64` | yes | Assigned conversation sequence. |
| `timestamp` | `timestamp` | `UInt64` | yes | Server send time in milliseconds. |
| `success` | `success` | `Boolean` | yes | Whether the SDK queued the message locally or the server accepted it. Check stage for persistence. |
| `stage` | `stage` | `MessageSendStage` | no | Queued locally, accepted by the server, persisted by the server, or failed. Older engines omit this field. |
| `errorCode` | `errorCode` | `Int32` | yes | Core ACK error code when success is false. |
| `errorMessage` | `errorMessage` | `String` | yes | Core ACK error message when success is false. |
| `errorDetail` | `errorDetail` | `SendErrorDetail` | no | The server's structured rejection when success is false; absent otherwise. |

### ListMessagesRequest

Page messages before a sequence in a conversation.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `beforeSeq` | `beforeSeq` | `UInt64` | yes | Fetch messages before this sequence; 0 means latest page. |
| `limit` | `limit` | `UInt32` | yes | Page size. |

### ListMessagesResponse

Message page response.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messages` | `messages` | `MessageList` | yes | Returned messages. |
| `freshness` | `freshness` | `TimelineFreshness` | yes | Last completed synchronization checkpoint for this projection. |

### MessageReadReceiptMembersRequest

One page of the members who read, or have not yet read, one of the viewer's own group messages (the read receipt sheet).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `payload` | `payload` | `JsonObject` | yes | {conversationId, serverMsgId, state: "read" \| "unread", cursor?, limit?}; limit 1..=200 (default 50), cursor the previous page's nextCursor (absent for the first page). |

### ForwardMessagesRequest

message.forward request.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `targetIds` | `targetIds` | `StringList` | yes | Conversations to forward to, in order. |
| `sourceMessageIds` | `sourceMessageIds` | `StringList` | yes | The picked messages (client or server ids), in the order they go out. |
| `merge` | `merge` | `Boolean` | no | One merged record per target; false (default) forwards one record per message. |
| `forwardTitle` | `forwardTitle` | `String` | no | Title of a merged record; empty lets the kit name it. |
| `deliveredKeys` | `deliveredKeys` | `StringList` | no | deliveredKeys of the previous answer for the same pick: those records are not sent again. |

### ForwardRefusal

Core refused the forward; nothing was sent.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `scope` | `scope` | `ForwardRefusalScope` | yes | some or all of the picked messages. |
| `messageIds` | `messageIds` | `StringList` | yes | The refused messages as Core names them (server id, else client id). |

### ForwardMessagesResponse

message.forward answer.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `failedTargetIds` | `failedTargetIds` | `StringList` | yes | Targets that did not get every record, in request order. |
| `deliveredKeys` | `deliveredKeys` | `StringList` | yes | Every record of this pick sent so far; pass back to retry. |
| `refusal` | `refusal` | `ForwardRefusal` | no | Set when Core refused some or all sources. |

### MessageActionAvailabilityRequest

message.action_availability request: the message plus the UI state Core cannot see.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messageId` | `messageId` | `String` | yes | Client or server message id. |
| `multiSelectMode` | `multiSelectMode` | `Boolean` | yes | The timeline is in multi-select mode. |
| `isPending` | `isPending` | `Boolean` | yes | The message is still waiting to be sent. |
| `isFailed` | `isFailed` | `Boolean` | yes | The send failed. |
| `isPinned` | `isPinned` | `Boolean` | yes | The message is pinned in its conversation. |
| `isConnected` | `isConnected` | `Boolean` | yes | The client is connected right now. |

### MessageActionAvailability

The actions a message offers right now; all false for an unknown message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `canReply` | `canReply` | `Boolean` | yes | Whether reply is offered. |
| `canForward` | `canForward` | `Boolean` | yes | Whether forward is offered. |
| `canCopy` | `canCopy` | `Boolean` | yes | Whether copy is offered. |
| `canEdit` | `canEdit` | `Boolean` | yes | Whether edit is offered. |
| `canDelete` | `canDelete` | `Boolean` | yes | Whether delete is offered. |
| `canRecall` | `canRecall` | `Boolean` | yes | Whether recall is offered. |
| `canPin` | `canPin` | `Boolean` | yes | Whether pin is offered. |
| `canUnpin` | `canUnpin` | `Boolean` | yes | Whether unpin is offered. |
| `canReact` | `canReact` | `Boolean` | yes | Whether react is offered. |
| `canMultiSelect` | `canMultiSelect` | `Boolean` | yes | Whether multiSelect is offered. |
| `canSave` | `canSave` | `Boolean` | yes | Whether save is offered. |
| `canResend` | `canResend` | `Boolean` | yes | Whether resend is offered. |

## MessageContentElems

Typed message content payloads mirrored from flare_im_core_protocol message_content.proto. Use these instead of ad-hoc JsonObject in adapters.

### MediaSourceInfo

Image/video/audio/file source descriptor (uuid, url, dimensions).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `uuid` | `uuid` | `String` | no | Stable media uuid. |
| `imageId` | `imageId` | `String` | no | Image id when applicable. |
| `url` | `url` | `String` | no | Resolved URL. |
| `mimeType` | `mimeType` | `String` | no | MIME type. |
| `size` | `size` | `UInt64` | no | Byte size. |
| `width` | `width` | `Int32` | no | Width in pixels. |
| `height` | `height` | `Int32` | no | Height in pixels. |
| `blurhash` | `blurhash` | `String` | no | Blurhash placeholder for image previews. |
| `durationMs` | `durationMs` | `Int32` | no | Duration for audio/video. |
| `localPath` | `localPath` | `String` | no | This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. |
| `placeholderDataUrl` | `placeholderDataUrl` | `String` | no | The picture's blurhash decoded by the core into a tiny data:image/bmp;base64 picture (16 px on the long edge, shaped like width x height): draw it stretched and smoothed until the picture loads. Written by the core when it reads a message; absent without a blurhash. Never sent or accepted on input. |

### TextContentPayload

Text message body.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `text` | `text` | `String` | yes | Plain text body. |

### ImageContentPayload

Image message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `imageId` | `imageId` | `String` | no | Uploaded image id. |
| `source` | `source` | `MediaSourceInfo` | no | Source descriptor. |
| `thumbnail` | `thumbnail` | `MediaSourceInfo` | no | Thumbnail descriptor. |
| `description` | `description` | `String` | no | Caption. |

### ImageGroupItem

One image inside an image group.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `source` | `source` | `MediaSource` | yes | Where the picture comes from; a local source is uploaded by message.send. |
| `url` | `url` | `String` | no | Resolved URL. |
| `title` | `title` | `String` | no | Item title. |
| `width` | `width` | `Int32` | no | Width. |
| `height` | `height` | `Int32` | no | Height. |

### ImageGroupContentPayload

Image group payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `images` | `images` | `ImageGroupItemList` | yes | Grouped images. |
| `title` | `title` | `String` | no | Group title. |

### VideoContentPayload

Video message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `videoId` | `videoId` | `String` | no | Uploaded video id. |
| `source` | `source` | `MediaSourceInfo` | no | Video source. |
| `cover` | `cover` | `MediaSourceInfo` | no | Cover image. |
| `description` | `description` | `String` | no | Caption. |
| `localPath` | `localPath` | `String` | no | This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. |

### AudioContentPayload

Audio message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `audioId` | `audioId` | `String` | no | Uploaded audio id. |
| `source` | `source` | `MediaSourceInfo` | no | Audio source. |
| `durationMs` | `durationMs` | `Int32` | no | Duration. |
| `localPath` | `localPath` | `String` | no | This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. |

### FileContentPayload

File message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `fileId` | `fileId` | `String` | no | Uploaded file id. |
| `name` | `name` | `String` | no | Display name. |
| `url` | `url` | `String` | no | Download URL. |
| `mimeType` | `mimeType` | `String` | no | MIME type. |
| `size` | `size` | `UInt64` | no | Byte size. |
| `localPath` | `localPath` | `String` | no | This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input. |

### EmojiContentPayload

Emoji message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `emoji` | `emoji` | `String` | yes | Emoji key or unicode. |

### StickerContentPayload

Sticker message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `stickerId` | `stickerId` | `String` | yes | Sticker id. |
| `packageId` | `packageId` | `String` | no | Sticker package id. |
| `url` | `url` | `String` | no | Sticker URL. |
| `width` | `width` | `Int32` | no | Width. |
| `height` | `height` | `Int32` | no | Height. |
| `format` | `format` | `String` | no | webp/gif/png. |

### ForwardSourceMessage

One source message inside a forward bundle.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `sourceMessageId` | `sourceMessageId` | `String` | yes | Original message id. |
| `sourceConversationId` | `sourceConversationId` | `String` | no | Original conversation id. |
| `sourceSenderId` | `sourceSenderId` | `String` | no | Original sender id. |
| `plainText` | `plainText` | `String` | no | Preview text. |

### AppCardActionPayload

An application-defined card action descriptor.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `id` | `id` | `String` | yes |  |
| `label` | `label` | `String` | yes |  |
| `actionType` | `actionType` | `String` | yes |  |
| `target` | `target` | `String` | yes |  |
| `attributes` | `attributes` | `StringMap` | yes |  |

### AppCardContentPayload

Application card envelope. Payload bytes and action descriptors are supplied by the owner of the card type.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `appId` | `appId` | `String` | yes |  |
| `cardType` | `cardType` | `String` | yes |  |
| `title` | `title` | `String` | yes |  |
| `subtitle` | `subtitle` | `String` | yes |  |
| `summary` | `summary` | `String` | yes |  |
| `thumbnailUrl` | `thumbnailUrl` | `String` | yes |  |
| `payloadSchema` | `payloadSchema` | `String` | yes |  |
| `payload` | `payload` | `UInt32List` | yes |  |
| `actions` | `actions` | `AppCardActionPayloadList` | yes |  |
| `attributes` | `attributes` | `StringMap` | yes |  |

### ForwardContentPayload

Forward message payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `merge` | `merge` | `Boolean` | no | Merge forwarded messages into one card. |
| `title` | `title` | `String` | no | Forward title. |
| `sourceMessages` | `sourceMessages` | `ForwardSourceMessageList` | yes | Forwarded sources. |

## MessageBuilder

Typed requests for messageBuilder quick-build APIs and catalog metadata.

### Enums

- `MessageBuildOp`: Dispatch op passed to flare_message_build_json. Values: `create_text`, `create_quote`, `create_thread_reply`, `create_forward`, `create_image`, `create_image_group`, `create_video`, `create_audio`, `create_file`, `create_emoji`, `create_location`, `create_sticker`, `create_link_card`, `create_card`, `create_rich_doc`, `create_system`, `create_notification`, `create_custom`, `create_placeholder`, `create_with_content`

### MessageBuildCatalogEntry

One supported quick-build operation exposed on MessageBuilderApi.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `op` | `op` | `MessageBuildOp` | yes | Build dispatch op. |
| `method` | `method` | `String` | yes | Facade method name, e.g. buildText. |
| `requestType` | `requestType` | `String` | yes | Typed request model name. |
| `contentType` | `contentType` | `MessageContentType` | yes | Decoded content discriminator. |
| `messageType` | `messageType` | `Int32` | yes | Core message type integer. |
| `summary` | `summary` | `String` | yes | Human-readable summary for UI/docs. |
| `stability` | `stability` | `String` | yes | stable \| beta \| experimental |

### ListMessageBuildCatalogResponse

Catalog of all supported message build operations.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `entries` | `entries` | `MessageBuildCatalogEntryList` | yes | Supported build operations. |

### BuildTypedMessageRequest

Generic typed build request used by composer helpers.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `op` | `op` | `MessageBuildOp` | yes | Build operation. |
| `data` | `data` | `JsonObject` | no | Operation-specific payload; prefer typed buildXxx requests. |

### BuildTextMessageRequest

Build a text message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `text` | `text` | `String` | yes | Text body. |
| `mentionUsers` | `mentionUsers` | `StringList` | no | User ids mentioned in the text body. The core builder resolves @userId spans into typed mentions. |
| `mentionAll` | `mentionAll` | `Boolean` | no | Whether the message mentions every member in the target conversation. |

### BuildQuoteMessageRequest

Build a quote/reply message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `quotedMessageId` | `quotedMessageId` | `String` | yes | Quoted message id. |
| `text` | `text` | `String` | yes | Reply text. |
| `quotedSenderId` | `quotedSenderId` | `String` | no | Quoted sender id. |
| `quotedTextPreview` | `quotedTextPreview` | `String` | no | Quoted preview text. |
| `quotedContent` | `quotedContent` | `MessageContent` | yes | Quoted message content element. |

### BuildThreadReplyMessageRequest

Build a thread reply message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `threadId` | `threadId` | `String` | yes | Thread root message id. |
| `text` | `text` | `String` | yes | Reply text. |

### BuildForwardMessageRequest

Build a forward message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `merge` | `merge` | `Boolean` | no | Merge into one card. |
| `title` | `title` | `String` | yes | Forward title. |
| `sourceMessages` | `sourceMessages` | `MessageList` | yes | Messages to forward. Full messages, not id stubs: the forward payload embeds the original content, so the core needs content/senderId/conversationId of each source. |

### BuildImageMessageRequest

Build an image message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `source` | `source` | `MediaSource` | yes | Where the image comes from; a local source is uploaded by message.send. |
| `payload` | `payload` | `ImageContentPayload` | no | Optional rich image payload for UI preview. |
| `sendOriginal` | `sendOriginal` | `Boolean` | no | Send the picture as it was picked (「原图」). Without it message.send uploads a JPEG thumbnail (long edge 800) and the picture compressed to a long edge of at most 2560, and fills width, height and blurhash. |

### BuildImageGroupMessageRequest

Build an image group message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `payload` | `payload` | `ImageGroupContentPayload` | yes | Image group payload. |
| `sendOriginal` | `sendOriginal` | `Boolean` | no | Keep the picked bytes for every local picture in this album. Defaults to false. On send, supported pictures get dimensions and a blurhash. Animations and undecodable files always keep their original bytes. |

### BuildVideoMessageRequest

Build a video message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `source` | `source` | `MediaSource` | yes | Where the video comes from; a local source is uploaded by message.send. |
| `payload` | `payload` | `VideoContentPayload` | no | Optional video payload. |

### BuildAudioMessageRequest

Build an audio message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `source` | `source` | `MediaSource` | yes | Where the audio or voice clip comes from; a local source is uploaded by message.send. |
| `payload` | `payload` | `AudioContentPayload` | no | Optional audio payload. |

### BuildFileMessageRequest

Build a file message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `source` | `source` | `MediaSource` | yes | Where the file comes from; a local source is uploaded by message.send. |
| `payload` | `payload` | `FileContentPayload` | no | Optional file payload. |

### BuildEmojiMessageRequest

Build an emoji message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `emoji` | `emoji` | `String` | yes | Emoji key. |

### BuildLocationMessageRequest

Build a location message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `latitude` | `latitude` | `Double` | yes | Latitude. |
| `longitude` | `longitude` | `Double` | yes | Longitude. |
| `title` | `title` | `String` | no | Place title. |
| `address` | `address` | `String` | no | Address. |

### BuildStickerMessageRequest

Build a sticker message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `stickerId` | `stickerId` | `String` | yes | Sticker id. |
| `packageId` | `packageId` | `String` | no | Sticker package id. |
| `payload` | `payload` | `StickerContentPayload` | no | Optional sticker payload. |

### BuildLinkCardMessageRequest

Build a link card message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `url` | `url` | `String` | yes | Link URL. |
| `title` | `title` | `String` | no | Card title. |
| `description` | `description` | `String` | no | Card description. |
| `thumbnailUrl` | `thumbnailUrl` | `String` | no | Thumbnail URL. |
| `siteName` | `siteName` | `String` | no | Site name. |

### BuildCardMessageRequest

Build a structured card message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `id` | `id` | `String` | yes | Card target id. |
| `cardType` | `cardType` | `String` | no | Card type key. |
| `title` | `title` | `String` | no | Display title. |
| `subtitle` | `subtitle` | `String` | no | Display subtitle. |
| `avatar` | `avatar` | `String` | no | Avatar URL or media id. |
| `attributes` | `attributes` | `StringMap` | no | Card attributes, the card elem's extra (CardContent.attributes), such as cardType and a shared person's referrerId. Blank keys are dropped. |

### BuildRichDocMessageRequest

Build a rich document message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `docJson` | `docJson` | `String` | yes | RichDoc JSON document. |
| `contentSchema` | `contentSchema` | `String` | yes | Content schema, normally rich_doc. |
| `plainText` | `plainText` | `String` | yes | Human-readable plain text. |
| `inputFormat` | `inputFormat` | `String` | no | Original source format when known. |
| `inputFormatVersion` | `inputFormatVersion` | `Int32` | no | Original source format version. |
| `sourcePayload` | `sourcePayload` | `StringMap` | no | Original source payload snapshot keyed by format. |
| `title` | `title` | `String` | no | Rich document title. |
| `searchText` | `searchText` | `String` | no | Search-indexable text. |
| `renderHintsJson` | `renderHintsJson` | `String` | no | Renderer hints JSON. |

### NormalizeRichDocFromMarkdownRequest

Normalize Markdown into RichDoc v2 JSON and derived fields.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `markdown` | `markdown` | `String` | yes | Markdown source. |

### NormalizeRichDocFromHtmlRequest

Normalize an HTML fragment into RichDoc v2 JSON and derived fields.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `html` | `html` | `String` | yes | HTML fragment source. |

### NormalizeRichDocFromDocJsonRequest

Validate editor-produced RichDoc v2 JSON and derive searchable/render fields.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `docJson` | `docJson` | `String` | yes | RichDoc v2 document JSON. |

### RichDocV2Normalized

Normalized RichDoc v2 payload aligned with core NormalizeOutput.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `docJson` | `docJson` | `String` | yes | Canonical RichDoc v2 JSON document. |
| `contentSchema` | `contentSchema` | `String` | yes | Content schema, normally rich_doc. |
| `version` | `version` | `UInt32` | yes | RichDoc schema version. |
| `plainText` | `plainText` | `String` | yes | Human-readable plain text extracted from the document. |
| `searchText` | `searchText` | `String` | yes | Search-indexable text extracted from the document. |
| `renderHints` | `renderHints` | `JsonObject` | yes | Renderer hint object derived by core. |
| `inputFormat` | `inputFormat` | `String` | no | Original source format when known. |
| `sourcePayload` | `sourcePayload` | `JsonObject` | no | Original source payload snapshot keyed by format. |

### BuildSystemMessageRequest

Build a system message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `eventKind` | `eventKind` | `String` | yes | System event kind. |
| `body` | `body` | `String` | yes | System event body. |

### BuildNotificationMessageRequest

Build a notification message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `title` | `title` | `String` | yes | Notification title. |
| `body` | `body` | `String` | yes | Notification body. |

### BuildCustomMessageRequest

Build a custom extension message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `type` | `type` | `String` | yes | Extension type key. |

### BuildPlaceholderMessageRequest

Build a placeholder message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `reason` | `reason` | `String` | yes | Placeholder reason. |

### BuildWithContentMessageRequest

Build from an existing MessageContent envelope.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Target conversation id. |
| `content` | `content` | `MessageContent` | yes | Decoded content envelope. |

## Events

Typed SDK event and notification models for cross-platform subscriptions.

### Enums

- `SdkEventKind`: Top-level event domain. Values: `lifecycle`, `connection`, `message`, `notification`, `conversation`, `sync`, `extension`, `extension_event`, `presence`, `media`, `plugin`, `view`

- `LifecycleEventName`: Client SDK lifecycle notification name. Values: `initializing`, `initialized`, `init_failed`, `login_succeeded`, `login_failed`, `logged_out`, `disposed`

- `ConnectionEventName`: Connection event name: the one status event, the coarse sync state hint, and the server clock estimate (a ServerClockResponse, sent when first estimated or changed by a second or more). Values: `status`, `sync_state_changed`, `server_clock`

- `MessageEventName`: Message event notification name. Values: `received`, `received_batch`, `send_ack`, `send_failed`, `recalled`, `typing`, `typing_aggregate`, `edited`, `reaction_changed`, `deleted`, `read_receipt`, `burn_scheduled`, `burned`, `hard_deleted`, `pinned`, `unpinned`, `marked`, `unmarked`, `retention_scheduled`, `retention_expired`, `retention_purged`, `presence_changed`, `custom`, `plugin_state_changed`, `read_summaries_changed`

- `ConversationEventName`: Conversation event notification name. Values: `synced`, `created`, `updated`, `unread_count_changed`, `deleted`

- `SyncEventName`: Sync orchestration event notification name. Values: `state_changed`, `started`, `finished`, `failed`, `progress`, `task_completed`, `resync_needed`, `readiness`

- `ProgressEventName`: Progress notification name. Values: `sync_progress`, `upload_progress`, `download_progress`

- `NotificationEventName`: Notification event name. Values: `received`, `present`, `clear`, `badge`, `settings_updated`

- `PluginEventName`: Plugin event notification name. Values: `realtime`, `catalog_changed`, `capability_request`, `bundle_event`

- `MessageSendFailureKind`: What a failed send means for the sender, classified by the core from the error code. Values: `notConnected`, `rejected`, `unknown`

### SdkErrorPayload

Stable error payload used by lifecycle and async notification failures.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `code` | `code` | `String` | yes | Stable machine-readable error code. |
| `machineReason` | `machineReason` | `String` | no | Server's typed reason (ErrorDetail.reason, e.g. a PreSend rejection code); empty or absent for local failures. |
| `message` | `message` | `String` | yes | Human-readable error message. |
| `operation` | `operation` | `String` | no | Operation that failed. |
| `retryable` | `retryable` | `Boolean` | no | Whether retrying may succeed. |
| `details` | `details` | `StringMap` | yes | Opaque diagnostic details. |
| `kind` | `kind` | `MessageSendFailureKind` | no | Send failures only (message.send_failed): notConnected (nothing reached the server, safe to send again once connected), unknown (the server may have it; confirm through sync first), rejected (refused by the server or a local check). The kit picks the words. |

### SdkEventEnvelope

Common event envelope emitted by every platform SDK event stream.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `eventId` | `eventId` | `String` | yes | Unique event id generated by the SDK adapter. |
| `kind` | `kind` | `SdkEventKind` | yes | Top-level event domain. |
| `name` | `name` | `String` | yes | Domain-specific event name. |
| `occurredAt` | `occurredAt` | `UInt64` | yes | Event time in milliseconds. |
| `traceId` | `traceId` | `String` | no | Trace id for diagnostics when available. |
| `payload` | `payload` | `JsonObject` | yes | Raw event payload for forward-compatible consumers. |

### LifecycleEvent

Lifecycle notification. Method return values remain the primary success/failure contract.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `name` | `name` | `LifecycleEventName` | yes | Lifecycle event name. |
| `operation` | `operation` | `String` | yes | Operation associated with this lifecycle event. |
| `userId` | `userId` | `String` | no | Current user id when known. |
| `sessionId` | `sessionId` | `String` | no | SDK session id when available. |
| `error` | `error` | `SdkErrorPayload` | no | Failure details for *_failed events. |

### ConnectionSyncStateEvent

Payload of the coarse sync state hint (connection.sync_state_changed). Connection status itself arrives as ConnectionStatus.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `state` | `state` | `String` | yes | The core sync state name. |

### MessageReceivedEvent

Single message received notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `message` | `message` | `Message` | yes | Received message. |

### MessageReceivedBatchEvent

Batch message received notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messages` | `messages` | `MessageList` | yes | Received messages. |

### NotificationReceivedEvent

A message for the notification surface (notification.received).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `message` | `message` | `Message` | yes | The message to notify about. |

### MessageSendAckEvent

Message send acknowledgement notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `ack` | `ack` | `SendMessageResponse` | yes | Send acknowledgement. |

### MessageSendFailedEvent

Message send failure notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `clientMsgId` | `clientMsgId` | `String` | yes | Client message id that failed. |
| `reason` | `reason` | `String` | yes | Failure reason text for people; use error.code and error.machineReason to act on it. |
| `error` | `error` | `SdkErrorPayload` | no | Structured failure: code, machineReason (ErrorDetail.reason when the server rejected), message, operation, retryable, details. |

### MessageMutationEvent

Message mutation notification for recall, edit, delete, pin, mark, burn and plugin card state events.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `name` | `name` | `MessageEventName` | yes | Mutation event name. |
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `messageId` | `messageId` | `String` | no | Client or server message id. |
| `serverMsgId` | `serverMsgId` | `String` | no | Server message id. |
| `userId` | `userId` | `String` | no | User associated with the mutation. |
| `reason` | `reason` | `String` | no | Mutation reason when available. |
| `version` | `version` | `UInt64` | no | Plugin state version written to the message (plugin_state_changed only). |

### TypingEvent

Typing/input-state notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `userId` | `userId` | `String` | yes | Typing user id. |
| `typing` | `typing` | `Boolean` | yes | Whether user is typing. |

### TypingAggregateEvent

Aggregated typing/input-state notification for large conversations.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `typingUserIds` | `typingUserIds` | `StringList` | yes | Users currently typing in the aggregation window. |
| `typingCount` | `typingCount` | `UInt32` | yes | Number of users currently typing in the aggregation window. |

### ReadReceiptEvent

Read receipt notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `userId` | `userId` | `String` | yes | Reader user id. |
| `readSeq` | `readSeq` | `UInt64` | yes | Read sequence. |

### ReactionChangedEvent

Message reaction changed notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation id. |
| `serverMsgId` | `serverMsgId` | `String` | yes | Server message id. |
| `userId` | `userId` | `String` | yes | User who changed the reaction. |
| `emoji` | `emoji` | `String` | yes | Reaction emoji. |
| `action` | `action` | `Int32` | yes | Reaction action integer from core. |

### ConversationEvent

Conversation notification payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `name` | `name` | `ConversationEventName` | yes | Conversation event name. |
| `conversationId` | `conversationId` | `String` | no | Affected conversation id. |
| `conversationIds` | `conversationIds` | `StringList` | yes | Affected conversation ids for sync events. |
| `unreadCount` | `unreadCount` | `UInt32` | no | Unread count for unread-count changes. |

### PresenceChangedEvent

Presence notification payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | no | Conversation id when presence is scoped to a conversation. |
| `userId` | `userId` | `String` | yes | User id. |
| `status` | `status` | `String` | yes | Presence status. |
| `display` | `display` | `PresenceDisplay` | no | Presence to show for the status, projected by the core with the presence.get rule: offline for offline or invisible, busy or away for that status, otherwise online. |
| `extra` | `extra` | `StringMap` | yes | Opaque presence details. |

### MessageCustomEvent

A custom domain event in a conversation (message.custom).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation the event belongs to. |
| `namespace` | `namespace` | `String` | yes | Business namespace of the event. |
| `name` | `name` | `String` | yes | Event name inside the namespace. |
| `version` | `version` | `String` | no | Event version tag; absent when the sender gave none. |
| `payload` | `payload` | `String` | yes | Event payload bytes, base64 (standard alphabet, padded). |
| `attributes` | `attributes` | `StringMap` | yes | String attributes the sender attached. |

### ReadSummariesChangedEvent

Read summaries of your own messages in a group changed (message.read_summaries_changed).

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `conversationId` | `conversationId` | `String` | yes | Conversation of the messages. |
| `messageIds` | `messageIds` | `StringList` | yes | Server ids of the messages whose summary changed. |

### ProgressEvent

Generic sync, upload or download progress notification.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `name` | `name` | `ProgressEventName` | yes | Progress event name. |
| `operation` | `operation` | `String` | yes | Operation being tracked. |
| `current` | `current` | `UInt64` | yes | Current progress units. |
| `total` | `total` | `UInt64` | yes | Total progress units. |
| `taskId` | `taskId` | `String` | no | Task identifier when available. |
| `detail` | `detail` | `String` | no | Human-readable progress detail. |

### SyncEvent

Sync orchestration notification payload.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `name` | `name` | `SyncEventName` | yes | Sync event name. |
| `runId` | `runId` | `String` | no | Stable sync run id used to correlate readiness, progress, and completion. |
| `trigger` | `trigger` | `String` | no | Sync trigger. |
| `scope` | `scope` | `String` | no | Sync scope. |
| `visibility` | `visibility` | `String` | no | Sync visibility policy. |
| `reason` | `reason` | `String` | no | Sync reason for diagnostics and startup wait reports. |
| `phase` | `phase` | `String` | no | Sync phase. |
| `task` | `task` | `String` | no | Sync task name. |
| `stage` | `stage` | `String` | no | Readiness stage for sync.readiness events. |
| `progress` | `progress` | `UInt32` | no | Progress percentage from 0 to 100. |
| `error` | `error` | `SdkErrorPayload` | no | Failure details for failed sync events. |
| `droppedEvents` | `droppedEvents` | `UInt64` | no | Events dropped before this resync_needed. |

### PluginRealtimeEvent

A plugin realtime packet (im.realtime.deliver). Online only, at most once, never stored; the SDK drops expired packets and payloads that are not JSON objects.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `pluginId` | `pluginId` | `String` | yes | Delivering plugin id, e.g. plugin.call. |
| `packetType` | `packetType` | `String` | yes | Plugin packet type, e.g. call.snapshot. |
| `conversationId` | `conversationId` | `String` | yes | Conversation the plugin delivered to. |
| `payload` | `payload` | `JsonObject` | yes | Plugin-defined JSON object payload. |
| `deliveryId` | `deliveryId` | `String` | yes | Core delivery id of this packet. |
| `expiresAtMs` | `expiresAtMs` | `UInt64` | yes | Wall-clock milliseconds after which the packet is stale. |

### PluginCatalogChangedEvent

The app's plugin catalog changed; the SDK has already invalidated its plugin catalog.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `version` | `version` | `String` | yes | Plugin authorization projection version Core announced. |

### PluginCapabilityRequestEvent

The engine asks the host to do its part of a plugin host capability; answer requests with completePluginCapabilityRequest. Notices do not take replies.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `requestId` | `requestId` | `UInt64` | yes | Pass it back with the result. |
| `method` | `method` | `String` | yes | consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate, restoreSession, openFlow, or the closeFlow notice. |
| `request` | `request` | `JsonObject` | yes | consent: {pluginId, pluginVersion, capability, params?}; captureDocument: {pluginId, side, accept, maxBytes}; pickFile: {pluginId, capability, accept, maxBytes}; scanCode: {pluginId}; locateOnce: {pluginId, precision}; collectSealed: {pluginId, kind, prompt}; viewProtected: {pluginId, fileId}; reauthenticate: {pluginId, action, challengeOperation, completeOperation, expectedRevision, purpose, challenge}; restoreSession: {pluginId, userId}, answer {restored: true} after restoring the same account or {cancelled: true}; openFlow: {flowId, pluginId, page, arguments: {flowId, input}, locale, conversationId: string or null, parentFlowId: string or null}; closeFlow (never answered): {flowId}. |

### PluginBundleEvent

Something for an open web bundle page.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `sessionId` | `sessionId` | `String` | yes | The page's session (pluginBundleOpen). |
| `envelope` | `envelope` | `String` | no | A bridge event to post to the page as it is: catalog.changed, entity.state, lifecycle.revoked. |
| `close` | `close` | `String` | no | Close the page: withdrawn, suspended, disabled, replaced, evicted or signedOut. |

### ExtensionEvent

An event an extension published on the core event stream (extension.event): an extension pack, a host runtime or the engine itself. Delivered in the order the core published it; an event whose payload is not a JSON object does not reach this listener. Route by source, then eventType.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `source` | `source` | `String` | yes | The publisher's namespace, e.g. update or im. |
| `eventType` | `eventType` | `String` | yes | The publisher's event type, e.g. update.state. |
| `payload` | `payload` | `JsonObject` | yes | Publisher-defined JSON object payload. |

## Notification

Account notification settings reads and projection notifications.

### NotificationSettingsRead

Local notification settings and their completed checkpoint.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `value` | `value` | `UserNotificationSettings` | no |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes |  |

### NotificationAlertPreferencesRead

Local alert preferences and their completed checkpoint.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `value` | `value` | `NotificationAlertPreferences` | no |  |
| `freshness` | `freshness` | `TimelineFreshness` | yes |  |

### NotificationSettingsUpdatedEvent

The active account's notification settings projection is available or advanced.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `settingsVersion` | `settingsVersion` | `UInt64` | yes |  |

## PluginUi

Data-only plugin UI evaluation, authoritative types and bounds live in flare-im-plugin-protocol/ui.rs.

### PluginUiEvaluationRequest



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `payload` | `payload` | `JsonObject` | yes | Typed UI evaluation envelope defined by the shared UI protocol. presentPluginMessage, invokePluginAction and pluginDetail accept an optional messageId (server id or clientMsgId) of the message the card belongs to: the card resolves over the shared and local state layers stored on that message, and invoke stores a successful operation's data.sharedState and data.messageState on it. invokePluginAction also takes formValues, selection and locale, the app language that a refusal worded by the card or form comes back in; pluginDetail also takes cursor and previous for the next page of a paged detail, and refresh with previous to re-read a shown sheet keeping the pages it had loaded. pluginPage takes {pluginId, page, platform, conversationId?, locale?, arguments?, flowId?, filters?, cursor?, previous?, refresh?}; conversationId is host route context outside the business arguments and source DTO. Page results and page navigation host results retain this reserved top-level conversationId. invokePluginAction takes page {pluginId, page}, the same top-level conversationId, data and row {key, input} instead of message for a page action. For a page retry or acknowledgement, preserve the rendered data.journal.commandId when sending data back to Core. For a flow entry, pass the host event flowId back with page reads and actions. Plugin data, arguments, filters and row input never select the invocation conversation; Core revalidates current membership. pluginFileUpload carries {page:{pluginId,page},inputId,platform,locale?,conversationId?,arguments?,data?,formValues?,fileName,contentType,bytes:[0..255],commandId}; one completed private file reference {fileId} is returned. File inputs declare exact accept MIME types, maxBytes<=5242880 and same-plugin upload prepare/complete/purpose. showWhen:{field,anyOf:[strings]} reads an earlier unconditional Select in the same collected action scope. Hidden inputs are not required or forwarded, conditional inputs do not fall back to defaults on submission, and hosts invalidate every dependent value/upload on any controller value change. |

### PluginCapabilityCompletion

The host's answer to a plugin.capability_request event.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `requestId` | `requestId` | `UInt64` | yes | The event's requestId. |
| `result` | `result` | `JsonObject` | no | consent: {decision: once, always or deny} (only always is kept); captureDocument and pickFile: {file: {fileName, contentType, bytes: [0..255]}} (a document photo compressed, without EXIF); locateOnce: {location: {latitude, longitude, accuracyM?}}; collectSealed: {secret: string}; viewProtected: {opened: true}; reauthenticate: {completion: JsonObject}, the input for the approved completion operation. openFlow: {cancelled: true} when the viewer closes the modal, or {unavailable: true} when the host cannot open it. Keep the request pending while the entry page is open. Do not answer closeFlow notices. Other requests may instead be {cancelled: true} (the viewer backed out) or {unavailable: true} (the host could not); absent counts as unavailable. |

### PluginProtectedFileReadRequest



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `requestId` | `requestId` | `UInt64` | yes |  |

### PluginProtectedFile



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `contentType` | `contentType` | `String` | yes |  |
| `bytes` | `bytes` | `UInt32List` | yes | Each byte is 0–255. Maximum 4 MiB. Keep only in memory. |

### PluginHostProfile

The plugin UI a host can draw.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `platform` | `platform` | `String` | yes | web, tauri, android, ios, flutter or harmonyos. |
| `kitVocabulary` | `kitVocabulary` | `JsonObject` | yes | The kit's PLUGIN_UI_VOCABULARY. |
| `nativeAllowlist` | `nativeAllowlist` | `StringList` | no | Native capabilities this host grants plugin actions. |
| `sealedKinds` | `sealedKinds` | `StringList` | no | Supported sealed panel kinds: pin and password. Defaults to empty. |
| `protectedViewer` | `protectedViewer` | `Boolean` | no | The host can open protected materials in its native viewer. Defaults to false. |
| `flowModalStack` | `flowModalStack` | `Boolean` | no | The host handles openFlow and closeFlow and preserves the modal stack. Defaults to false. |
| `bundleRuntime` | `bundleRuntime` | `JsonObject` | no | {bridge, engine, engineMajor} when the host can open web bundles. |

## PluginCommand

Durable idempotent plugin intent; Rust PluginCommand and strict request parsers own semantics.

### PluginCommandRequest



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `payload` | `payload` | `JsonObject` | yes | prepare: slot + command; pending: slot; submit/acknowledge: slot + commandId. Scope is inferred from the active SDK session. |

## Media

Typed optional publication intent for existing media upload request options; mirrored from Engine UploadOptions/UploadPurpose. Request envelopes remain compatible JSON objects.

### Enums

- `MediaUploadPurpose`: General is a private attachment. Avatar explicitly publishes a validated image. Image stores a validated private image outside attachment retention, accessible to the owner and explicitly authorized image resolvers. Values: `general`, `avatar`, `image`

- `AttachmentSource`: How the host obtained a candidate. Values: `paste`, `drop`, `selection`

- `AttachmentMessageKind`: The media kind of a standalone attachment. Values: `video`, `file`

- `MediaSaveKind`: What one media save plan item is. Values: `image`, `video`, `audio`, `file`

- `MediaSourceKind`: How a media source names its file: an id already on the media service (uploaded, never uploaded again) or a local source that message.send uploads first (path, uri, blob). Values: `uploaded`, `path`, `uri`, `blob`

### MediaUploadResponse

Server-assigned media identifier, original metadata and optional public access URLs.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `fileId` | `fileId` | `String` | yes |  |
| `fileName` | `fileName` | `String` | yes |  |
| `mimeType` | `mimeType` | `String` | yes |  |
| `size` | `size` | `Int64` | yes |  |
| `url` | `url` | `String` | no |  |
| `cdnUrl` | `cdnUrl` | `String` | no |  |

### DeleteMediaFileResponse

Response fields for DeleteMediaFileResponse.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `deleted` | `deleted` | `Boolean` | yes |  |

### MediaAccessUrl

Response fields for MediaAccessUrl.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `url` | `url` | `String` | yes |  |
| `cdnUrl` | `cdnUrl` | `String` | no |  |

### MediaResolvedAccess

Local cache location or a short-lived remote access URL.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `source` | `source` | `String` | yes |  |
| `localPath` | `localPath` | `String` | no |  |
| `remote` | `remote` | `MediaAccessUrl` | no |  |

### MediaCacheEntry

File cached on this device. Paths and updates are local to the active account.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `fileId` | `fileId` | `String` | yes |  |
| `localPath` | `localPath` | `String` | yes |  |
| `mimeType` | `mimeType` | `String` | yes |  |
| `sizeBytes` | `sizeBytes` | `Int64` | yes |  |
| `updatedAtMs` | `updatedAtMs` | `Int64` | yes |  |

### WatchMediaCacheRequest

Local observation of one stable same-origin public cache URL. Registers before reading the initial snapshot; does not fetch. Keep the subscription ID and revision on this account session only.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `url` | `url` | `String` | yes | Stable same-origin public media URL to observe in the local cache. |

### WaitMediaCacheCommitRequest

Wait for a strictly higher local commit revision. Re-reads the registered key only. A null snapshot means no newer revision arrived in 15 seconds; continue with the same afterRevision. Commits can coalesce.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `subscriptionId` | `subscriptionId` | `String` | yes | Watch subscription identifier returned by watchCache. |
| `afterRevision` | `afterRevision` | `String` | yes | Decimal u64 string of the last observed revision. |

### CloseMediaCacheWatchRequest

Release the watch on the same SDK handle and account session. Returns true on removal, false for an unknown or already closed ID.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `subscriptionId` | `subscriptionId` | `String` | yes | Watch subscription identifier to release. |

### MediaCacheWatchSnapshot

One account session's local media key at a monotonic commit revision. sessionGeneration and revision are decimal u64 strings. A null entry means no indexed file currently survives.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `subscriptionId` | `subscriptionId` | `String` | yes | Watch subscription identifier. |
| `sessionGeneration` | `sessionGeneration` | `String` | yes | Decimal u64 string identifying the owning account session generation. |
| `mediaKey` | `mediaKey` | `String` | yes | Normalized local media cache key. |
| `revision` | `revision` | `String` | yes | Monotonic decimal u64 commit revision for this watch. |
| `entry` | `entry` | `MediaCacheEntry` | no | Current surviving local cache entry, or null if absent. |

### MediaCacheCommitWait

The latest snapshot above the requested revision, or null on wait timeout.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `snapshot` | `snapshot` | `MediaCacheWatchSnapshot` | no | Updated watch snapshot when a newer commit landed, or null on timeout. |

### CloseMediaCacheWatchResponse

Whether this call removed the subscription.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `closed` | `closed` | `Boolean` | yes | True when the subscription was active and removed. |

### MediaCacheStats

Local cache inventory, including the effective capacity limit in bytes.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `effectiveRoot` | `effectiveRoot` | `String` | yes |  |
| `defaultRoot` | `defaultRoot` | `String` | yes |  |
| `maxBytes` | `maxBytes` | `UInt64` | yes |  |
| `maxBytesIsDefault` | `maxBytesIsDefault` | `Boolean` | yes |  |
| `totalBytes` | `totalBytes` | `Int64` | yes |  |
| `entryCount` | `entryCount` | `Int64` | yes |  |
| `cacheApiAvailable` | `cacheApiAvailable` | `Boolean` | no |  |

### UserDownloadSubfolderResponse

Response fields for UserDownloadSubfolderResponse.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `subfolder` | `subfolder` | `String` | yes |  |

### UserDownloadSavedPathResponse

Response fields for UserDownloadSavedPathResponse.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `directory` | `directory` | `String` | no |  |
| `fileName` | `fileName` | `String` | no |  |
| `savedVia` | `savedVia` | `String` | no |  |
| `verified` | `verified` | `Boolean` | no |  |
| `path` | `path` | `String` | no |  |

### UserDownloadDirectory

Response fields for UserDownloadDirectory.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `managedByBrowser` | `managedByBrowser` | `Boolean` | no |  |
| `supportsPicker` | `supportsPicker` | `Boolean` | no |  |
| `directory` | `directory` | `String` | yes |  |
| `defaultDirectory` | `defaultDirectory` | `String` | yes |  |
| `customDirectory` | `customDirectory` | `String` | no |  |
| `isCustom` | `isCustom` | `Boolean` | yes |  |
| `subfolder` | `subfolder` | `String` | yes |  |

### UserFileDownloadResult

Response fields for UserFileDownloadResult.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `savedVia` | `savedVia` | `String` | no |  |
| `path` | `path` | `String` | yes |  |
| `directory` | `directory` | `String` | yes |  |
| `fileName` | `fileName` | `String` | yes |  |
| `sizeBytes` | `sizeBytes` | `UInt64` | yes |  |
| `fromCache` | `fromCache` | `Boolean` | yes |  |
| `downloadKey` | `downloadKey` | `String` | yes |  |

### MediaUploadRecoveryRequest



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `sourceKind` | `sourceKind` | `String` | yes |  |

### MediaUploadRecovery



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `sameSession` | `sameSession` | `Boolean` | yes |  |
| `afterRestart` | `afterRestart` | `Boolean` | yes |  |
| `requiresSourceReselection` | `requiresSourceReselection` | `Boolean` | yes |  |

### MediaTransferRequest



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `transferId` | `transferId` | `String` | yes |  |

### MediaTransferCancellation



| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `cancelled` | `cancelled` | `Boolean` | yes |  |

### MediaUploadOptions

Optional upload options. Omitted chunkSize defaults to 256 KiB; omitted purpose defaults to general. options may contain purpose alone. No arbitrary Public access flag exists.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `transferId` | `transferId` | `String` | no |  |
| `chunkSize` | `chunkSize` | `UInt32` | no | Optional positive part size, in bytes; absent preserves the existing default. |
| `purpose` | `purpose` | `MediaUploadPurpose` | no | Only avatar publishes a stable public URL. For private image use the returned fileId. |

### AttachmentCandidate

One attachment in paste, drop or picker order.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `name` | `name` | `String` | yes | File name with no directory components. |
| `mimeType` | `mimeType` | `String` | no | Declared MIME; omitted, null and empty mean unknown. |
| `sizeBytes` | `sizeBytes` | `UInt64` | yes | Source size as a nonnegative safe JSON integer. |
| `headerBase64` | `headerBase64` | `String` | yes | Leading bytes only, as standard padded base64. Include enough of the prefix to reach the image dimensions, up to 1 MiB. |
| `source` | `source` | `AttachmentSource` | yes | The host entry point that supplied the candidate. |

### PlanAttachmentsRequest

Attachment planning input.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `candidates` | `candidates` | `AttachmentCandidateList` | yes | Empty returns empty groups. Positions from the tenth onwards are rejected. |

### AttachmentPlanMessage

One standalone video or file.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `index` | `index` | `UInt32` | yes | Zero-based candidate position. |
| `kind` | `kind` | `AttachmentMessageKind` | yes | Whether to send the item as a video or a file. |

### AttachmentRejection

An attachment omitted from the plan.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `index` | `index` | `UInt32` | yes | Zero-based candidate position. |
| `reasonCode` | `reasonCode` | `String` | yes | Stable code: flare.media.attachment_too_large, flare.media.attachment_too_many_pixels, flare.media.attachment_type_unsupported, flare.media.attachment_count_exceeded, flare.media.attachment_empty, flare.media.attachment_name_invalid, or flare.media.attachment_name_duplicate. |
| `limit` | `limit` | `UInt32` | no | Maximum bytes, pixels or candidate count, in the unit implied by reasonCode. |

### AttachmentPlan

Validation and grouping for one preview.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `album` | `album` | `UInt32List` | yes | Zero-based image positions in input order. |
| `messages` | `messages` | `AttachmentPlanMessageList` | yes | Standalone items in input order. |
| `rejected` | `rejected` | `AttachmentRejectionList` | yes | Rejections in input order. |

### CopyableImageRequest

Selects one image from a locally visible message.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messageId` | `messageId` | `String` | yes | Nonempty client or server ID, up to 128 UTF-8 bytes. |
| `imageIndex` | `imageIndex` | `UInt32` | no | Zero-based album index; defaults to the first image. |
| `quoted` | `quoted` | `Boolean` | no | Defaults to false. When true, selects the quoted snapshot of a quote. |

### CopyableImageResponse

One prepared PNG.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `pngBase64` | `pngBase64` | `String` | yes | Standard padded base64 encoding of a PNG. For animated GIF the PNG is its first frame. |
| `width` | `width` | `UInt32` | yes | PNG width in pixels. |
| `height` | `height` | `UInt32` | yes | PNG height in pixels. |

### SaveMessageMediaRequest

media.save_message_media request.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messageId` | `messageId` | `String` | yes | The message (client or server id) whose media is saved. |
| `imageIndex` | `imageIndex` | `UInt32` | no | The picture of an album to save, by position; omitted saves every picture. |
| `targetDirectory` | `targetDirectory` | `String` | no | For saveMessageMedia only: an existing absolute writable native directory, fixed for this call. Omit to use the user's download location and record the saved path. |

### MediaSavePlanItem

One file a save to device takes: native hosts get it saved by media.save_message_media, the browser downloads url (or the address fileId resolves to) itself.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `fileId` | `fileId` | `String` | no | The stored file; when present the address is not used. |
| `url` | `url` | `String` | no | A checked http(s) address, for media with no stored file. |
| `fileName` | `fileName` | `String` | yes | The name to save under: IMG_/VID_/AUD_ plus yyyyMMdd_HHmmss, or the sender's file name without folders. |
| `downloadKey` | `downloadKey` | `String` | yes | The key the save is recorded under: fileId, else url. |
| `kind` | `kind` | `MediaSaveKind` | yes | Picture, video, voice message or file. |

### MediaSavePlanResponse

media.save_plan answer.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `items` | `items` | `MediaSavePlanItemList` | yes | In message order; empty when the message carries nothing to save. |

### SavedMediaFile

Where one saved file landed.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `path` | `path` | `String` | yes | The saved file (absolute path). |
| `directory` | `directory` | `String` | yes | The folder it is in. |
| `fileName` | `fileName` | `String` | yes | The name it was saved under (a number is added when the name was taken). |
| `sizeBytes` | `sizeBytes` | `UInt64` | yes | Size of the saved file. |
| `fromCache` | `fromCache` | `Boolean` | yes | Copied from the local media cache instead of downloaded. |
| `downloadKey` | `downloadKey` | `String` | yes | The transfer key. Saves to the user's download location also record the saved path under this key. |

### SaveMessageMediaResponse

media.save_message_media answer.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `saved` | `saved` | `SavedMediaFileList` | yes | One entry per saved file, in message order. |

### MediaSavedKeyRequest

media.saved_key request.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `messageId` | `messageId` | `String` | yes | The message (client or server id). |

### MediaSavedKeyResponse

media.saved_key answer.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `downloadKey` | `downloadKey` | `String` | no | The key the message's saved copy is found by; absent for an album, a voice message or a message without media. |

### MediaSource

Where the media of an outgoing message comes from. uploaded: the media service file id. path: a local file path (Unix, Windows or UNC). uri: a platform URI (file://, content://, ph://, assets-library://, rnfs://, wxfile://, uni://, asset://). blob: a browser blob: URL or a data:<mime>;name=<encoded name>;size=<bytes>;base64,... URL. Core never guesses the kind from the text.

| Field | Wire name | Type | Required | Description |
|-------|-----------|------|----------|-------------|
| `kind` | `kind` | `MediaSourceKind` | yes | Which kind of string value is. |
| `value` | `value` | `String` | yes | The uploaded id, path, URI or URL. |
