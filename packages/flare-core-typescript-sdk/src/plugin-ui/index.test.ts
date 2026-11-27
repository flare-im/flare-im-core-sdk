import { describe, expect, it } from "vitest";
import { PluginUiSession, pluginManifestLocale, webClipboardBridge, type PluginUiPort, type PluginNativeContext } from "./index";
const message = { pluginId: "example.poll", contributionId: "example.poll.card", schemaVersion: 1, summary: "Poll", payload: { packetId: "one", injected: "unused" } };
function port(): PluginUiPort { return { catalog: async () => ({}), resolveMessage: async () => ({ available: true, title: "Poll", fields: [], actions: [{ id: "vote", label: "Vote" }] }), action: async () => ({ target: { kind: "operation", operation: "example.poll.vote" }, payload: { packetId: "one" } }),
  presentMessage: async () => ({ available: true, title: "Poll", fields: [], actions: [], data: { packetId: "one", status: "completed" }, stateVersion: 3 }),
  invokeAction: async () => ({ kind: "operation", response: { success: true, data: { messageState: { version: 4, values: { status: "completed" } } } } }),
  invokePageAction: async () => ({ kind: "operation", response: { success: true, data: {} } }),
  uploadFile: async () => ({ fileId: "file-1" }),
  dispatch: async () => ({ success: true }) }; }
