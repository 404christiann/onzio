import { test } from "node:test";
import assert from "node:assert/strict";
import { EMBED_READY_TIMEOUT_MS, createBookingOpener } from "../src/lib/booking/fallback.ts";

type Pending = { id: number; at: number; callback: () => void };

function setup(options: { rejectOpen?: boolean } = {}) {
  let now = 0;
  let nextId = 1;
  let timers: Pending[] = [];
  const state = { openCalls: 0, fallbacks: 0, rejectOpen: options.rejectOpen === true };

  const opener = createBookingOpener({
    openModal: () => {
      state.openCalls += 1;
      return state.rejectOpen ? Promise.reject(new Error("blocked")) : Promise.resolve();
    },
    onFallback: () => {
      state.fallbacks += 1;
    },
    setTimer: (callback, ms) => {
      const timer = { id: nextId, at: now + ms, callback };
      nextId += 1;
      timers.push(timer);
      return timer.id;
    },
    clearTimer: (handle) => {
      timers = timers.filter((timer) => timer.id !== handle);
    },
  });

  return {
    opener,
    state,
    pendingTimers: () => timers.length,
    advance(ms: number) {
      now += ms;
      const due = timers.filter((timer) => timer.at <= now).sort((a, b) => a.at - b.at);
      timers = timers.filter((timer) => timer.at > now);
      for (const timer of due) timer.callback();
    },
    // Let rejected-promise handlers run.
    flush: () => new Promise<void>((resolve) => setImmediate(resolve)),
  };
}

test("timeout constant is 4000 ms", () => {
  assert.equal(EMBED_READY_TIMEOUT_MS, 4000);
});

test("ready before the timeout means no fallback", async () => {
  const t = setup();
  t.opener.click();
  await t.flush();
  t.advance(EMBED_READY_TIMEOUT_MS - 1);
  t.opener.markReady();
  t.advance(EMBED_READY_TIMEOUT_MS * 2);
  assert.equal(t.state.fallbacks, 0);
  assert.equal(t.state.openCalls, 1);
  assert.equal(t.pendingTimers(), 0);
});

test("no ready signal falls back exactly once after the timeout", async () => {
  const t = setup();
  t.opener.click();
  await t.flush();
  t.advance(EMBED_READY_TIMEOUT_MS - 1);
  assert.equal(t.state.fallbacks, 0);
  t.advance(1);
  assert.equal(t.state.fallbacks, 1);
  t.advance(EMBED_READY_TIMEOUT_MS * 5);
  assert.equal(t.state.fallbacks, 1);
});

test("a second click after a fallback retries without queuing another modal call", async () => {
  const t = setup();
  t.opener.click();
  await t.flush();
  t.advance(EMBED_READY_TIMEOUT_MS);
  assert.equal(t.state.fallbacks, 1);
  assert.equal(t.state.openCalls, 1);

  t.opener.click();
  await t.flush();
  assert.equal(t.state.openCalls, 1, "modal call is still in flight, must not be queued twice");
  t.advance(EMBED_READY_TIMEOUT_MS - 1);
  assert.equal(t.state.fallbacks, 1);
  t.advance(1);
  assert.equal(t.state.fallbacks, 2);
  assert.equal(t.state.openCalls, 1);
});

test("rapid repeat clicks keep a single pending wait", async () => {
  const t = setup();
  t.opener.click();
  t.opener.click();
  t.opener.click();
  await t.flush();
  assert.equal(t.state.openCalls, 1);
  assert.equal(t.pendingTimers(), 1);
  t.advance(EMBED_READY_TIMEOUT_MS);
  assert.equal(t.state.fallbacks, 1);
});

test("a late ready after a fallback is accepted and later clicks open directly", async () => {
  const t = setup();
  t.opener.click();
  await t.flush();
  t.advance(EMBED_READY_TIMEOUT_MS);
  assert.equal(t.state.fallbacks, 1);
  t.opener.markReady();
  t.opener.click();
  await t.flush();
  assert.equal(t.state.openCalls, 2);
  assert.equal(t.pendingTimers(), 0);
  t.advance(EMBED_READY_TIMEOUT_MS * 3);
  assert.equal(t.state.fallbacks, 1);
});

test("openModal rejecting falls back immediately and the next click retries", async () => {
  const t = setup({ rejectOpen: true });
  t.opener.click();
  await t.flush();
  assert.equal(t.state.fallbacks, 1);
  assert.equal(t.pendingTimers(), 0);
  t.advance(EMBED_READY_TIMEOUT_MS * 2);
  assert.equal(t.state.fallbacks, 1);

  t.state.rejectOpen = false;
  t.opener.click();
  await t.flush();
  assert.equal(t.state.openCalls, 2, "a rejected call is not in flight, so it is retried");
  t.opener.markReady();
  t.advance(EMBED_READY_TIMEOUT_MS * 2);
  assert.equal(t.state.fallbacks, 1);
});

test("once ready, later clicks open directly with no fallback", async () => {
  const t = setup();
  t.opener.click();
  await t.flush();
  t.opener.markReady();
  t.opener.click();
  t.opener.click();
  await t.flush();
  assert.equal(t.state.openCalls, 3);
  assert.equal(t.pendingTimers(), 0);
  t.advance(EMBED_READY_TIMEOUT_MS * 3);
  assert.equal(t.state.fallbacks, 0);
});
