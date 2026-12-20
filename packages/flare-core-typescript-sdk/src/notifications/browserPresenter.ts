import type { NotificationPresentation } from "../generated/model/notification_presentation";
import { FLARE_NOTIFICATION_CLICK, type FlareNotificationClickMessage } from "./serviceWorkerClicks";
import type { NotificationPermissionState, NotificationPresenter, NotificationTarget } from "./systemNotifier";

/** The options of one browser notification this presenter sets. */
export interface BrowserNotificationOptions {
  body?: string;
  tag?: string;
  silent?: boolean;
  icon?: string;
  data?: unknown;
}

/** One shown browser notification, as far as the presenter touches it. */
export interface BrowserNotificationInstance {
  onclick: ((event: any) => void) | null;
  onclose: ((event: any) => void) | null;
  close(): void;
}

/** The browser's `Notification` constructor and its permission, as far as the presenter uses them. */
export interface BrowserNotificationApi {
  readonly permission: string;
  requestPermission(): Promise<string>;
  new (title: string, options?: BrowserNotificationOptions): BrowserNotificationInstance;
}

/** The parts of `ServiceWorkerRegistration` the presenter uses. */
export interface BrowserNotificationRegistration {
  showNotification(title: string, options?: BrowserNotificationOptions): Promise<void>;
  getNotifications(filter?: { tag?: string }): Promise<ReadonlyArray<{ close(): void }>>;
}

/** The parts of `ServiceWorkerContainer` the presenter uses: whether a worker controls the page, and its messages. */
export interface BrowserServiceWorkerContainer {
  readonly controller: unknown;
  readonly ready: Promise<BrowserNotificationRegistration>;
  addEventListener(type: "message", listener: (event: { readonly data: unknown }) => void): void;
}

export interface BrowserNotificationPresenterOptions {
  /** The `Notification` constructor; defaults to the page's. `null` means the runtime has none. */
  notification?: BrowserNotificationApi | null;
  /**
   * The Service Worker registration that shows the notifications. Defaults to the page's while a worker controls the
   * page (`navigator.serviceWorker.ready`), and to the `Notification` constructor while none does. `null` keeps to the
   * constructor.
   */
  registration?: BrowserNotificationRegistration | null;
  /** Where the worker's click messages arrive; defaults to `navigator.serviceWorker`. `null` hears none. */
  serviceWorker?: BrowserServiceWorkerContainer | null;
  /** The window to bring to the front on a click; defaults to the page's. */
  window?: { focus(): void } | null;
  /** Icon shown with every notification (an app icon URL). */
  icon?: string;
  /**
   * Plays the unified alert tone once when a notification with `sound: true` is shown.
   * Called only after permission is `granted` and the browser notification succeeds, guarded against overlapping playback.
   */
  playSound?: () => void | Promise<void>;
  /** Minimum interval in milliseconds between sound plays; defaults to 300. */
  soundGuardMs?: number;
  /** Monotonic/epoch clock in milliseconds used by the sound concurrency guard; defaults to `Date.now`. */
  now?: () => number;
}

function globalNotification(): BrowserNotificationApi | null {
  const value = (globalThis as Record<string, unknown>).Notification;
  return typeof value === "function" ? value as unknown as BrowserNotificationApi : null;
}

function globalWindow(): { focus(): void } | null {
  const value = (globalThis as Record<string, unknown>).window;
  return value && typeof (value as { focus?: unknown }).focus === "function" ? value as { focus(): void } : null;
}

function globalServiceWorker(): BrowserServiceWorkerContainer | null {
  const page = globalThis as unknown as { navigator?: { serviceWorker?: BrowserServiceWorkerContainer } };
  return page.navigator?.serviceWorker ?? null;
}

function permissionState(api: BrowserNotificationApi | null): NotificationPermissionState {
  if (!api) return "unsupported";
  switch (api.permission) {
    case "granted":
      return "granted";
    case "denied":
      return "denied";
    default:
      return "prompt";
  }
}

/** The click a worker posted; null for any other message. */
function clickOf(data: unknown): FlareNotificationClickMessage | null {
  const message = data as Partial<FlareNotificationClickMessage> | null | undefined;
  if (!message || message.type !== FLARE_NOTIFICATION_CLICK || typeof message.conversationId !== "string") return null;
  const seq =
    typeof message.seq === "number" && Number.isInteger(message.seq) && message.seq > 0
      ? message.seq
      : undefined;
  return {
    type: FLARE_NOTIFICATION_CLICK,
    collapseId: typeof message.collapseId === "string" ? message.collapseId : "",
    conversationId: message.conversationId,
    ...(typeof message.messageId === "string" && message.messageId ? { messageId: message.messageId } : {}),
    ...(seq !== undefined ? { seq } : {}),
    ...(typeof message.route === "string" && message.route ? { route: message.route } : {}),
  };
}

/**
 * The browser's notifications (web pages and webviews that have them). While a Service Worker controls the page they
 * go through its registration (`showNotification`), the only way Android Chrome takes; otherwise through the
 * `Notification` constructor. Every browser notification is created with `silent: true` and without `renotify` (which
 * browsers reject alongside `silent: true`); when `presentation.sound` is true, the host plays the unified alert tone
 * once after the notification succeeds, with a 300 ms concurrency guard so rapid alerts never overlap. A click closes
 * it, brings the window to the front and opens the conversation; a click on a worker's notification reaches the page
 * through the worker (`handleFlareNotificationClick` in the app's `sw.ts`), also for one an earlier page showed.
 * Nothing shows and no sound plays unless permission is `granted`; runtimes without the API show nothing either.
 */