describe("plugin UI runtime adapter", () => {
  it("preserves only approved page refresh intervals and drops them on inert pages", async () => {
    const api = port();
    const host = new PluginUiSession(api, "web", () => "en");
    for (const interval of [3000, 5000, 60000, 0, 2999, 60001, 3000.5, "5000", undefined]) {
      api.pluginPage = async () => ({ available: true, title: "Live", fields: [], actions: [], refreshMs: interval });
      const page = await host.page("example.demo", "example.demo.collect");
      const expected = typeof interval === "number" && Number.isInteger(interval) && interval >= 3000 && interval <= 60000 ? interval : undefined;
      expect(page.refreshMs).toBe(expected);
    }
    api.pluginPage = async () => ({ available: false, title: "", fields: [], actions: [], refreshMs: 5000 });
    expect((await host.page("example.demo", "example.demo.collect")).refreshMs).toBeUndefined();
  });
  it("frames private uploads and rejects a completion from a reset session", async () => {
    const api = port(); let release!: (value: { fileId: string }) => void; let seen: unknown;
    api.uploadFile = async (request) => { seen = request; return await new Promise((resolve) => { release = resolve; }); };
    const session = new PluginUiSession(api, "web", () => "zh-CN");
    const pending = session.uploadFile({ page: { pluginId: "example.poll", page: "example.poll.page.form" },
      inputId: "proof", fileName: "proof.png", contentType: "image/png", bytes: [1, 2], commandId: "upload-1" });
    expect(seen).toMatchObject({ platform: "web", locale: "zh-CN", commandId: "upload-1", bytes: [1, 2] });
    session.reset(); release({ fileId: "file-1" });
    await expect(pending).rejects.toThrow("session changed");
  });
  it("never exposes an upload URL or mixed file reference returned by a bad port", async () => {
    const api = port(); api.uploadFile = async () => ({ fileId: "file-1", uploadUrl: "/private/secret?grant=secret" });
    await expect(new PluginUiSession(api, "web").uploadFile({ page: { pluginId: "example.poll", page: "example.poll.page.form" },
      inputId: "proof", fileName: "proof.png", contentType: "image/png", bytes: [1], commandId: "upload-1" })).rejects.toThrow("Invalid");
  });
  it("coalesces simultaneous timeline reads while actions still refresh", async () => {
    const api = port(); let calls = 0;
    api.catalog = async () => { calls++; await Promise.resolve(); return {}; };
    const host = new PluginUiSession(api, "web");
    await Promise.all(Array.from({ length: 100 }, () => host.resolve(message)));
    expect(calls).toBe(1);
    await host.invoke(message, "vote", true); expect(calls).toBe(2);
  });
  it("dispatches only the Rust-prepared input and refreshes before actions", async () => {
    const api = port(); let refreshed = 0, submitted: unknown;
    api.catalog = async () => { refreshed++; return {}; }; api.dispatch = async (input) => { submitted = input; return {}; };
    const host = new PluginUiSession(api, "web");
    await host.resolve(message); await host.invoke(message, "vote", true);
    expect(refreshed).toBe(2); expect(submitted).toEqual({ capabilityId: "example.poll.vote", payload: { packetId: "one" } });
  });
  it("discards completion from a previous session", async () => {
    const api = port(); let release!: (value: unknown) => void;
    api.catalog = () => new Promise((resolve) => { release = resolve; });
    const host = new PluginUiSession(api, "web"); const pending = host.resolve(message); host.reset(); release({});
    expect(await pending).toEqual({ available: false, title: "Poll", fields: [], actions: [] });
  });
  it("keeps unavailable history inert and rejects arbitrary byte payloads", async () => {
    const api = port(); api.catalog = async () => { throw new Error("offline"); };
    const host = new PluginUiSession(api, "tauri");
    expect((await host.resolve(message)).actions).toEqual([]);
    expect(host.envelope({ payload: [999], description: "bad" })).toBeNull();
    expect(host.envelope({ payload: [...new TextEncoder().encode(JSON.stringify(message))] })).toEqual(message);
  });
  it("presents a stored card with the message id and keeps Core's merged data and state version", async () => {
    const api = port(); const requests: unknown[] = [];
    api.presentMessage = async (request) => { requests.push(request); return { available: true, title: "Poll", fields: [], actions: [], data: { packetId: "one", status: "completed" }, stateVersion: 3 }; };
    const host = new PluginUiSession(api, "web", () => "zh-CN");
    expect(await host.present(message, "client-1")).toEqual({ available: true, title: "Poll", fields: [], actions: [], data: { packetId: "one", status: "completed" }, stateVersion: 3 });
    expect(requests[0]).toEqual({ message, messageId: "client-1", platform: "web", locale: "zh-CN", kind: "message-content" });
    // Core would refuse these ids; the card still presents, without stored state.
    for (const bad of ["", "has space", "line\nbreak", "x".repeat(257)]) {
      await host.present(message, bad);
      expect(requests.at(-1)).not.toHaveProperty("messageId");
    }
    api.presentMessage = async () => ({ available: false, title: "Poll", fields: [], actions: [], data: { leaked: true }, stateVersion: 2 });
    expect(await host.present(message, "client-1")).toEqual({ available: false, title: "Poll", fields: [], actions: [], stateVersion: 2 });
    api.presentMessage = async () => { throw new Error("offline"); };
    expect(await host.present(message, "client-1")).toEqual({ available: false, title: "Poll", fields: [], actions: [], stateVersion: 0 });
  });
  it("keeps the engine's bundle marker on a presented form or card, and nothing else", async () => {
    const api = port();
    api.presentMessage = async () => ({ available: true, title: "Board", fields: [], actions: [], stateVersion: 0, bundle: true });
    const host = new PluginUiSession(api, "web", () => "zh-CN");
    expect((await host.present(message, undefined, "composer-action")).bundle).toBe(true);
    api.presentMessage = async () => ({ available: true, title: "Board", fields: [], actions: [], stateVersion: 0, bundle: "yes" });
    expect(await host.present(message)).not.toHaveProperty("bundle");
  });
  it("invokes a card action through Core with the message and conversation", async () => {
    const api = port(); let request: unknown;
    api.invokeAction = async (value) => { request = value; return { kind: "operation", response: { success: true, data: { messageState: { version: 4, values: {} } } } }; };
    const host = new PluginUiSession(api, "tauri", () => "en-US");
    expect(await host.invokeAction(message, "vote", { messageId: "server-9", conversationId: "group-1", userGesture: true }))
      .toEqual({ kind: "operation", response: { success: true, data: { messageState: { version: 4, values: {} } } } });
    expect(request).toEqual({ message, messageId: "server-9", conversationId: "group-1", platform: "tauri", actionId: "vote", userGesture: true });
    api.invokeAction = async () => ({ kind: "host", target: { kind: "page", page: "demo" }, payload: {} });
    await expect(host.invokeAction(message, "vote", { userGesture: true })).rejects.toThrow("Plugin target unavailable");
    const pages: unknown[] = [];
    const navigating = new PluginUiSession(api, "web", undefined, undefined, (page, args) => { pages.push([page, args]); });
    await navigating.invokeAction(message, "vote", { userGesture: true });
    // A card's page target opens a page of the card's plugin, whatever page stack the host has open.
    expect(pages).toEqual([[{ pluginId: message.pluginId, page: "demo" }, {}]]);
  });
  it("drops an action result from a previous session", async () => {
    const api = port(); let release!: (value: unknown) => void;
    api.invokeAction = () => new Promise((resolve) => { release = resolve; });
    const host = new PluginUiSession(api, "web"); const pending = host.invokeAction(message, "vote", { userGesture: true }); host.reset();
    release({ kind: "operation", response: { success: true } });
    await expect(pending).rejects.toThrow("Plugin session changed");
  });
});
describe("plugin UI card protocol v2", () => {
  const choices = { kind: "choices", options: [{ index: 0, label: "Yes", selected: true, count: 2, percent: 67 }, { index: 1, label: "No", selected: false, count: 1, percent: 33 }],
    multiple: false, voted: true, closed: false, showResults: true, total: 3, inputName: "selection", action: { id: "vote", label: "Vote", style: "primary" } };
  const inputs = [{ id: "question", kind: "text", label: "Question", required: true }];
  it("keeps blocks, inputs, detail and the shared layer version from Core", async () => {
    const api = port();
    api.presentMessage = async () => ({ available: true, title: "Poll", fields: [], actions: [], blocks: [choices], inputs, detail: true,
      data: { counts: [2, 1], mySelection: [0] }, stateVersion: 1, sharedStateVersion: 7 });
    const host = new PluginUiSession(api, "web");
    expect(await host.present(message, "server-1")).toEqual({ available: true, title: "Poll", fields: [], actions: [], blocks: [choices], inputs, detail: true,
      data: { counts: [2, 1], mySelection: [0] }, stateVersion: 1, sharedStateVersion: 7 });
    // Empty or malformed v2 members are left out, so a v1 card keeps its v1 shape.
    api.presentMessage = async () => ({ available: true, title: "Poll", fields: [], actions: [], blocks: [], inputs: "bad", detail: false, stateVersion: 0, sharedStateVersion: 0 });
    expect(await host.present(message, "server-1")).toEqual({ available: true, title: "Poll", fields: [], actions: [], stateVersion: 0 });
  });
  it("sends form values and a selection, and returns Core's form errors", async () => {
    const api = port(); const requests: Array<Record<string, unknown>> = [];
    api.invokeAction = async (request) => { requests.push(request);
      return { kind: "formErrors", errors: [{ input: "question", issue: "required" }, { input: "x", issue: "made-up" }, "junk"] }; };
    const host = new PluginUiSession(api, "android");
    expect(await host.invokeAction(message, "create", { conversationId: "group-1", userGesture: true, formValues: { question: "" } }))
      .toEqual({ kind: "formErrors", errors: [{ input: "question", issue: "required" }] });
    expect(requests[0]).toMatchObject({ actionId: "create", formValues: { question: "" } });
    expect(requests[0]).not.toHaveProperty("selection");
    api.invokeAction = async (request) => { requests.push(request); return { kind: "operation", response: { success: true, data: {} } }; };
    await host.invokeAction(message, "vote", { messageId: "server-1", userGesture: true, selection: [1] });
    expect(requests[1]).toMatchObject({ actionId: "vote", messageId: "server-1", selection: [1] });
    expect(requests[1]).not.toHaveProperty("formValues");
  });
  it("opens a card's detail through Core", async () => {
    const api = port(); let request: unknown;
    const entries = { kind: "entries", items: [{ index: 1, text: "Yes", userId: "u2" }], numbered: true, total: 1, more: false };
    api.pluginDetail = async (value) => { request = value; return { available: true, title: "Poll details", fields: [], actions: [], blocks: [entries] }; };
    const host = new PluginUiSession(api, "ios", () => "en-US");
    expect(await host.detail(message, { messageId: "server-1", conversationId: "group-1", userGesture: true }))
      .toEqual({ available: true, title: "Poll details", fields: [], actions: [], blocks: [entries] });
    expect(request).toEqual({ message, messageId: "server-1", conversationId: "group-1", platform: "ios", locale: "en-US", userGesture: true });
    api.pluginDetail = async () => ({ broken: true });
    await expect(host.detail(message, { userGesture: true })).rejects.toThrow("Plugin detail unavailable");
    delete api.pluginDetail;
    await expect(host.detail(message, { userGesture: true })).rejects.toThrow("Plugin detail unavailable");
  });
  it("pages a detail through Core, which appends each page to the sheet it is given", async () => {
    const api = port(); const requests: Array<Record<string, unknown>> = [];
    const first = { kind: "entries", items: [{ index: 1, text: "Ann" }], numbered: true, total: 2, more: false };
    const merged = { ...first, items: [...first.items, { index: 2, text: "Bo" }] };
    api.pluginDetail = async (value) => {
      requests.push(value);
      return value.cursor
        ? { available: true, title: "Lines", fields: [], actions: [], blocks: [merged] }
        : { available: true, title: "Lines", fields: [], actions: [], blocks: [first], nextCursor: "50" };
    };
    const host = new PluginUiSession(api, "web", () => "en-US");
    const sheet = await host.detail(message, { messageId: "server-1", userGesture: true });
    expect(sheet).toEqual({ available: true, title: "Lines", fields: [], actions: [], blocks: [first], nextCursor: "50" });
    expect(requests[0]).not.toHaveProperty("cursor");
    expect(requests[0]).not.toHaveProperty("previous");
    const more = await host.detail(message, { messageId: "server-1", userGesture: true, page: { cursor: sheet.nextCursor!, previous: sheet } });
    expect(requests[1]).toMatchObject({ messageId: "server-1", cursor: "50", previous: sheet });
    expect(more).toEqual({ available: true, title: "Lines", fields: [], actions: [], blocks: [merged] });
    expect(more).not.toHaveProperty("nextCursor");
    api.pluginDetail = async () => ({ available: true, title: "Lines", fields: [], actions: [], nextCursor: "" });
    expect(await host.detail(message, { userGesture: true })).not.toHaveProperty("nextCursor");
  });
  it("refreshes a shown sheet through Core, which keeps the pages it had loaded", async () => {
    const api = port(); const requests: Array<Record<string, unknown>> = [];
    const shown = { available: true, title: "Lines", fields: [], actions: [],
      blocks: [{ kind: "entries", items: [{ index: 1, text: "Ann" }, { index: 2, text: "Bo" }], numbered: true, total: 3, more: false }],
      nextCursor: "100" } as const;
    const fresh = { kind: "entries", items: [{ index: 1, text: "Cy" }, { index: 2, text: "Ann" }], numbered: true, total: 4, more: false };
    api.pluginDetail = async (value) => { requests.push(value); return { available: true, title: "Lines", fields: [], actions: [], blocks: [fresh], nextCursor: "100" }; };
    const host = new PluginUiSession(api, "web", () => "en-US");
    const sheet = await host.detail(message, { messageId: "server-1", conversationId: "group-1", userGesture: true, refresh: shown });
    expect(requests[0]).toEqual({ message, messageId: "server-1", conversationId: "group-1", platform: "web", locale: "en-US",
      userGesture: true, refresh: true, previous: shown });
    expect(requests[0]).not.toHaveProperty("cursor");
    expect(sheet).toEqual({ available: true, title: "Lines", fields: [], actions: [], blocks: [fresh], nextCursor: "100" });
    await expect(host.detail(message, { userGesture: true, refresh: shown, page: { cursor: "100", previous: shown } }))
      .rejects.toThrow("page and refresh exclude each other");
    expect(requests).toHaveLength(1);
  });
  it("reads a plugin page through Core and runs its actions without a message", async () => {
    const api = port(); const sent: Record<string, unknown>[] = [];
    api.pluginPage = async (request) => {
      sent.push(request);
      return { available: true, title: "Demo", fields: [{ label: "Balance", value: "¥1.00" }], actions: [],
        blocks: [{ kind: "rows", source: "x.history", columns: [], rows: [{ key: "l1", cells: [], actions: [{ id: "hide", input: { lineId: "l1" } }],
          badge: { text: "Received", tone: "success" } }], actions: [] }],
        nextCursor: "c2", data: { currency: "CNY" } };
    };
    const opened: Array<[unknown, unknown]> = [];
    const host = new PluginUiSession(api, "web", () => "zh-CN", undefined, (page, args) => { opened.push([page, args]); });
    const view = await host.page("example.poll", "example.poll.demo", { args: { currency: "CNY" }, filters: { kind: "claim" } });
    expect(sent[0]).toEqual({ pluginId: "example.poll", page: "example.poll.demo", platform: "web", locale: "zh-CN",
      arguments: { currency: "CNY" }, filters: { kind: "claim" } });
    expect(view.nextCursor).toBe("c2");
    expect(view.data).toEqual({ currency: "CNY" });
    await host.page("example.poll", "example.poll.demo", { page: { cursor: "c2", previous: view } });
    expect(sent[1]).toMatchObject({ cursor: "c2", previous: view });
    await expect(host.page("example.poll", "p", { page: { cursor: "c", previous: view }, refresh: view })).rejects.toThrow();
    const actions: Record<string, unknown>[] = [];
    api.invokePageAction = async (request) => { actions.push({ ...request }); return { kind: "host", target: { kind: "page", page: "example.poll.history" }, payload: { currency: "CNY" } }; };
    await host.invokePageAction("example.poll", "example.poll.demo", "history", { data: view.data, userGesture: true });
    expect(actions[0]).toEqual({ pluginId: "example.poll", page: "example.poll.demo", actionId: "history", platform: "web", locale: "zh-CN", userGesture: true,
      data: { currency: "CNY" } });
    expect(opened).toEqual([[{ pluginId: "example.poll", page: "example.poll.history" }, { currency: "CNY" }]]);
    const bare = new PluginUiSession(port(), "web");
    await expect(bare.page("example.poll", "example.poll.demo")).rejects.toThrow("Plugin page unavailable");
  });
  it("hands a page action to the port's page action call, which frames it; the card action call is never used for it", async () => {
    const api = port(); const card: unknown[] = []; const pages: unknown[] = [];
    api.invokeAction = async (request) => { card.push(request); return {}; };
    api.invokePageAction = async (request) => { pages.push({ ...request }); return { kind: "formErrors", errors: [{ input: "amount", issue: "required" }] }; };
    const native = { capabilities: ["clipboardWrite"] as const, invoke: async () => null };
    const host = new PluginUiSession(api, "android", () => "en-US", native);
    const outcome = await host.invokePageAction("plugin.sample", "plugin.sample.history", "open", { row: { key: "e-1", input: { entryId: "e-1" } },
      conversationId: "conv-1", userGesture: true, formValues: { note: "hi" }, selection: [0] });
    expect(outcome).toEqual({ kind: "formErrors", errors: [{ input: "amount", issue: "required" }] });
    expect(card).toEqual([]);
    expect(pages).toEqual([{ pluginId: "plugin.sample", page: "plugin.sample.history", actionId: "open", platform: "android", locale: "en-US", userGesture: true,
      row: { key: "e-1", input: { entryId: "e-1" } }, conversationId: "conv-1", formValues: { note: "hi" }, selection: [0] }]);
    // An answer that arrives after the session changed (sign-out, another account) is not acted on.
    let release!: (value: unknown) => void;
    api.invokePageAction = () => new Promise((resolve) => { release = resolve; });
    const pending = host.invokePageAction("plugin.sample", "plugin.sample.home", "refresh", { userGesture: false });
    host.reset(); release({ kind: "operation", response: { success: true } });
    await expect(pending).rejects.toThrow("Plugin session changed");
  });
  it("keeps a refusal's words on the outcome, and the action a navigation names to run on the page it opens", async () => {
    const api = port(); const opened: unknown[] = [];
    const session = new PluginUiSession(api, "web", () => "zh-CN", undefined, (target, args) => { opened.push([target, args]); });
    const refused = { success: false, data: { errorCode: "ID_TAKEN" } };
    api.invokePageAction = async () => ({ kind: "operation", response: refused, message: "该证件号已被其他账号使用" });
    expect(await session.invokePageAction("acme.id", "acme.id.page.form", "submit", { userGesture: true }))
      .toEqual({ kind: "operation", response: refused, message: "该证件号已被其他账号使用" });
    for (const message of ["", 3, undefined]) {
      api.invokePageAction = async () => ({ kind: "operation", response: refused, message });
      expect(await session.invokePageAction("acme.id", "acme.id.page.form", "submit", { userGesture: true })).toEqual({ kind: "operation", response: refused });
    }
    api.invokePageAction = async () => ({ kind: "host", target: { kind: "page", page: "acme.pay.page.checkout" }, payload: { intentId: "i-1" }, run: "authorize" });
    await session.invokePageAction("acme.pay", "acme.pay.page.home", "pay", { userGesture: true });
    api.invokePageAction = async () => ({ kind: "host", target: { kind: "page", page: "acme.pay.page.checkout" }, payload: {}, run: "" });
    await session.invokePageAction("acme.pay", "acme.pay.page.home", "pay", { userGesture: true });
    expect(opened).toEqual([[{ pluginId: "acme.pay", page: "acme.pay.page.checkout", run: "authorize" }, { intentId: "i-1" }],
      [{ pluginId: "acme.pay", page: "acme.pay.page.checkout" }, {}]]);
  });
  it("carries the host conversation through page reads and navigation outside business arguments", async () => {
    const api=port(); const reads:Record<string,unknown>[]=[]; const opened:unknown[]=[];
    api.pluginPage=async (request)=>{reads.push(request);return {available:true,title:"Group",fields:[],actions:[],conversationId:request.conversationId,data:{conversationId:"injected"}};};
    api.invokeAction=async ()=>({kind:"host",target:{kind:"page",page:"plugin.checkin.plans"},conversationId:"group-1",payload:{conversationId:"injected"}});
    api.invokePageAction=async ()=>({kind:"host",target:{kind:"page",page:"plugin.checkin.plan"},conversationId:"group-1",payload:{planId:"p1",conversationId:"injected"}});
    const session=new PluginUiSession(api,"web",undefined,undefined,(target,args)=>opened.push([target,args]));
    await session.invokeAction({...message,pluginId:"plugin.checkin"},"open",{conversationId:"group-1",userGesture:true});
    expect(opened[0]).toEqual([{pluginId:"plugin.checkin",page:"plugin.checkin.plans",conversationId:"group-1"},{conversationId:"injected"}]);
    const view=await session.page("plugin.checkin","plugin.checkin.plans",{conversationId:"group-1",args:{conversationId:"injected"}});
    expect(reads[0]).toMatchObject({conversationId:"group-1",arguments:{conversationId:"injected"}});
    expect(view.conversationId).toBe("group-1");
    await session.invokePageAction("plugin.checkin","plugin.checkin.plans","open",{conversationId:"group-1",data:view.data,userGesture:true});
    expect(opened[1]).toEqual([{pluginId:"plugin.checkin",page:"plugin.checkin.plan",conversationId:"group-1"},{planId:"p1",conversationId:"injected"}]);
  });
  it("passes the page's bundle marker through and drops anything but true", async () => {
    const api = port();
    let answer: Record<string, unknown> = { available: true, title: "Board", fields: [], actions: [], bundle: true };
    api.pluginPage = async () => answer;
    const session = new PluginUiSession(api, "web");
    expect((await session.page("example.poll", "example.poll.board")).bundle).toBe(true);
    answer = { available: true, title: "Board", fields: [], actions: [], bundle: "yes" };
    expect((await session.page("example.poll", "example.poll.board")).bundle).toBeUndefined();
  });
  it("keeps a page's tabs, and none on an inert page", async () => {
    const api = port();
    const tabs = [{ page: "plugin.example.page.received", label: "收到的", selected: true }, { page: "plugin.example.page.sent", label: "发出的", selected: false }];
    let answer: Record<string, unknown> = { available: true, title: "示例记录", fields: [], actions: [], tabs };
    api.pluginPage = async () => answer;
    const session = new PluginUiSession(api, "web");
    expect((await session.page("plugin.example", "plugin.example.page.received")).tabs).toEqual(tabs);
    answer = { available: false, title: "", fields: [], actions: [], tabs };
    expect((await session.page("plugin.example", "plugin.example.page.received")).tabs).toBeUndefined();
  });
  it("maps the host's UI language onto the manifest locales", () => {
    for (const tag of ["en", "en-US", "en-GB", " EN-au "]) expect(pluginManifestLocale(tag)).toBe("en-US");
    for (const tag of ["zh-CN", "zh-Hant-TW", "ja-JP", "", undefined, null]) expect(pluginManifestLocale(tag)).toBe("zh-CN");
  });
  it("keeps an upgrade placeholder's reason and floor so the host can offer the update", async () => {
    const api = port();
    api.pluginPage = async () => ({ available: false, title: "看板", fields: [], actions: [], unavailableReason: "upgrade_required", minBuild: 41020 });
    const host = new PluginUiSession(api, "web");
    const page = await host.page("acme.board", "acme.board.home");
    expect(page.unavailableReason).toBe("upgrade_required");
    expect(page.minBuild).toBe(41020);
    // A floor on another reason, or a floor that is not a build number, is not kept.
    api.pluginPage = async () => ({ available: false, title: "", fields: [], actions: [], unavailableReason: "disabled", minBuild: 41020 });
    expect((await host.page("acme.board", "acme.board.home")).minBuild).toBeUndefined();
    api.pluginPage = async () => ({ available: false, title: "", fields: [], actions: [], unavailableReason: "upgrade_required", minBuild: -1 });
    const unknownFloor = await host.page("acme.board", "acme.board.home");
    expect(unknownFloor.unavailableReason).toBe("upgrade_required");
    expect(unknownFloor.minBuild).toBeUndefined();
  });
  it("copies a clipboardWrite target's text through the web clipboard and refuses anything else", async () => {
    const copied: string[] = [];
    const bridge = webClipboardBridge(async (text) => { copied.push(text); });
    expect(bridge.capabilities).toEqual(["clipboardWrite"]);
    const api = port();
    api.invokeAction = async () => ({ kind: "host", target: { kind: "native", capability: "clipboardWrite" }, payload: { text: "答案" } });
    const host = new PluginUiSession(api, "web", () => "zh-CN", bridge);
    const outcome = await host.invokeAction(message, "copy", { userGesture: true });
    expect(outcome).toEqual({ kind: "host", result: { copied: true } });
    expect(copied).toEqual(["答案"]);
    for (const payload of [{}, { text: "" }, { text: 3 }, { text: "x".repeat(4097) }]) {
      await expect(bridge.invoke("clipboardWrite", payload)).rejects.toThrow();
    }
    await expect(bridge.invoke("camera", { text: "x" })).rejects.toThrow();
    expect(copied).toEqual(["答案"]);
  });
});
describe("plugin host capabilities through the engine", () => {
  const order = { orderId: "o-1", amount: "12.50", currency: "CNY", payee: "Alice", title: "Transfer", expiresAtMs: 9e12, operation: "plugin.sample.payments.confirm" };
  it("confirms a payment order an operation returned and answers with the transient operation's response", async () => {
    const api = port(); const asked: unknown[] = [];
    api.invokePageAction = async () => ({ kind: "operation", response: { success: true, data: { confirmation: order } }, confirmation: order });
    api.capabilityInvoke = async (request) => { asked.push(request); return { kind: "operation", response: { success: true, data: { paid: true } } }; };
    const session = new PluginUiSession(api, "web", () => "zh-CN");
    const outcome = await session.invokePageAction("plugin.sample", "plugin.sample.page.confirm", "pay", { conversationId: "c-1", userGesture: true });
    expect(outcome).toEqual({ kind: "operation", response: { success: true, data: { paid: true } } });
    expect(asked).toEqual([{ pluginId: "plugin.sample", capability: "paymentConfirmation", orderId: "o-1", platform: "web", locale: "zh-CN", conversationId: "c-1", userGesture: true }]);
    // The confirmation's last answer keeps the plugin's words for a refusal.
    api.capabilityInvoke = async () => ({ kind: "operation", response: { success: false, data: { errorCode: "LIMIT" } }, message: "超出单日限额" });
    expect(await session.invokePageAction("plugin.sample", "plugin.sample.page.confirm", "pay", { userGesture: true }))
      .toEqual({ kind: "operation", response: { success: false, data: { errorCode: "LIMIT" } }, message: "超出单日限额" });
    // Without the engine route the order is never reported as paid.
    delete api.capabilityInvoke;
    expect(await session.invokePageAction("plugin.sample", "plugin.sample.page.confirm", "pay", { userGesture: true }))
      .toEqual({ kind: "declined", reason: "unavailable" });
  });
  it("opens the pay action's continuation page once the engine confirmed the payment", async () => {
    const api = port(); const opened: unknown[] = [];
    api.invokePageAction = async () => ({ kind: "operation", response: { success: true, data: { confirmation: order } }, confirmation: order });
    api.capabilityInvoke = async () => ({ kind: "host", target: { kind: "page", page: "plugin.sample.page.result" }, payload: { commandId: "cmd-1" } });
    const session = new PluginUiSession(api, "web", () => "zh-CN", undefined, (target, args) => { opened.push([target, args]); });
    const outcome = await session.invokePageAction("plugin.sample", "plugin.sample.page.confirm", "pay", { conversationId: "c-1", userGesture: true });
    expect(outcome.kind).toBe("host");
    expect(opened).toEqual([[{ pluginId: "plugin.sample", page: "plugin.sample.page.result", conversationId: "c-1" }, { commandId: "cmd-1" }]]);
    // A cancelled confirmation opens nothing.
    api.capabilityInvoke = async () => ({ kind: "cancelled" });
    expect(await session.invokePageAction("plugin.sample", "plugin.sample.page.confirm", "pay", { userGesture: true }))
      .toEqual({ kind: "declined", reason: "cancelled" });
    expect(opened).toHaveLength(1);
  });
  it("sends a native target with its params and into, with the page context, and writes the result into the input", async () => {
    const api = port(); const asked: Record<string, unknown>[] = [];
    api.invokePageAction = async () => ({ kind: "host", target: { kind: "native", capability: "documentCapture", params: { side: "front" }, into: "front" }, payload: {} });
    api.capabilityInvoke = async (request) => { asked.push({ ...request }); return { kind: "input", input: "front", value: { fileId: "file:f-1" } }; };
    const session = new PluginUiSession(api, "web", () => "en-US");
    const outcome = await session.invokePageAction("plugin.docs", "plugin.docs.page.documents", "captureFront",
      { userGesture: true, data: { application: { applicationId: "a-1" } }, formValues: { back: null }, arguments: { applicationId: "a-1" } });
    expect(outcome).toEqual({ kind: "input", input: "front", value: { fileId: "file:f-1" } });
    expect(asked[0]).toEqual({ pluginId: "plugin.docs", capability: "documentCapture", params: { side: "front" }, into: "front", platform: "web",
      locale: "en-US", page: { pluginId: "plugin.docs", page: "plugin.docs.page.documents" }, arguments: { applicationId: "a-1" },
      data: { application: { applicationId: "a-1" } }, formValues: { back: null }, userGesture: true });
  });
  it("reads a refusal, a cancel and anything unknown as declined", async () => {
    const api = port();
    const session = new PluginUiSession(api, "web");
    for (const [answer, reason] of [[{ kind: "denied" }, "denied"], [{ kind: "cancelled" }, "cancelled"], [{ kind: "unavailable" }, "unavailable"],
      [{ kind: "input" }, "unavailable"], [null, "unavailable"]] as const) {
      api.capabilityInvoke = async () => answer;
      expect(await session.invokeCapability("example.checkin", { capability: "locationOnce", params: { precision: "coarse" }, into: "area" }))
        .toEqual({ kind: "declined", reason });
    }
  });
  it("runs only what the engine leaves to the host on the host's bridge", async () => {
    const copied: string[] = [];
    const api = port(); const asked: unknown[] = [];
    api.invokeAction = async () => ({ kind: "host", target: { kind: "native", capability: "clipboardWrite" }, payload: { text: "code" } });
    api.capabilityInvoke = async (request) => { asked.push(request); return { kind: "host", capability: "clipboardWrite" }; };
    const session = new PluginUiSession(api, "web", () => "zh-CN", webClipboardBridge(async (text) => { copied.push(text); }));
    expect(await session.invokeAction(message, "copy", { userGesture: true })).toEqual({ kind: "host", result: { copied: true } });
    expect(copied).toEqual(["code"]);
    expect(asked).toHaveLength(1);
    // A capability the viewer refused never reaches the bridge.
    api.capabilityInvoke = async () => ({ kind: "denied" });
    expect(await session.invokeAction(message, "copy", { userGesture: true })).toEqual({ kind: "declined", reason: "denied" });
    expect(copied).toEqual(["code"]);
  });
});

