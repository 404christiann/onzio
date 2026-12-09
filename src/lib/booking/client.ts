import {
  ATTRIBUTION_COOKIE,
  attributionFromSearch,
  fbclidAtFromCookie,
  mergeFirstTouch,
  parseAttributionCookie,
} from "./attribution.ts";
import type { Attribution } from "./attribution.ts";
import { createClientDeduper } from "./event-id.ts";
import { resolveFbc, sanitizeUserAgent } from "./metadata.ts";

// Browser-only helpers for the booking embed. No PostHog here: the cal.com
// webhook is the source of truth for the PostHog Schedule event.

const PRIVACY_OPTOUT_COOKIE = "onzio_privacy_optout";

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  try {
    const parts = document.cookie ? document.cookie.split(";") : [];
    for (const part of parts) {
      const index = part.indexOf("=");
      if (index === -1) continue;
      if (part.slice(0, index).trim() === name) return part.slice(index + 1).trim();
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function isTrackingBlockedInBrowser(): boolean {
  try {
    if (typeof navigator !== "undefined") {
      const gpc = (navigator as unknown as { globalPrivacyControl?: unknown }).globalPrivacyControl;
      if (gpc === true) return true;
    }
  } catch {
    // Treat an unreadable navigator as not blocked; the cookie check still runs.
  }
  return readCookie(PRIVACY_OPTOUT_COOKIE) === "1";
}

export type BookingContext = {
  attribution: Attribution;
  lang: "en";
  blocked: boolean;
  fbp: string | undefined;
  fbc: string | undefined;
  userAgent: string | undefined;
};

function readUserAgent(): string | undefined {
  try {
    return typeof navigator !== "undefined" ? sanitizeUserAgent(navigator.userAgent) : undefined;
  } catch {
    return undefined;
  }
}

export function readBookingContext(): BookingContext {
  const blocked = isTrackingBlockedInBrowser();
  const attributionCookie = readCookie(ATTRIBUTION_COOKIE);
  const fromCookie = parseAttributionCookie(attributionCookie);
  let search = "";
  try {
    search = typeof location !== "undefined" ? location.search : "";
  } catch {
    search = "";
  }
  const attribution = mergeFirstTouch(fromCookie, attributionFromSearch(search));
  return {
    attribution,
    lang: "en",
    blocked,
    fbp: blocked ? undefined : readCookie("_fbp"),
    fbc: resolveFbc({
      blocked,
      fbcCookie: readCookie("_fbc"),
      fbclid: attribution.fbclid,
      fbclidAtMs: fbclidAtFromCookie(attributionCookie),
      nowMs: Date.now(),
    }),
    userAgent: blocked ? undefined : readUserAgent(),
  };
}

const deduper = createClientDeduper();

export function fireClientSchedule(eventId: string): void {
  try {
    if (isTrackingBlockedInBrowser()) return;
    if (typeof window === "undefined") return;
    const fbq = (window as unknown as { fbq?: unknown }).fbq;
    if (typeof fbq !== "function") return;
    if (!deduper.shouldFire(eventId)) return;
    (fbq as (...args: unknown[]) => void)("track", "Schedule", {}, { eventID: eventId });
  } catch {
    // Tracking must never break the booking flow.
  }
}
