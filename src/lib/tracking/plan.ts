function isSet(value: string | undefined): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function planBrowserFanout(input: {
  blocked: boolean;
  pixelId?: string;
  posthogKey?: string;
}): { meta: boolean; posthog: boolean } {
  return {
    meta: isSet(input.pixelId) && !input.blocked,
    posthog: isSet(input.posthogKey),
  };
}

/** Events the server also sends to PostHog; the browser must not capture them there. */
export const SERVER_OWNED_EVENTS: readonly string[] = ["Lead"];

export function shouldCaptureInPostHogFromBrowser(eventName: string): boolean {
  return !SERVER_OWNED_EVENTS.includes(eventName);
}

/** Neutral body for the contact endpoint; `sent` appears only after a real send. */
export function leadResponseBody(realSend: boolean): { ok: true; sent?: true } {
  return realSend ? { ok: true, sent: true } : { ok: true };
}

/** Browser Lead fires only when the server confirms a real send (not the honeypot's neutral ok). */
export function shouldFireBrowserLead(result: { ok?: boolean; sent?: boolean } | null | undefined): boolean {
  return result?.sent === true;
}

export function planLeadEvents(input: {
  emailSent: boolean;
  blocked: boolean;
  pixelId?: string;
  capiToken?: string;
  posthogKey?: string;
}): { capi: boolean; posthog: boolean } {
  if (!input.emailSent) return { capi: false, posthog: false };
  return {
    capi: isSet(input.pixelId) && isSet(input.capiToken) && !input.blocked,
    posthog: isSet(input.posthogKey),
  };
}