export function browserNotificationPresenter(
  options: BrowserNotificationPresenterOptions = {},
): NotificationPresenter {
  const api = options.notification === undefined ? globalNotification() : options.notification;
  const target = options.window === undefined ? globalWindow() : options.window;
  const container = options.serviceWorker === undefined ? globalServiceWorker() : options.serviceWorker;
  const soundGuardMs = Math.max(0, options.soundGuardMs ?? 300);
  const clock = options.now ?? Date.now;
  /** What the constructor showed, by tag. */
  const shown = new Map<string, BrowserNotificationInstance>();
  /** The `activate` of what the worker showed, by tag. */
  const activations = new Map<string, () => void>();
  /** Who hears the worker's clicks on notifications this page did not show. */
  const listeners = new Set<(target: NotificationTarget) => void>();
  let queue: Promise<unknown> = Promise.resolve();
  let lastSoundAt = Number.NEGATIVE_INFINITY;
  let soundInFlight = false;

  const triggerSound = () => {
    const play = options.playSound;
    if (!play) return;
    const nowMs = clock();
    if (soundInFlight || (soundGuardMs > 0 && nowMs - lastSoundAt < soundGuardMs)) return;
    lastSoundAt = nowMs;
    try {
      const result = play();
      if (result instanceof Promise) {
        soundInFlight = true;
        void result.catch(() => undefined).finally(() => {
          soundInFlight = false;
        });
      }
    } catch {
      // Blocked autoplay or transient audio errors degrade silently without failing the notification.
    }
  };

  /** The registration that shows notifications now: the given one, or the page's while a worker controls it. */
  const worker = (): BrowserNotificationRegistration | Promise<BrowserNotificationRegistration> | null => {
    if (options.registration !== undefined) return options.registration;
    return container?.controller ? container.ready : null;
  };

  /** Runs `task` after the worker calls before it, so a close never overtakes the show it takes down. */
  const inOrder = (task: () => Promise<void>): Promise<void> => {
    const run = queue.then(task);
    queue = run.catch(() => undefined);
    return run;
  };

  if (container && options.registration !== null) {
    container.addEventListener("message", (event) => {
      const click = clickOf(event.data);
      if (!click) return;
      const activate = click.collapseId ? activations.get(click.collapseId) : undefined;
      if (activate) {
        activations.delete(click.collapseId);
        activate();
        return;
      }
      const clicked: NotificationTarget = {
        conversationId: click.conversationId,
        ...(click.messageId ? { messageId: click.messageId } : {}),
        ...(click.seq !== undefined && click.seq > 0 ? { seq: click.seq } : {}),
        ...(click.route ? { route: click.route } : {}),
      };
      for (const listener of listeners) listener(clicked);
    });
  }

  return {
    permission: () => permissionState(api),

    async requestPermission() {
      if (api && api.permission === "default") {
        await api.requestPermission();
      }
      return permissionState(api);
    },

    show(presentation: NotificationPresentation, activate: () => void) {
      if (!api || api.permission !== "granted") return;
      const title = presentation.title || presentation.body;
      const tag = presentation.collapseId;
      const settings: BrowserNotificationOptions = {
        body: presentation.title ? presentation.body : "",
        // Browser notifications stay silent and omit `renotify`; the host plays the unified tone when sound is true.
        silent: true,
        data: {
          conversationId: presentation.conversationId,
          messageId: presentation.messageId,
          ...(presentation.seq > 0 ? { seq: presentation.seq } : {}),
          ...(presentation.route ? { route: presentation.route } : {}),
        },
      };
      if (tag) settings.tag = tag;
      if (options.icon) settings.icon = options.icon;

      const registration = worker();
      if (registration) {
        // The worker hears the click and posts it back here.
        if (tag) activations.set(tag, activate);
        return inOrder(async () => {
          const showing = await registration;
          if (tag && presentation.sound) {
            for (const existing of await showing.getNotifications({ tag })) existing.close();
          }
          await showing.showNotification(title, settings);
          if (presentation.sound) triggerSound();
        });
      }

      if (tag && presentation.sound) {
        const previous = shown.get(tag);
        if (previous) {
          shown.delete(tag);
          previous.close();
        }
      }
      const notification = new api(title, settings);
      notification.onclick = () => {
        notification.close();
        activate();
      };
      if (tag) {
        shown.set(tag, notification);
        notification.onclose = () => {
          // A replacement closes the older one; only forget the tag when it is still the shown one.
          if (shown.get(tag) === notification) shown.delete(tag);
        };
      }
      if (presentation.sound) triggerSound();
    },

    close(collapseIds: readonly string[]) {
      for (const collapseId of collapseIds) {
        const notification = shown.get(collapseId);
        shown.delete(collapseId);
        activations.delete(collapseId);
        notification?.close();
      }
      const registration = worker();
      if (!registration) return;
      return inOrder(async () => {
        const showing = await registration;
        for (const tag of collapseIds) {
          for (const notification of await showing.getNotifications({ tag })) notification.close();
        }
      });
    },

    closeAll() {
      const all = [...shown.values()];
      shown.clear();
      activations.clear();
      for (const notification of all) notification.close();
      const registration = worker();
      if (!registration) return;
      // The worker's notifications outlive the page: those an earlier page showed go too.
      return inOrder(async () => {
        for (const notification of await (await registration).getNotifications()) notification.close();
      });
    },

    focus() {
      target?.focus();
    },

    onActivate(listener: (clicked: NotificationTarget) => void) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
  };
}
