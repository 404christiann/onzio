import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { buildCapiPayload, buildPostHogCapture, fbcFromFbclid, sha256Normalized } from "../src/lib/tracking/capi.ts";

const sha = (value: string) => createHash("sha256").update(value).digest("hex");

const baseInput = {
  eventName: "Lead",
  eventId: "123e4567-e89b-12d3-a456-426614174000",
  eventTimeSeconds: 1_700_000_000,
  eventSourceUrl: "https://onziofutbol.com/",
  email: "  Coach@Example.COM ",
  phone: "(555) 123-4567",
  clientIp: "203.0.113.7",
  userAgent: "Mozilla/5.0",
  fbp: "fb.1.1700000000000.111",
  fbc: "fb.1.1700000000000.abc",
};

test("sha256Normalized trims and lowercases", () => {
  assert.equal(sha256Normalized("  Coach@Example.COM "), sha("coach@example.com"));
});

test("buildCapiPayload hashes email and phone and carries event_id", () => {
  const payload = buildCapiPayload(baseInput);
  assert.equal(payload.data.length, 1);
  const [event] = payload.data;
  assert.equal(event.event_name, "Lead");
  assert.equal(event.event_id, baseInput.eventId);
  assert.equal(event.event_time, 1_700_000_000);
  assert.equal(event.event_source_url, "https://onziofutbol.com/");
  assert.equal(event.action_source, "website");
  assert.deepEqual(event.user_data.em, [sha("coach@example.com")]);
  assert.deepEqual(event.user_data.ph, [sha("5551234567")]);
  assert.equal(event.user_data.client_ip_address, "203.0.113.7");
  assert.equal(event.user_data.client_user_agent, "Mozilla/5.0");
  assert.equal(event.user_data.fbp, baseInput.fbp);
  assert.equal(event.user_data.fbc, baseInput.fbc);
});

test("raw email and phone never appear in the payload", () => {
  const json = JSON.stringify(buildCapiPayload(baseInput)).toLowerCase();
  assert.ok(!json.includes("coach@example.com"));
  assert.ok(!json.includes("example.com"));
  assert.ok(!json.includes("(555) 123-4567"));
  assert.ok(!json.includes("5551234567"));
  assert.ok(!json.includes("123-4567"));
});

test("test_event_code only when set", () => {
  assert.equal("test_event_code" in buildCapiPayload(baseInput), false);
  assert.equal("test_event_code" in buildCapiPayload({ ...baseInput, testEventCode: "" }), false);
  assert.equal(buildCapiPayload({ ...baseInput, testEventCode: "TEST123" }).test_event_code, "TEST123");
});

test("undefined fields are omitted", () => {
  const payload = buildCapiPayload({ eventName: "Lead", eventId: baseInput.eventId, eventTimeSeconds: 1 });
  const [event] = payload.data;
  assert.deepEqual(event.user_data, {});
  assert.equal("event_source_url" in event, false);
  assert.equal(JSON.stringify(payload).includes("undefined"), false);
});

test("fbcFromFbclid", () => {
  assert.equal(fbcFromFbclid("abc", 1_700_000_000_000), "fb.1.1700000000000.abc");
});

test("buildPostHogCapture adds event_id and disables person processing", () => {
  const body = buildPostHogCapture({
    apiKey: "phc_key",
    distinctId: "anon-1",
    eventName: "Lead",
    eventId: "event-0001",
    properties: { lang: "en", utm_source: "meta" },
  });
  assert.deepEqual(body, {
    api_key: "phc_key",
    event: "Lead",
    distinct_id: "anon-1",
    properties: { lang: "en", utm_source: "meta", event_id: "event-0001", $process_person_profile: false },
  });
});
