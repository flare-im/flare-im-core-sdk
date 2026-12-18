// Real browser regression against the core-owned, compiled WASM package.
// Run after `cargo xtask build wasm`: node scripts/check-wasm-session-recovery.mjs
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";

const require = createRequire(new URL("../../flare-im-core-examples/apps/flare-core-web-app/package.json", import.meta.url));
const { chromium } = require("@playwright/test");
const pkg = new URL("../../flare-im-core-engine/bindings/wasm/pkg/", import.meta.url);
const server = createServer(async (req, res) => {
  const filename = req.url === "/runtime.js" ? "flare_im_core_sdk.js"
    : req.url === "/flare_im_core_sdk_bg.wasm" ? "flare_im_core_sdk_bg.wasm"
    : /^\/snippets\/(?:[\w-]+\/)+[\w-]+\.m?js$/.test(req.url ?? "") ? req.url.slice(1) : null;
  if (!filename) { res.end("<!doctype html><title>WASM recovery regression</title>"); return; }
  try {
    res.setHeader("Content-Type", filename.endsWith(".wasm") ? "application/wasm" : "text/javascript");
    res.end(await readFile(new URL(filename, pkg)));
  } catch (error) { res.statusCode = 500; res.end(String(error)); }
});
await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.FLARE_PLAYWRIGHT_CHROMIUM });
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.address().port}`);
  const result = await Promise.race([
    page.evaluate(async () => {
      const mod = await import("/runtime.js");
      await mod.default();
      const a = mod.createWasmRuntime();
      const b = mod.createWasmRuntime();
      const invoke = (r, op, request = {}) => r.invoke(op, JSON.stringify(request));
      const fault = error => ({ code: error.code, operation: error.operation });
      const search = r => invoke(r, "message.search_by_query", {
        conversationId: "c1", keyword: "hello", limit: 10,
      });
      for (const [runtime, userId] of [[a, "alice"], [b, "bob"]]) {
        await invoke(runtime, "sdk.init", { sdkConfig: { dataUrl: "file:///wasm-recovery-test" } });
        await invoke(runtime, "sdk.prepare", { userId });
      }
      const active = await invoke(a, "sdk.session_active");
      const offlineSearch = await search(a);
      const coldSettings = await invoke(a, "notification.get_settings");
      const coldAlertPreferences = await invoke(a, "notification.alert_preferences");
      const planOperation = "flare.media.plan_attachments";
      const copyOperation = "flare.media.copyable_image";
      const planRequest = { candidates: [] };
      const copyRequest = { messageId: "missing" };
      const readFailure = error => ({ ...fault(error), reason: error.reason });
      const initialPlan = await invoke(a, planOperation, planRequest);
      const initialCopy = await invoke(a, copyOperation, copyRequest).then(() => null, readFailure);
      // Registration is synchronous: cancel before the driver polls this query.
      const pending = search(a).then(() => null, fault);
      const cancelled = a.cancelPendingInvocations();
      const cancellationError = await pending;
      const recoveredSearch = await search(a);

      // Both calls capture Alice's generation synchronously. The queued prepare
      // runs first and retires Alice before either media invocation starts.
      const changeAccount = invoke(a, "sdk.prepare", { userId: "carol" });
      const queuedPlan = invoke(a, planOperation, planRequest).then(() => null, readFailure);
      const queuedCopy = invoke(a, copyOperation, copyRequest).then(() => null, readFailure);
      const [, stalePlan, staleCopy] = await Promise.all([changeAccount, queuedPlan, queuedCopy]);
      const currentUser = await invoke(a, "sdk.current_user_id");
      const freshPlan = await invoke(a, planOperation, planRequest);
      const freshCopy = await invoke(a, copyOperation, copyRequest).then(() => null, readFailure);
      await a.dispose();
      const otherActive = await invoke(b, "sdk.session_active");
      const otherSearch = await search(b);
      await invoke(b, "sdk.logout");
      const loggedOut = await invoke(b, "sdk.session_active");
      const afterLogout = await search(b).then(() => null, fault);
      await b.dispose();
      return { active, offlineSearch, coldSettings, coldAlertPreferences, cancelled, cancellationError, recoveredSearch,
        initialPlan, initialCopy, stalePlan, staleCopy, currentUser, freshPlan, freshCopy,
        otherActive, otherSearch, loggedOut, afterLogout };
    }),
    new Promise((_, reject) => setTimeout(() => reject(new Error("WASM regression exceeded 30s")), 30_000).unref()),
  ]);
  assert.equal(result.active, true);
  const emptySearch = { messages: [], freshness: { localVersion: null, lastSyncedAt: null, firstSyncComplete: false } };
  assert.deepEqual(result.offlineSearch, emptySearch);
  const coldNotificationRead = { value: null, freshness: emptySearch.freshness };
  assert.deepEqual(result.coldSettings, coldNotificationRead);
  assert.deepEqual(result.coldAlertPreferences, coldNotificationRead);
  assert.equal(result.cancelled, true);
  assert.deepEqual(result.cancellationError, {
    code: "wasm.operation_cancelled",
    operation: "message.search_by_query",
  });
  assert.deepEqual(result.recoveredSearch, emptySearch);
  const emptyPlan = { album: [], messages: [], rejected: [] };
  assert.deepEqual(result.initialPlan, emptyPlan);
  assert.deepEqual(result.freshPlan, emptyPlan);
  assert.deepEqual(result.currentUser, { userId: "carol" });
  const missingImage = {
    code: "MESSAGE_NOT_FOUND",
    operation: "flare.media.copyable_image",
    reason: "flare.media.image_copy_message_not_found",
  };
  assert.deepEqual(result.initialCopy, missingImage);
  assert.deepEqual(result.freshCopy, missingImage);
  for (const [operation, error] of [
    ["flare.media.plan_attachments", result.stalePlan],
    ["flare.media.copyable_image", result.staleCopy],
  ]) {
    assert.deepEqual(error, {
      code: "NOT_CONNECTED",
      operation,
      reason: "Session changed before operation started",
    });
  }
  assert.equal(result.otherActive, true);
  assert.deepEqual(result.otherSearch, emptySearch);
  assert.equal(result.loggedOut, false);
  assert.equal(result.afterLogout?.code, "NOT_CONNECTED");
  console.log("WASM browser regression passed: offline search, notification reads, cancellation, queued media account switch, instance isolation, logout");
} finally {
  await browser?.close();
  await new Promise(resolve => server.close(resolve));
}
