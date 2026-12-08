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