describe("trusted native plugin context", () => {
  it("uses the validated source ref and never a provider named in payload", async () => {
    const api=port();const seen:PluginNativeContext[]=[];
    const target={kind:"host",target:{kind:"native",capability:"reauthenticate"},payload:{pluginId:"injected.other",page:"other",actionId:"other"}};
    api.invokePageAction=async()=>target;
    api.invokeAction=async()=>target;
    api.action=async()=>({target:target.target,payload:target.payload});
    const host=new PluginUiSession(api,"web",undefined,{capabilities:["reauthenticate"],invoke:async(_,__,context)=>{seen.push(context);return {success:true};}});
    await host.invokePageAction("example.provider","example.provider.page.security","setup",{userGesture:true,conversationId:"conv-1"});
    await host.invokeAction(message,"verify",{userGesture:true});
    await host.invoke(message,"legacy",true);
    expect(seen[0]).toMatchObject({pluginId:"example.provider",page:"example.provider.page.security",actionId:"setup",conversationId:"conv-1",generation:0});
    expect(seen[0].contributionId).toBeUndefined();
    expect(seen[1]).toMatchObject({pluginId:message.pluginId,contributionId:message.contributionId,actionId:"verify"});
    expect(seen[2]).toMatchObject({pluginId:message.pluginId,contributionId:message.contributionId,actionId:"legacy"});
    expect(seen.every(context=>Object.isFrozen(context)&&context.isCurrent())).toBe(true);
    host.reset();expect(seen.every(context=>!context.isCurrent()&&context.signal.aborted)).toBe(true);
  });
  it("rejects a native completion after its trusted lease was cancelled", async () => {
    const api=port();let release!:(value:unknown)=>void;let lease:PluginNativeContext|undefined;
    api.invokePageAction=async()=>({kind:"host",target:{kind:"native",capability:"reauthenticate"},payload:{}});
    const host=new PluginUiSession(api,"web",undefined,{capabilities:["reauthenticate"],invoke:async(_,__,context)=>{lease=context;return await new Promise(resolve=>{release=resolve;});}});
    const pending=host.invokePageAction("example.provider","example.provider.page.security","setup",{userGesture:true});
    await Promise.resolve();expect(lease?.isCurrent()).toBe(true);
    host.reset();expect(lease?.isCurrent()).toBe(false);release({success:true});
    await expect(pending).rejects.toThrow("Plugin session changed");
  });
});

describe("native transient form closure",()=>{
  it("hands validated local form inputs out once without serializing them on context",async()=>{
    const api=port();api.invokePageAction=async()=>({kind:"host",target:{kind:"native",capability:"reauthenticate"},payload:{purpose:"generic"}});
    let captured:PluginNativeContext|undefined;
    const session=new PluginUiSession(api,"web",undefined,{capabilities:["reauthenticate"],invoke:async(_,payload,context)=>{
      captured=context;expect(payload).toEqual({purpose:"generic"});expect(JSON.stringify(context)).not.toContain("secret-input");
      expect(context.takeTransientInputs()).toEqual({arbitraryField:"secret-input"});expect(context.takeTransientInputs()).toEqual({});return {success:true};
    }});
    await session.invokePageAction("example.provider","example.provider.page","verify",{userGesture:true,formValues:{arbitraryField:"secret-input"}});
    expect(captured?.takeTransientInputs()).toEqual({});
  });
});
