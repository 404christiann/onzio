import { test } from "node:test";
import assert from "node:assert/strict";
import {
  isEmbedExecuted,
  resetStaleEmbed,
  waitForEmbed,
} from "../src/lib/booking/embed-loader.ts";

function fakeDoc(srcs: string[]) {
  const removed: string[] = [];
  let scripts = srcs.map((src) => ({
    src,
    remove() {
      removed.push(src);
      scripts = scripts.filter((s) => s.src !== src);
    },
  }));
  return { doc: { querySelectorAll: () => [...scripts] }, removed };
}

test("stale embed.js script is removed and Cal.loaded reset when embed never executed", () => {
  const Cal = Object.assign(() => {}, { loaded: true });
  const { doc, removed } = fakeDoc([
    "https://app.cal.com/embed/embed.js",
    "https://example.com/other.js",
  ]);
  assert.equal(resetStaleEmbed({ Cal }, doc), true);
  assert.deepEqual(removed, ["https://app.cal.com/embed/embed.js"]);
  assert.equal(Cal.loaded, false);
});

test("Cal.loaded alone (script element already gone) is reset", () => {
  const Cal = { loaded: true } as Record<string, unknown>;
  const { doc } = fakeDoc([]);
  assert.equal(resetStaleEmbed({ Cal }, doc), true);
  assert.equal(Cal.loaded, false);
});

test("nothing is reset when embed.js has executed", () => {
  const Cal = Object.assign(() => {}, { loaded: true, instance: {} });
  const { doc, removed } = fakeDoc(["https://app.cal.com/embed/embed.js"]);
  assert.equal(isEmbedExecuted({ Cal }), true);
  assert.equal(resetStaleEmbed({ Cal }, doc), false);
  assert.deepEqual(removed, []);
  assert.equal(Cal.loaded, true);
});

test("first attempt with no Cal and no script is a no-op", () => {
  const { doc, removed } = fakeDoc([]);
  assert.equal(resetStaleEmbed({}, doc), false);
  assert.deepEqual(removed, []);
  assert.equal(isEmbedExecuted({}), false);
});

test("waitForEmbed resolves when the embed executes and rejects at the cap", async () => {
  let executed = false;
  const queue: Array<() => void> = [];
  const deps = {
    isExecuted: () => executed,
    setTimer: (cb: () => void) => {
      queue.push(cb);
      return queue.length;
    },
    clearTimer: () => {},
    maxMs: 300,
    intervalMs: 100,
  };

  const ok = waitForEmbed(deps);
  queue.shift()?.();
  executed = true;
  queue.shift()?.();
  await ok;

  executed = false;
  const bad = waitForEmbed(deps);
  const assertion = assert.rejects(bad);
  while (queue.length) queue.shift()?.();
  await assertion;
});
