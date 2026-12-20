# Generated Contract Index

> Generated from split sdk-spec files

- API version: `9.0.0`
- FFI contract: `flare-im-core-ffi/v9`
- Core source: `../flare-im-core-engine`

## Modules

| Module | Facade | Methods |
|--------|--------|---------|
| `session` | `client` | `create`, `init`, `uninit`, `login`, `prepare`, `connect`, `updateAccessToken`, `setConnectTokenRefresher`, `completeConnectTokenRefresh`, `setHeartbeatNatTimeout`, `heartbeatEffectiveInterval`, `logout`, `dispose`, `hardReset`, `currentUserId`, `isConnected`, `sessionActive`, `updatePushToken`, `clearPushToken`, `setPushPermission`, `reconcilePush`, `pushStatus`, `handleRemoteMessage`, `resolveNotificationTap` |
| `connection` | `client.connection` | `getStatus`, `reconnectNow`, `replaceEndpoints`, `setProtocolMode`, `disconnect`, `getServerClock`, `notifyNetworkChange` |
| `lifecycle` | `client.lifecycle` | `setAppState`, `wake`, `reportReachFacts` |
| `conversations` | `client.conversations` | `listConversations`, `listConversationsByQuery`, `listConversationsIncludingArchived`, `getConversation`, `getConversationMember`, `getOrCreateConversation`, `getOrCreateGroupConversationByUserIds`, `getMultipleConversations`, `listConversationsPaginated`, `listRawConversations`, `getTotalUnread`, `bootstrapHomeTimeline`, `openConversationTimeline`, `markConversationRead`, `setConversationPinned`, `setConversationMuted`, `setConversationNotifyAll`, `setConversationArchived`, `markConversationUnread`, `deleteConversation`, `updateConversationDraft`, `clearLocalChatHistory`, `clearChatHistoryForSelf` |
| `message_builder` | `client.messageBuilder` | `listSupportedBuildOperations`, `normalizeRichDocFromMarkdown`, `normalizeRichDocFromHtml`, `normalizeRichDocFromDocJson`, `buildAudio`, `buildCard`, `buildCustom`, `buildEmoji`, `buildFile`, `buildForward`, `buildImage`, `buildImageGroup`, `buildLinkCard`, `buildLocation`, `buildNotification`, `buildPlaceholder`, `buildQuote`, `buildRichDoc`, `buildSticker`, `buildSystem`, `buildText`, `buildThreadReply`, `buildVideo`, `buildWithContent` |
| `messages` | `client.messages` | `createTextMessage`, `dispatchMessage`, `sendMessageNoOss`, `sendMessage`, `listMessages`, `recallMessage`, `editTextByMessageId`, `deleteMessage`, `deleteMessageForSelf`, `deleteMessageForEveryone`, `markMessageReadAndBurn`, `addReaction`, `removeReaction`, `pinMessage`, `unpinMessage`, `pinMessageById`, `unpinMessageById`, `markMessage`, `markMessageWithColor`, `unmarkMessage`, `markMessageById`, `unmarkMessageById`, `getMessage`, `getMessageByKey`, `awaitMessageConfirmation`, `getRawMessage`, `searchMessagesByQuery`, `readReceiptMembers`, `forwardMessages`, `editRichDocByMessageId`, `setTyping`, `actionAvailability` |
| `sync` | `client.sync` | `syncConversationSummaries`, `syncConversationSummariesWithVersions`, `bootstrapStartupHome`, `backfillConversationHistory`, `syncConversation`, `syncMessages` |
| `user` | `client.user` | `upsertUserProfiles` |
| `presence` | `client.presence` | `getUserPresence`, `batchGetUserPresence`, `subscribeUserPresence` |
| `media` | `client.media` | `uploadFile`, `uploadImage`, `uploadVideo`, `uploadBytes`, `deleteFile`, `getMediaUrl`, `resolveAttachment`, `getTempDownloadUrl`, `resolveMediaAccess`, `cacheRemoteMedia`, `watchCache`, `waitCacheCommit`, `closeCacheWatch`, `getMediaCacheStats`, `setMediaCacheMaxBytes`, `setMediaCacheRoot`, `clearMediaCache`, `getUserDownloadSubfolder`, `setUserDownloadSubfolder`, `getUserDownloadSavedPath`, `deleteUserDownloadRecord`, `getUserDownloadDirectory`, `setUserDownloadDirectory`, `downloadToUserDirectory`, `planAttachments`, `copyableImage`, `savePlan`, `saveMessageMedia`, `savedKey`, `uploadRecovery`, `cancelUpload`, `cancelTransfer`, `cancelUserFileDownload`, `downloadFileToDownloads` |
| `capabilities` | `client.capabilities` | `preparePluginCommand`, `pendingPluginCommand`, `reconcilePluginCommand`, `submitPluginCommand`, `acknowledgePluginCommand`, `invokePluginAction`, `presentPluginMessage`, `pluginUiAction`, `resolvePluginMessage`, `pluginUiCatalog`, `pluginComposerActions`, `pluginDetail`, `pluginPage`, `pluginFileUpload`, `pluginCapabilityInvoke`, `pluginCapabilityConsents`, `revokePluginCapabilityConsent`, `pluginBundleOpen`, `pluginBundleBridge`, `pluginBundleHostResult`, `pluginBundleHostEvent`, `pluginBundleClose`, `pluginBundlePrefetch`, `pluginFileSessionOpen`, `pluginFileAction`, `pluginFilePicked`, `pluginFileSend`, `pluginFileSessionClose`, `pluginBundleOpenRequest`, `pluginBundleFellBack`, `pluginBundlePrefetchWhenIdle`, `pluginCapabilityRequests`, `completePluginCapabilityRequest`, `readPluginProtectedFile`, `pluginAccountEntries`, `pluginScanHandlers`, `invalidatePluginCatalog`, `setPluginHostProfile`, `listCapabilities`, `dispatchCapability` |
| `views` | `client.views` | `openTimeline`, `loadOlderTimeline`, `loadNewerTimeline`, `jumpToLatestTimeline`, `timelineSnapshot`, `prefetchGallery`, `openConversationList`, `close` |
| `events` | `client.events` | `subscribeEvents`, `subscribeEventsBatch`, `unsubscribe`, `unsubscribeAll` |
| `diagnostics` | `client.diagnostics` | `getSdkVersion`, `getFfiContractVersion`, `getDataRoot`, `getRuntimeHealth`, `diagnoseReach` |
| `notification` | `client.notification` | `setFocus`, `getSettings`, `updateSettings`, `getAlertPreferences`, `changeAlertPreferences`, `setBackgroundPresenter`, `setBadgeContribution`, `setSnapshotDirectory`, `backgroundRefresh` |

## Platforms

| Key | Package | Status | Async model |
|-----|---------|--------|-------------|
| `dart` | `packages/flare-core-flutter-sdk` | `contract-synced` | Future + Stream |
| `android` | `packages/flare-core-android-sdk` | `contract-synced` | suspend + Flow |
| `ios` | `packages/flare-core-apple-sdk` | `contract-synced` | async/await + AsyncStream |
| `arkts` | `packages/flare-core-harmony-arkts-sdk` | `contract-synced` | Promise + typed event emitter |
| `cangjie` | `packages/flare-core-harmony-cangjie-sdk` | `contract-synced` | native async result |
| `typescript` | `packages/flare-core-typescript-sdk` | `contract-synced` | Promise + event subscription |
| `web` | `packages/flare-core-typescript-sdk` | `contract-synced` | Promise + event subscription |
| `react-native` | `packages/flare-core-typescript-sdk` | `contract-synced` | Promise + native event emitter |
| `uni-app` | `packages/flare-core-typescript-sdk` | `contract-synced` | Promise + event subscription |
| `tauri` | `packages/flare-core-typescript-sdk` | `contract-synced` | Promise + event subscription |
