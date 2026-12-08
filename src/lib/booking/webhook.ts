import { verifyCalSignature } from "./signature.ts";
import { scheduleEventId } from "./event-id.ts";
import { attributionFromMetadata } from "./metadata.ts";
import type { Attribution } from "./attribution.ts";

export type ScheduleEvent = {
  eventId: string;
  email: string | undefined;
  attribution: Attribution;
  lang: string | undefined;
  blocked: boolean;
  fbp: string | undefined;
  fbc: string | undefined;
};

export type CalWebhookResult =
  | { kind: "reject"; status: 401 | 503 | 400; reason: string }
  | { kind: "ignored" }
  | { kind: "schedule"; event: ScheduleEvent };

const MAX_EMAIL_LENGTH = 254;

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function firstAttendeeEmail(attendees: unknown): string | undefined {
  if (!Array.isArray(attendees) || attendees.length === 0) return undefined;
  const first: unknown = attendees[0];
  if (!isRecord(first)) return undefined;
  const email = first.email;
  if (typeof email !== "string") return undefined;
  const trimmed = email.trim();
  if (!trimmed.includes("@") || trimmed.length > MAX_EMAIL_LENGTH) return undefined;
  return trimmed;
}

export function evaluateCalWebhook(input: {
  secret: string | null | undefined;
  signatureHeader: string | null | undefined;
  rawBody: string;
}): CalWebhookResult {
  const { secret, signatureHeader, rawBody } = input;
  if (typeof secret !== "string" || secret.length === 0) {
    return { kind: "reject", status: 503, reason: "not configured" };
  }
  if (!verifyCalSignature(rawBody, signatureHeader, secret)) {
    return { kind: "reject", status: 401, reason: "invalid signature" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return { kind: "reject", status: 400, reason: "invalid json" };
  }
  if (!isRecord(parsed)) return { kind: "reject", status: 400, reason: "invalid json" };

  if (parsed.triggerEvent !== "BOOKING_CREATED") return { kind: "ignored" };

  const payload = isRecord(parsed.payload) ? parsed.payload : undefined;
  const eventId = payload ? scheduleEventId(payload.uid) : undefined;
  if (!payload || !eventId) return { kind: "reject", status: 400, reason: "invalid booking uid" };

  const meta = attributionFromMetadata(payload.metadata);
  return {
    kind: "schedule",
    event: {
      eventId,
      email: firstAttendeeEmail(payload.attendees),
      attribution: meta.attribution,
      lang: meta.lang,
      blocked: meta.blocked,
      fbp: meta.fbp,
      fbc: meta.fbc,
    },
  };
}

export function planScheduleEvents(input: {
  blocked: boolean;
  hasEmail: boolean;
  pixelId: string | null | undefined;
  capiToken: string | null | undefined;
  posthogKey: string | null | undefined;
}): { capi: boolean; posthog: boolean } {
  const capi = !!input.pixelId && !!input.capiToken && !input.blocked && input.hasEmail;
  // Opt-out never disables PostHog: its capture is anonymous (no person profile, no PII).
  const posthog = !!input.posthogKey;
  return { capi, posthog };
}
