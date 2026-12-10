/**
 * GENERATED. Do not edit by hand.
 *
 * Module API: `capabilities` — Capability discovery and optional plugin dispatch through capability dispatch ops.
 */
import type { PluginCapabilityCompletion, PluginCommandRequest, PluginHostProfile, PluginProtectedFile, PluginProtectedFileReadRequest, PluginUiEvaluationRequest } from '../../model';
import type { DispatchCapabilityRequest, DispatchCapabilityResponse, JsonObject, ListCapabilitiesRequest, ListCapabilitiesResponse } from '../types';

/** Capability discovery and optional plugin dispatch through capability dispatch ops. */
export interface CapabilitiesApi {
  /** preparePluginCommand maps to `flare_capability_dispatch_json`, dispatch op `prepare_plugin_command`. Operation: `capability.prepare_plugin_command`. */
  preparePluginCommand(request: PluginCommandRequest): Promise<JsonObject>;
  /** pendingPluginCommand maps to `flare_capability_dispatch_json`, dispatch op `pending_plugin_command`. Operation: `capability.pending_plugin_command`. */
  pendingPluginCommand(request: PluginCommandRequest): Promise<JsonObject>;
  /** reconcilePluginCommand maps to `flare_capability_dispatch_json`, dispatch op `reconcile_plugin_command`. Operation: `capability.reconcile_plugin_command`. */
  reconcilePluginCommand(request: PluginCommandRequest): Promise<JsonObject>;
  /** submitPluginCommand maps to `flare_capability_dispatch_json`, dispatch op `submit_plugin_command`. Operation: `capability.submit_plugin_command`. */
  submitPluginCommand(request: PluginCommandRequest): Promise<JsonObject>;
  /** acknowledgePluginCommand maps to `flare_capability_dispatch_json`, dispatch op `acknowledge_plugin_command`. Operation: `capability.acknowledge_plugin_command`. */
  acknowledgePluginCommand(request: PluginCommandRequest): Promise<JsonObject>;
  /** invokePluginAction maps to `flare_capability_dispatch_json`, dispatch op `plugin_ui_invoke`. Operation: `capability.plugin_ui_invoke`. */
  invokePluginAction(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** presentPluginMessage maps to `flare_capability_dispatch_json`, dispatch op `plugin_ui_present`. Operation: `capability.plugin_ui_present`. */
  presentPluginMessage(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginUiAction maps to `flare_capability_dispatch_json`, dispatch op `plugin_ui_action`. Operation: `capability.plugin_ui_action`. */
  pluginUiAction(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** resolvePluginMessage maps to `flare_capability_dispatch_json`, dispatch op `plugin_ui_resolve`. Operation: `capability.plugin_ui_resolve`. */
  resolvePluginMessage(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginUiCatalog maps to `flare_capability_dispatch_json`, dispatch op `plugin_ui_catalog`. Operation: `capability.plugin_ui_catalog`. */
  pluginUiCatalog(request: ListCapabilitiesRequest): Promise<JsonObject>;
  /** pluginComposerActions maps to `flare_capability_dispatch_json`, dispatch op `plugin_composer_actions`. Operation: `capability.plugin_composer_actions`. */
  pluginComposerActions(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginDetail maps to `flare_capability_dispatch_json`, dispatch op `plugin_detail`. Operation: `capability.plugin_detail`. */
  pluginDetail(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginPage maps to `flare_capability_dispatch_json`, dispatch op `plugin_page`. Operation: `capability.plugin_page`. */
  pluginPage(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginFileUpload maps to `flare_capability_dispatch_json`, dispatch op `plugin_file_upload`. Operation: `capability.plugin_file_upload`. */
  pluginFileUpload(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginCapabilityInvoke maps to `flare_capability_dispatch_json`, dispatch op `plugin_capability_invoke`. Operation: `capability.plugin_capability_invoke`. */
  pluginCapabilityInvoke(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginCapabilityConsents maps to `flare_capability_dispatch_json`, dispatch op `plugin_capability_consents`. Operation: `capability.plugin_capability_consents`. */
  pluginCapabilityConsents(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** revokePluginCapabilityConsent maps to `flare_capability_dispatch_json`, dispatch op `plugin_capability_consent_revoke`. Operation: `capability.plugin_capability_consent_revoke`. */
  revokePluginCapabilityConsent(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleOpen maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_open`. Operation: `capability.plugin_bundle_open`. */
  pluginBundleOpen(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleBridge maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_bridge`. Operation: `capability.plugin_bundle_bridge`. */
  pluginBundleBridge(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleHostResult maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_host_result`. Operation: `capability.plugin_bundle_host_result`. */
  pluginBundleHostResult(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleHostEvent maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_host_event`. Operation: `capability.plugin_bundle_host_event`. */
  pluginBundleHostEvent(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleClose maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_close`. Operation: `capability.plugin_bundle_close`. */
  pluginBundleClose(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundlePrefetch maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_prefetch`. Operation: `capability.plugin_bundle_prefetch`. */
  pluginBundlePrefetch(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginFileSessionOpen maps to `flare_capability_dispatch_json`, dispatch op `plugin_file_session_open`. Operation: `capability.plugin_file_session_open`. */
  pluginFileSessionOpen(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginFileAction maps to `flare_capability_dispatch_json`, dispatch op `plugin_file_action`. Operation: `capability.plugin_file_action`. */
  pluginFileAction(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginFilePicked maps to `flare_capability_dispatch_json`, dispatch op `plugin_file_picked`. Operation: `capability.plugin_file_picked`. */
  pluginFilePicked(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginFileSend maps to `flare_capability_dispatch_json`, dispatch op `plugin_file_send`. Operation: `capability.plugin_file_send`. */
  pluginFileSend(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginFileSessionClose maps to `flare_capability_dispatch_json`, dispatch op `plugin_file_session_close`. Operation: `capability.plugin_file_session_close`. */
  pluginFileSessionClose(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleOpenRequest maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_open_request`. Operation: `capability.plugin_bundle_open_request`. */
  pluginBundleOpenRequest(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundleFellBack maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_fell_back`. Operation: `capability.plugin_bundle_fell_back`. */
  pluginBundleFellBack(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginBundlePrefetchWhenIdle maps to `flare_capability_dispatch_json`, dispatch op `plugin_bundle_prefetch_when_idle`. Operation: `capability.plugin_bundle_prefetch_when_idle`. */
  pluginBundlePrefetchWhenIdle(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginCapabilityRequests maps to `flare_capability_dispatch_json`, dispatch op `plugin_capability_requests`. Operation: `capability.plugin_capability_requests`. */
  pluginCapabilityRequests(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** completePluginCapabilityRequest maps to `flare_sdk_invoke_json`. Operation: `plugin.capability_complete`. */
  completePluginCapabilityRequest(request: PluginCapabilityCompletion): Promise<void>;
  /** readPluginProtectedFile maps to `flare_sdk_invoke_json`. Operation: `plugin.protected_file_read`. */
  readPluginProtectedFile(request: PluginProtectedFileReadRequest): Promise<PluginProtectedFile>;
  /** pluginAccountEntries maps to `flare_capability_dispatch_json`, dispatch op `plugin_account_entries`. Operation: `capability.plugin_account_entries`. */
  pluginAccountEntries(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** pluginScanHandlers maps to `flare_capability_dispatch_json`, dispatch op `plugin_scan_handlers`. Operation: `capability.plugin_scan_handlers`. */
  pluginScanHandlers(request: PluginUiEvaluationRequest): Promise<JsonObject>;
  /** invalidatePluginCatalog maps to `flare_capability_dispatch_json`, dispatch op `plugin_catalog_invalidate`. Operation: `capability.plugin_catalog_invalidate`. */
  invalidatePluginCatalog(request: ListCapabilitiesRequest): Promise<void>;
  /** setPluginHostProfile maps to `flare_sdk_invoke_json`. Operation: `plugin.set_host_profile`. */
  setPluginHostProfile(request: PluginHostProfile): Promise<void>;
  /** listCapabilities maps to `flare_capability_dispatch_json`, dispatch op `capability_list`. Operation: `capability.list`. */
  listCapabilities(request: ListCapabilitiesRequest): Promise<ListCapabilitiesResponse>;
  /** dispatchCapability maps to `flare_capability_dispatch_json`, dispatch op `capability_dispatch`. Operation: `capability.dispatch`. */
  dispatchCapability(request: DispatchCapabilityRequest): Promise<DispatchCapabilityResponse>;
}
