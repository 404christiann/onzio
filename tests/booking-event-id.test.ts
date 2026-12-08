import { test } from "node:test";
import assert from "node:assert/strict";
import { createClientDeduper, scheduleEventId } from "../src/lib/booking/event-id.ts";

test("browser and webhook derive the same id from the same uid", () => {
  const uid = "kS9d2Jx_f-3Lq";
  // Browser: bookingSuccessfulV2 event detail.data.uid
  const fromEmbed = scheduleEventId({ detail: { data: { uid } } }.detail.data.uid);
  // Server: webhook payload.uid
  const fromWebhook = scheduleEventId({ payload: { uid } }.payload.uid);
  assert.equal(fromEmbed, `schedule_${uid}`);
  assert.equal(fromEmbed, fromWebhook);
  assert.equal(scheduleEventId(uid), scheduleEventId(uid));
});

test("accepts boundary lengths", () => {
  assert.equal(scheduleEventId("abcdef"), "schedule_abcdef");
  assert.equal(scheduleEventId("a".repeat(48)), `schedule_${"a".repeat(48)}`);
});

test("rejects invalid uids", () => {
  const invalid: unknown[] = [
    undefined,
    null,
    123456,
    {},
    ["abcdefg"],
    "",
    "abcde",
    "a".repeat(49),
    "abc def",
    "abc.def",
    "abc/def",
    "abcdef\n",
    "abc<script>",
    "ñandúes",
  ];
  for (const uid of invalid) {
    assert.equal(scheduleEventId(uid), undefined, `expected undefined for ${JSON.stringify(uid)}`);
  }
});

test("deduper fires once per id", () => {
  const deduper = createClientDeduper();
  assert.equal(deduper.shouldFire("schedule_abcdef"), true);
  assert.equal(deduper.shouldFire("schedule_abcdef"), false);
  assert.equal(deduper.shouldFire("schedule_ghijkl"), true);
  assert.equal(deduper.shouldFire("schedule_ghijkl"), false);
  assert.equal(createClientDeduper().shouldFire("schedule_abcdef"), true);
});
