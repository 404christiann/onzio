import { test } from "node:test";
import assert from "node:assert/strict";
import { attributionFromMetadata, buildBookingConfig, normalizeCalLink } from "../src/lib/booking/metadata.ts";
import {
  attributionFromSearch,
  mergeFirstTouch,
  parseAttributionCookie,
  sanitizeAttribution,
} from "../src/lib/booking/attribution.ts";

test("normalizeCalLink accepts plain links and full URLs", () => {
  assert.equal(normalizeCalLink("onzio/intro"), "onzio/intro");
  assert.equal(normalizeCalLink("  onzio/intro-call  "), "onzio/intro-call");
  assert.equal(normalizeCalLink("https://cal.com/onzio/intro"), "onzio/intro");
  assert.equal(normalizeCalLink("http://cal.com/onzio/intro?x=1#y"), "onzio/intro");
  assert.equal(normalizeCalLink("team/onzio.futbol/intro_15"), "team/onzio.futbol/intro_15");
});

test("normalizeCalLink rejects empty, traversal and bad characters", () => {
  const bad: Array<string | undefined> = [
    undefined,
    "",
    "   ",
    "https://cal.com/",
    "onzio/../admin",
    "..",
    "https://cal.com/onzio/%zz",
    "onzio intro",
    "onzio/intro?x=1",
    "onzio\"><script>",
    "javascript:alert(1)",
    "a".repeat(101),
  ];
  for (const value of bad) {
    assert.equal(normalizeCalLink(value), undefined, `expected undefined for ${JSON.stringify(value)}`);
  }
});

test("buildBookingConfig maps attribution, lang and fb cookies", () => {
  const config = buildBookingConfig({
    attribution: { utm_source: "facebook", utm_medium: "paid", fbclid: "IwAR1", ref: "partner" },
    lang: "en",
    blocked: false,
    fbp: "fb.1.1700000000000.123",
    fbc: "fb.1.1700000000000.IwAR1",
  });
  assert.deepEqual(config, {
    "metadata[utm_source]": "facebook",
    "metadata[utm_medium]": "paid",
    "metadata[fbclid]": "IwAR1",
    "metadata[ref]": "partner",
    "metadata[lang]": "en",
    "metadata[fbp]": "fb.1.1700000000000.123",
    "metadata[fbc]": "fb.1.1700000000000.IwAR1",
  });
});

test("buildBookingConfig enforces caps and patterns", () => {
  const config = buildBookingConfig({
    attribution: {
      utm_source: "s".repeat(101),
      utm_campaign: "c".repeat(100),
      fbclid: "f".repeat(200),
      utm_term: "t".repeat(150),
    },
    lang: "english",
    blocked: false,
    fbp: "fb.1.1.1;evil",
    fbc: "c".repeat(201),
  });
  assert.deepEqual(config, {
    "metadata[utm_campaign]": "c".repeat(100),
    "metadata[fbclid]": "f".repeat(200),
  });
  for (const [key, value] of Object.entries(config)) {
    const max = key === "metadata[fbclid]" || key === "metadata[fbp]" || key === "metadata[fbc]" ? 200 : 100;
    assert.ok(value.length <= max, key);
  }
});

test("buildBookingConfig marks blocked visitors and drops fb cookies", () => {
  const config = buildBookingConfig({
    attribution: { utm_source: "google" },
    lang: "en",
    blocked: true,
    fbp: "fb.1.1700000000000.123",
    fbc: "fb.1.1700000000000.IwAR1",
  });
  assert.deepEqual(config, {
    "metadata[utm_source]": "google",
    "metadata[lang]": "en",
    "metadata[tracking_blocked]": "1",
  });
});

test("buildBookingConfig never emits PII keys", () => {
  const hostile = {
    utm_source: "ok",
    email: "a@b.co",
    phone: "+15035550100",
    name: "Pat",
  } as unknown as Record<string, string>;
  const config = buildBookingConfig({ attribution: hostile, lang: "en", blocked: false, fbp: undefined, fbc: undefined });
  const allowed = new Set([
    "metadata[utm_source]",
    "metadata[utm_medium]",
    "metadata[utm_campaign]",
    "metadata[utm_term]",
    "metadata[utm_content]",
    "metadata[fbclid]",
    "metadata[ref]",
    "metadata[lang]",
    "metadata[tracking_blocked]",
    "metadata[fbp]",
    "metadata[fbc]",
  ]);
  for (const key of Object.keys(config)) assert.ok(allowed.has(key), key);
  const json = JSON.stringify(config);
  assert.equal(json.includes("a@b.co"), false);
  assert.equal(json.includes("+15035550100"), false);
  assert.equal(json.includes("Pat"), false);
});

test("attributionFromMetadata survives hostile input", () => {
  const empty = { attribution: {}, lang: undefined, blocked: false, fbp: undefined, fbc: undefined };
  for (const input of [undefined, null, "string", 42, [], ["utm_source"], true]) {
    assert.deepEqual(attributionFromMetadata(input), empty);
  }

  const proto = Object.create({ utm_source: "inherited", tracking_blocked: "1" }) as Record<string, unknown>;
  assert.deepEqual(attributionFromMetadata(proto), empty);

  const result = attributionFromMetadata({
    utm_source: { nested: true },
    utm_medium: ["cpc"],
    utm_campaign: "x".repeat(101),
    utm_content: "\u0000\u001f",
    ref: "  partner  ",
    lang: "EN",
    tracking_blocked: 1,
    fbp: "fb.1.1.1 <script>",
    fbc: "fb.1.1.2",
    __proto__: { utm_term: "polluted" },
  });
  assert.deepEqual(result, {
    attribution: { ref: "partner" },
    lang: undefined,
    blocked: false,
    fbp: undefined,
    fbc: "fb.1.1.2",
  });

  assert.equal(attributionFromMetadata({ tracking_blocked: "true" }).blocked, false);
  assert.equal(attributionFromMetadata({ tracking_blocked: "1", fbp: "fb.1.1.1" }).blocked, true);
  assert.equal(attributionFromMetadata({ tracking_blocked: "1", fbp: "fb.1.1.1" }).fbp, undefined);
});

test("attribution helpers sanitize, parse cookies and keep first touch", () => {
  assert.deepEqual(sanitizeAttribution({ utm_source: " x ", other: "y", lang: "es" }), { utm_source: "x", lang: "es" });
  assert.deepEqual(attributionFromSearch("?utm_source=fb&utm_medium=&foo=bar&lang=en"), { utm_source: "fb", lang: "en" });

  const cookie = encodeURIComponent(JSON.stringify({ utm_source: "first", utm_medium: "cpc" }));
  assert.deepEqual(parseAttributionCookie(cookie), { utm_source: "first", utm_medium: "cpc" });
  assert.deepEqual(parseAttributionCookie(JSON.stringify({ ref: "abc" })), { ref: "abc" });
  assert.deepEqual(parseAttributionCookie("%zz"), {});
  assert.deepEqual(parseAttributionCookie("not json"), {});
  assert.deepEqual(parseAttributionCookie(undefined), {});

  assert.deepEqual(mergeFirstTouch({ utm_source: "first" }, { utm_source: "second", utm_medium: "cpc" }), {
    utm_source: "first",
    utm_medium: "cpc",
  });
  assert.deepEqual(mergeFirstTouch({}, { utm_source: "second" }), { utm_source: "second" });
});
