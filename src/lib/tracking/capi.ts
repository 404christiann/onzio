import { createHash } from "node:crypto";

export function sha256Normalized(value: string): string {
  return createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

export function fbcFromFbclid(fbclid: string, nowMs: number): string {
  return `fb.1.${nowMs}.${fbclid}`;
}

export type CapiPayloadInput = {
  eventName: string;
  eventId: string;
  eventTimeSeconds: number;
  eventSourceUrl?: string;
  email?: string;
  phone?: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  testEventCode?: string;
};

export type CapiUserData = {
  em?: string[];
  ph?: string[];
  client_ip_address?: string;
  client_user_agent?: string;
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

function present(value: string | undefined): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function buildCapiPayload(input: CapiPayloadInput): CapiPayload {
  const userData: CapiUserData = {};
  if (present(input.email)) userData.em = [sha256Normalized(input.email)];
  if (present(input.phone)) {
    const digits = input.phone.replace(/\D/g, "");
    if (digits) userData.ph = [sha256Normalized(digits)];
  }
  if (present(input.clientIp)) userData.client_ip_address = input.clientIp.trim();
  if (present(input.userAgent)) userData.client_user_agent = input.userAgent;
  if (present(input.fbp)) userData.fbp = input.fbp;
  if (present(input.fbc)) userData.fbc = input.fbc;

  const event: CapiEvent = {
    event_name: input.eventName,
    event_time: input.eventTimeSeconds,
    event_id: input.eventId,
    action_source: "website",
    user_data: userData,
  };
  if (present(input.eventSourceUrl)) event.event_source_url = input.eventSourceUrl;

  const payload: CapiPayload = { data: [event] };
  if (present(input.testEventCode)) payload.test_event_code = input.testEventCode;
  return payload;
}

export type PostHogCaptureBody = {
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
}): PostHogCaptureBody {
  return {
    api_key: input.apiKey,
    event: input.eventName,
    distinct_id: input.distinctId,
    properties: {
      ...(input.properties ?? {}),
      event_id: input.eventId,
      $process_person_profile: false,
    },
  };
}
