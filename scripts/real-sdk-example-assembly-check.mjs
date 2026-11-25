import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const contracts = [
  ["../flare-im-core-examples/shared/vue-reference/ReferenceApp.vue", ["provideFlareSdk", "createAppMediaResolver"]],
  ["../flare-im-core-examples/shared/vue-reference/workbench/app/sdk/flareSdkContext.ts", ["createProductionAppClient", "createClient: createProductionAppClient"]],
  ["../flare-im-core-examples/shared/vue-reference/workbench/composables/useFlareCoreClient.ts", ["options.createClient()", "subscribeEvents", "client.messages.sendMessage"]],
  ["../flare-im-core-examples/shared/vue-reference/router.ts", ["FlareWorkbenchLayout", "FlareChatWorkspace", "resumeSavedSession"]],
  ["../flare-im-core-examples/apps/flare-core-web-app/src/integration/referenceRuntime.ts", ["WebFlareImClient", "WebProductionBridge", "createWasmRuntime"]],
  // P0-2 moved the Tauri media picker onto the platform adapter, and
  // ../flare-im-core-examples/apps/flare-core-tauri-app/tests/transport-selector.test.mjs now asserts the
  // runtime does NOT mention configureAppMediaPathPicker — this contract required
  // the very thing that test forbids, so the pair was unsatisfiable. The uni-app
  // runtime still uses configureAppMediaPathPicker; Tauri wires the adapter.
  ["../flare-im-core-examples/apps/flare-core-tauri-app/src/integration/referenceRuntime.ts", ["FlareCoreSdk.createClient", "createTauriPlatformAdapter", "setUnreadCount"]],
  ["../flare-im-core-examples/apps/flare-core-flutter-app/lib/interface/shell/workbench_shell.dart", ["FlareIMAppKit"]],
  ["../flare-im-core-examples/apps/flare-core-flutter-app/lib/infrastructure/sdk/flare_core_sdk_wrapper.dart", ["FlareCoreFlutter.createClient", "sendMessage"]],
  ["../flare-im-core-examples/apps/flare-core-android-app/app/src/main/kotlin/com/flare/im/core/app/features/shell/FlareApp.kt", ["IMAppKit"]],
  ["../flare-im-core-examples/apps/flare-core-android-app/app/src/main/kotlin/com/flare/im/core/app/core/session/AppSession.kt", ["FlareImClient", "sdk.connect", "subscribeEvents"]],
  ["../flare-im-core-examples/apps/flare-core-ios-app/Sources/FlareImCoreApp/Features/Shell/RootWorkbenchView.swift", ["IMAppKitView"]],
  ["../flare-im-core-examples/apps/flare-core-ios-app/Sources/FlareImCoreApp/Core/Session/AppSession.swift", ["FlareImClientProtocol", "client.connect", "installEventSubscriptions"]],
];

const focusedReferenceSurfaces = [
  ["../flare-im-core-examples/shared/vue-reference/ReferenceApp.vue", [/id:\s*"contacts"/, /id:\s*"groups"/, /Flare(?:Contact|Friend|Group|Relation)/]],
  ["../flare-im-core-examples/apps/flare-core-web-app/src/router.ts", [/contacts/, /groups/]],
  ["../flare-im-core-examples/apps/flare-core-tauri-app/src/router.ts", [/contacts/, /groups/]],
  ["../flare-im-core-examples/apps/flare-core-flutter-app/lib/interface/shell/workbench_shell.dart", [/id:\s*'contacts'/, /id:\s*'groups'/]],
  ["../flare-im-core-examples/apps/flare-core-flutter-app/lib/interface/router/app_router.dart", [/path:\s*'\/contacts'/, /path:\s*'\/groups'/]],
  ["../flare-im-core-examples/apps/flare-core-android-app/app/src/main/kotlin/com/flare/im/core/app/features/shell/FlareApp.kt", [/FlareApplicationNavigationItem\("contacts"/, /FlareApplicationNavigationItem\("groups"/]],
  ["../flare-im-core-examples/apps/flare-core-ios-app/Sources/FlareImCoreApp/Features/Shell/RootWorkbenchView.swift", [/\.init\(id:\s*"contacts"/, /\.init\(id:\s*"groups"/]],
];

for (const [relative, symbols] of contracts) {
  const absolute = path.join(root, relative);
  if (!fs.existsSync(absolute)) {
    failures.push(`${relative}: assembly file is missing`);
    continue;
  }
  const source = fs.readFileSync(absolute, "utf8");
  for (const symbol of symbols) {
    if (!source.includes(symbol)) failures.push(`${relative}: missing assembly contract ${symbol}`);
  }
}

for (const [relative, patterns] of focusedReferenceSurfaces) {
  const source = fs.readFileSync(path.join(root, relative), "utf8");
  for (const pattern of patterns) {
    if (pattern.test(source)) {
      failures.push(`${relative}: reference apps focus on conversations/messages and must not expose contact, group-directory, or relationship navigation`);
    }
  }
}

if (failures.length) {
  console.error(`real-sdk-example-assembly-check failed:\n${failures.map((item) => `- ${item}`).join("\n")}`);
  process.exit(1);
}

console.log("real-sdk-example-assembly-check passed");
