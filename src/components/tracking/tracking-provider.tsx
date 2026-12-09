"use client";

import { useEffect } from "react";
import {
  ATTRIBUTION_COOKIE,
  ATTRIBUTION_MAX_AGE_SECONDS,
  attributionFromSearch,
  mergeFirstTouch,
  serializeAttributionCookie,
} from "@/lib/tracking/attribution";
import { currentBrowserPlan, getStoredAttribution, loadMetaPixel, registerPostHog, track } from "@/lib/tracking/browser";

const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";

// Module-level so React Strict Mode's double effect run never initializes twice.
let startPromise: Promise<boolean> | undefined;
let pricingViewed = false;

function captureAttribution() {
  try {
    const incoming = attributionFromSearch(window.location.search);
    if (incoming.fbclid) incoming.fbclidAt = Date.now();
    const merged = mergeFirstTouch(getStoredAttribution(), incoming);
    if (Object.keys(merged).length === 0) return;
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${ATTRIBUTION_COOKIE}=${serializeAttributionCookie(merged)}; path=/; max-age=${ATTRIBUTION_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  } catch {
    // Attribution is best effort.
  }
}

/** Resolves to true when at least one integration is active. */
async function startTracking(): Promise<boolean> {
  const plan = currentBrowserPlan();
  if (!plan.meta && !plan.posthog) return false;

  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (plan.meta && pixelId) loadMetaPixel(pixelId);

  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  if (plan.posthog && posthogKey) {
    try {
      const { default: posthog } = await import("posthog-js");
      posthog.init(posthogKey, {
        api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST || DEFAULT_POSTHOG_HOST,
        autocapture: false,
        capture_pageview: false,
        disable_session_recording: true,
        session_recording: { maskAllInputs: true },
        person_profiles: "identified_only",
      });
      registerPostHog(posthog);
    } catch {
      // Analytics failing to load must never affect the page.
    }
  }

  track("PageView");
  return true;
}

function observePricing(): IntersectionObserver | undefined {
  if (pricingViewed) return undefined;
  const pricing = document.getElementById("pricing");
  if (!pricing || typeof IntersectionObserver === "undefined") return undefined;

  const observer = new IntersectionObserver(
    (entries) => {
      if (pricingViewed) return;
      if (entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.4)) {
        pricingViewed = true;
        observer.disconnect();
        track("ViewContent", { content_name: "pricing" });
      }
    },
    { threshold: 0.4 },
  );
  observer.observe(pricing);
  return observer;
}

function ensureStarted(): Promise<boolean> {
  if (!startPromise) {
    captureAttribution();
    startPromise = startTracking().catch(() => false);
  }
  return startPromise;
}

export function TrackingProvider() {
  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    let cancelled = false;

    void ensureStarted().then((active) => {
      if (active && !cancelled) observer = observePricing();
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, []);

  return null;
}

export default TrackingProvider;
