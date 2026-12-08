import { createHash } from "node:crypto";

// Meta Conversions API and PostHog capture bodies. No client IP or user agent:
// booking webhooks come from cal.com's servers, not the visitor's browser.

export function sha256Normalized(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase(), "utf8").digest("hex");
}

export type CapiUserData = {
  em?: string[];
  fbp?: string;
  fbc?: string;
};

export type CapiEvent = {
  event_name: string;
  event_time: number;
  event_id: string;
  event_source_url?: string;
  action_source: "website";
  user_data: CapiUserData;
};

export type CapiPayload = {
  data: CapiEvent[];
  test_event_code?: string;
};

export function buildCapiPayload(input: {
  eventName: string;
  eventId: string;
  eventTimeSeconds: number;
  eventSourceUrl?: string;
  email?: string;
  fbp?: string;
  fbc?: string;
  testEventCode?: string;
}): CapiPayload {
  const userData: CapiUserData = {};
  if (input.email) userData.em = [sha256Normalized(input.email)];
  if (input.fbp) userData.fbp = input.fbp;
  if (input.fbc) userData.fbc = input.fbc;

  const event: CapiEvent = {
    event_name: input.eventName,
    event_time: Math.floor(input.eventTimeSeconds),
    event_id: input.eventId,
    action_source: "website",
    user_data: userData,
  };
  if (input.eventSourceUrl) event.event_source_url = input.eventSourceUrl;

  const payload: CapiPayload = { data: [event] };
  if (input.testEventCode) payload.test_event_code = input.testEventCode;
  return payload;
}

export type PostHogCapture = {
  api_key: string;
  event: string;
  distinct_id: string;
  properties: Record<string, unknown>;
};

export function buildPostHogCapture(input: {
  apiKey: string;
  distinctId: string;
  eventName: string;
  eventId: string;
  properties?: Record<string, unknown>;
}): PostHogCapture {
  const properties: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input.properties ?? {})) {
    if (value !== undefined) properties[key] = value;
  }
  properties.event_id = input.eventId;
  properties.$process_person_profile = false;
  return {
    api_key: input.apiKey,
    event: input.eventName,
    distinct_id: input.distinctId,
    properties,
  };
}
