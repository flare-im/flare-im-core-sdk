// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/bridge_contract';
import type { NotificationApi } from '../../api/modules/notification';
import { BackgroundRefreshRequest, BackgroundRefreshResult, NotificationAlertPreferences, NotificationAlertPreferencesRead, NotificationAlertSaveResult, NotificationSettingsRead, SetBackgroundPresenterRequest, SetBadgeContributionRequest, SetNotificationFocusRequest, SetNotificationSnapshotDirectoryRequest, UpdateUserNotificationSettingsRequest, UserNotificationSettings } from '../../model';
import { invokeBool, invokeConversation, invokeConversationTimelineSnapshot, invokeHomeTimelineSnapshot, invokeList, invokeListConversations, invokeListMessages, invokeMap, invokeMessage, invokeSendAck, invokeVoid, sdkErrorPayloadFromError, withoutNullFields } from '../codec/nativeInvoke';
import { backgroundRefreshRequestToMap, conversationFromJson, listConversationsResponseFromJson, listMessagesResponseFromJson, listOfMaps, messageFromJson, notificationAlertPreferencesReadFromJson, notificationAlertPreferencesToMap, notificationSettingsReadFromJson, sendAckFromJson, sendMessageRequestToMap, setBackgroundPresenterRequestToMap, setBadgeContributionRequestToMap, setNotificationFocusRequestToMap, setNotificationSnapshotDirectoryRequestToMap, updateUserNotificationSettingsRequestToMap } from '../codec/wireCodec';

export class DefaultNotificationApi implements NotificationApi {
  constructor(private readonly bridge: NativeBridge) {}

  async setFocus(request: SetNotificationFocusRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.notificationSetFocus, setNotificationFocusRequestToMap(request));
  }

  async getSettings(): Promise<NotificationSettingsRead> {
    const raw = await invokeMap(this.bridge, NativeCallMap.notificationGetSettings);
    return notificationSettingsReadFromJson(raw);
  }

  async updateSettings(request: UpdateUserNotificationSettingsRequest): Promise<UserNotificationSettings> {
    return await invokeMap(this.bridge, NativeCallMap.notificationUpdateSettings, updateUserNotificationSettingsRequestToMap(request)) as unknown as UserNotificationSettings;
  }

  async getAlertPreferences(): Promise<NotificationAlertPreferencesRead> {
    const raw = await invokeMap(this.bridge, NativeCallMap.notificationAlertPreferences);
    return notificationAlertPreferencesReadFromJson(raw);
  }

  async changeAlertPreferences(request: NotificationAlertPreferences): Promise<NotificationAlertSaveResult> {
    return await invokeMap(this.bridge, NativeCallMap.notificationChangeAlertPreferences, notificationAlertPreferencesToMap(request)) as unknown as NotificationAlertSaveResult;
  }

  async setBackgroundPresenter(request: SetBackgroundPresenterRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.notificationSetBackgroundPresenter, setBackgroundPresenterRequestToMap(request));
  }

  async setBadgeContribution(request: SetBadgeContributionRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.notificationSetBadgeContribution, setBadgeContributionRequestToMap(request));
  }

  async setSnapshotDirectory(request: SetNotificationSnapshotDirectoryRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.notificationSetSnapshotDirectory, setNotificationSnapshotDirectoryRequestToMap(request));
  }

  async backgroundRefresh(request: BackgroundRefreshRequest): Promise<BackgroundRefreshResult> {
    return await invokeMap(this.bridge, NativeCallMap.notificationBackgroundRefresh, backgroundRefreshRequestToMap(request)) as unknown as BackgroundRefreshResult;
  }
}
