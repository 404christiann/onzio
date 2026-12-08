// Helpers for loading cal.com's embed.js. The snippet behind getCalApi() sets
// Cal.loaded = true when it appends the script and never resets it, so after a
// failed load later calls would not append a fresh script. These helpers are
// pure and take their environment as arguments so node:test can drive them.

export type ScriptLike = { src?: string; remove(): void };

export type EmbedEnv = {
  Cal?: unknown;
};

export type ScriptSource = {
  querySelectorAll(selector: string): Iterable<ScriptLike>;
};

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

// Before a new load attempt: if embed.js never executed but a previous attempt
// left a script element or the loaded flag behind, clear them so the next
// getCalApi() appends a fresh script. Returns true when something was reset.
export function resetStaleEmbed(env: EmbedEnv, doc: ScriptSource): boolean {
  if (isEmbedExecuted(env)) return false;
  const cal = asCalObject(env.Cal);
  const stale = Array.from(doc.querySelectorAll("script")).filter(
    (script) => typeof script.src === "string" && script.src.includes("embed.js"),
  );
  const flagged = cal !== undefined && Object.prototype.hasOwnProperty.call(cal, "loaded") && Boolean(cal.loaded);
  if (stale.length === 0 && !flagged) return false;
  for (const script of stale) script.remove();
  if (cal !== undefined) cal.loaded = false;
  return true;
}

export const EMBED_POLL_INTERVAL_MS = 100;

// Resolves once isExecuted() is true; rejects after maxMs. Polls only while
// waiting, using injected timers.
export function waitForEmbed(deps: {
  isExecuted(): boolean;
  setTimer(callback: () => void, ms: number): unknown;
  clearTimer(handle: unknown): void;
  maxMs: number;
  intervalMs?: number;
}): Promise<void> {
  const interval = deps.intervalMs ?? EMBED_POLL_INTERVAL_MS;
  return new Promise<void>((resolve, reject) => {
    let waited = 0;
    function check(): void {
      if (deps.isExecuted()) {
        resolve();
        return;
      }
      if (waited >= deps.maxMs) {
        reject(new Error("embed.js did not execute"));
        return;
      }
      waited += interval;
      deps.setTimer(check, interval);
    }
    check();
  });
}
