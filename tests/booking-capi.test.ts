import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { buildCapiPayload, buildPostHogCapture, sha256Normalized } from "../src/lib/booking/capi.ts";

const expectedHash = createHash("sha256").update("coach@example.com").digest("hex");

test("sha256Normalized trims and lowercases before hashing", () => {
  assert.equal(sha256Normalized("  Coach@Example.COM "), expectedHash);
  assert.equal(sha256Normalized("coach@example.com"), expectedHash);
});

test("buildCapiPayload hashes the email and carries the event id", () => {
  const payload = buildCapiPayload({
    eventName: "Schedule",
    eventId: "schedule_bk_7Hq2LmN9pQ",
    eventTimeSeconds: 1765188000,
    eventSourceUrl: "https://onziofutbol.com/",
    email: " Coach@Example.com ",
    fbp: "fb.1.1700000000000.123",
    fbc: "fb.1.1700000000000.IwAR1",
  });
  assert.deepEqual(payload, {
    data: [
      {
        event_name: "Schedule",
        event_time: 1765188000,
        event_id: "schedule_bk_7Hq2LmN9pQ",
        event_source_url: "https://onziofutbol.com/",
        action_source: "website",
        user_data: {
          em: [expectedHash],
          fbp: "fb.1.1700000000000.123",
          fbc: "fb.1.1700000000000.IwAR1",
        },
      },
    ],
  });
  const json = JSON.stringify(payload).toLowerCase();
  assert.equal(json.includes("coach@example.com"), false);
  assert.equal(json.includes("@"), false);
});

test("test_event_code is only present when set", () => {
  const base = { eventName: "Schedule", eventId: "schedule_abcdef", eventTimeSeconds: 1, email: "a@b.co" };
  assert.equal("test_event_code" in buildCapiPayload(base), false);
  assert.equal("test_event_code" in buildCapiPayload({ ...base, testEventCode: "" }), false);
  assert.equal(buildCapiPayload({ ...base, testEventCode: "TEST123" }).test_event_code, "TEST123");
});

test("omits undefined fields and never sends client IP or user agent", () => {
  const payload = buildCapiPayload({ eventName: "Schedule", eventId: "schedule_abcdef", eventTimeSeconds: 1.9 });
  const [event] = payload.data;
  assert.equal(event.event_time, 1);
  assert.equal("event_source_url" in event, false);
  assert.deepEqual(event.user_data, {});
  const json = JSON.stringify(payload);
  for (const field of ["client_ip_address", "client_user_agent", "ip", "user_agent"]) {
    assert.equal(json.includes(field), false, field);
  }
  assert.equal(json.includes("undefined"), false);
});

test("buildPostHogCapture is anonymous and carries the event id", () => {
  const capture = buildPostHogCapture({
    apiKey: "phc_test",
    distinctId: "schedule_abcdef",
    eventName: "Schedule",
    eventId: "schedule_abcdef",
    properties: { lang: "en", utm_source: "facebook", source: "cal_webhook", skipped: undefined },
  });
  assert.deepEqual(capture, {
    api_key: "phc_test",
    event: "Schedule",
    distinct_id: "schedule_abcdef",
    properties: {
      lang: "en",
      utm_source: "facebook",
      source: "cal_webhook",
      event_id: "schedule_abcdef",
      $process_person_profile: false,
    },
  });
});
