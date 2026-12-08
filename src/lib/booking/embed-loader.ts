// Helpers for loading cal.com's embed.js. The snippet behind getCalApi() sets
// Cal.loaded = true when it appends the script and never resets it, so after a
// failed load later calls would not append a fresh script. These helpers are
// pure and take their environment as arguments so node:test can drive them.

export type ScriptLike = {
  src?: string;
  remove(): void;
  addEventListener(type: string, listener: () => void): void;
};

export type EmbedEnv = {
  Cal?: unknown;
};

export type EmbedScriptState = "none" | "loading" | "loaded" | "errored";

export type EmbedScriptTracker = {
  // Attaches listeners to any embed.js tag not seen before.
  refresh(): void;
  getState(): EmbedScriptState;
  // Notified on every tag state change; returns an unsubscribe function.
  subscribe(listener: (state: EmbedScriptState) => void): () => void;
  // Removes tags that fired a real error event; returns how many.
  removeErrored(): number;
};

// Tracks each embed.js <script> tag via its load/error events. Listeners are
// attached once per tag. The aggregate state favours "loading" so an in-flight
// tag is never mistaken for a failed one.
export function createEmbedScriptTracker(deps: {
  findScripts(): Iterable<ScriptLike>;
}): EmbedScriptTracker {
  const tags = new Map<ScriptLike, "loading" | "loaded" | "errored">();
  const listeners = new Set<(state: EmbedScriptState) => void>();

  function aggregate(): EmbedScriptState {
    const states = Array.from(tags.values());
    if (states.includes("loading")) return "loading";
    if (states.includes("loaded")) return "loaded";
    if (states.includes("errored")) return "errored";
    return "none";
  }

  function notify(): void {
    const state = aggregate();
    for (const listener of Array.from(listeners)) listener(state);
  }

  function refresh(): void {
    for (const script of Array.from(deps.findScripts())) {
      if (tags.has(script)) continue;
      tags.set(script, "loading");
      script.addEventListener("load", () => {
        if (tags.get(script) !== "loading") return;
        tags.set(script, "loaded");
        notify();
      });
      script.addEventListener("error", () => {
        if (tags.get(script) !== "loading") return;
        tags.set(script, "errored");
        notify();
      });
    }
  }

  return {
    refresh,
    getState() {
      refresh();
      return aggregate();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    removeErrored() {
      let removed = 0;
      for (const [script, state] of Array.from(tags)) {
        if (state !== "errored") continue;
        script.remove();
        tags.delete(script);
        removed += 1;
      }
      return removed;
    },
  };
}

function asCalObject(value: unknown): Record<string, unknown> | undefined {
  if ((typeof value === "object" && value !== null) || typeof value === "function") {
    return value as Record<string, unknown>;
  }
  return undefined;
}

// embed.js sets Cal.instance when it runs, so its presence means it executed.
export function isEmbedExecuted(env: EmbedEnv): boolean {
  const cal = asCalObject(env.Cal);
  return cal !== undefined && Boolean(cal.instance);
}

// Before a new load attempt: only after a real error event on the previous
// tag (or when the loaded flag is left over with no tag at all) clear the tag
// and Cal.loaded so the next getCalApi() appends a fresh script. A tag that is
// still loading or has loaded is never touched. Returns true when reset.
export function resetStaleEmbed(env: EmbedEnv, tracker: EmbedScriptTracker): boolean {
  if (isEmbedExecuted(env)) return false;
  const state = tracker.getState();
  if (state === "loading" || state === "loaded") return false;
  const cal = asCalObject(env.Cal);
  const removed = tracker.removeErrored();
  const flagged = cal !== undefined && Object.prototype.hasOwnProperty.call(cal, "loaded") && Boolean(cal.loaded);
  if (removed === 0 && !flagged) return false;
  if (cal !== undefined) cal.loaded = false;
  return true;
}

// Resolves once embed.js has executed; rejects when its script errors (or is
// missing, or loaded without executing). There is no time cap: the caller's own
// timer is the backstop for a hang, so a slow download is never an error.
export function waitForEmbedReady(deps: {
  isExecuted(): boolean;
  tracker: EmbedScriptTracker;
}): Promise<void> {
  return new Promise<void>((resolve, reject) => {
    let settled = false;
    const unsubscribe = deps.tracker.subscribe(evaluate);
    function evaluate(state: EmbedScriptState): void {
      if (settled) return;
      if (deps.isExecuted()) {
        settled = true;
        unsubscribe();
        resolve();
      } else if (state !== "loading") {
        settled = true;
        unsubscribe();
        reject(new Error("embed.js did not execute"));
      }
    }
    evaluate(deps.tracker.getState());
  });
}
