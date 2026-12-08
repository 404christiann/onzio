import { ATTRIBUTION_COOKIE, attributionFromSearch, mergeFirstTouch, parseAttributionCookie } from "./attribution.ts";
import type { Attribution } from "./attribution.ts";
import { createClientDeduper } from "./event-id.ts";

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
};

export function readBookingContext(): BookingContext {
  const blocked = isTrackingBlockedInBrowser();
  const fromCookie = parseAttributionCookie(readCookie(ATTRIBUTION_COOKIE));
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
    fbc: blocked ? undefined : readCookie("_fbc"),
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
