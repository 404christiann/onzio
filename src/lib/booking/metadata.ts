import { ATTRIBUTION_KEYS, sanitizeAttribution } from "./attribution.ts";
import type { Attribution } from "./attribution.ts";

// Booking metadata travels through Cal.com as `metadata[key]` prefill params
// and comes back on the webhook `payload.metadata`. Never put PII here.

const CAL_LINK_PATTERN = /^[A-Za-z0-9._/-]{1,100}$/;
const LANG_PATTERN = /^[a-z]{2}$/;
const FB_COOKIE_PATTERN = /^[A-Za-z0-9._-]{1,200}$/;

export function normalizeCalLink(raw: string | undefined): string | undefined {
  if (typeof raw !== "string") return undefined;
  let value = raw.trim();
  if (!value) return undefined;
  if (/^https?:\/\//i.test(value)) {
    try {
      value = new URL(value).pathname.replace(/^\/+/, "");
    } catch {
      return undefined;
    }
  }
  if (!value || value.includes("..") || !CAL_LINK_PATTERN.test(value)) return undefined;
  return value;
}

export type BookingConfigInput = {
  attribution: Attribution;
  lang: string | undefined;
  blocked: boolean;
  fbp: string | undefined;
  fbc: string | undefined;
};

function validFbCookie(value: unknown): string | undefined {
  return typeof value === "string" && FB_COOKIE_PATTERN.test(value) ? value : undefined;
}

export function buildBookingConfig(input: BookingConfigInput): Record<string, string> {
  const config: Record<string, string> = {};
  const attribution = sanitizeAttribution(input.attribution);
  for (const key of ATTRIBUTION_KEYS) {
    if (key === "lang") continue;
    const value = attribution[key];
    if (value !== undefined) config[`metadata[${key}]`] = value;
  }
  const lang = typeof input.lang === "string" && LANG_PATTERN.test(input.lang) ? input.lang : attribution.lang;
  if (lang !== undefined) config["metadata[lang]"] = lang;
  if (input.blocked) {
    config["metadata[tracking_blocked]"] = "1";
  } else {
    const fbp = validFbCookie(input.fbp);
    const fbc = validFbCookie(input.fbc);
    if (fbp !== undefined) config["metadata[fbp]"] = fbp;
    if (fbc !== undefined) config["metadata[fbc]"] = fbc;
  }
  return config;
}

export type MetadataAttribution = {
  attribution: Attribution;
  lang: string | undefined;
  blocked: boolean;
  fbp: string | undefined;
  fbc: string | undefined;
};

function readOwn(record: Record<string, unknown>, key: string): unknown {
  try {
    return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
  } catch {
    return undefined;
  }
}

export function attributionFromMetadata(metadata: unknown): MetadataAttribution {
  const empty: MetadataAttribution = {
    attribution: {},
    lang: undefined,
    blocked: false,
    fbp: undefined,
    fbc: undefined,
  };
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return empty;
  const record = metadata as Record<string, unknown>;
  const raw: Record<string, unknown> = {};
  for (const key of ATTRIBUTION_KEYS) {
    if (key === "lang") continue;
    raw[key] = readOwn(record, key);
  }
  const attribution = sanitizeAttribution(raw);
  const langValue = readOwn(record, "lang");
  const lang = typeof langValue === "string" && LANG_PATTERN.test(langValue) ? langValue : undefined;
  const blocked = readOwn(record, "tracking_blocked") === "1";
  return {
    attribution,
    lang,
    blocked,
    fbp: blocked ? undefined : validFbCookie(readOwn(record, "fbp")),
    fbc: blocked ? undefined : validFbCookie(readOwn(record, "fbc")),
  };
}
