"use client";

import { useSyncExternalStore } from "react";
import { OPT_OUT_COOKIE, hasOptOutCookie } from "@/lib/tracking/consent";

const ONE_YEAR_SECONDS = 365 * 24 * 60 * 60;

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// Primitive snapshot ("optedOut|gpc") so React can compare it by value.
function getSnapshot(): string {
  const optedOut = hasOptOutCookie(document.cookie) ? "1" : "0";
  const gpc = navigator.globalPrivacyControl === true ? "1" : "0";
  return `${optedOut}|${gpc}`;
}

function getServerSnapshot(): string | null {
  return null;
}

function writeOptOutCookie(optOut: boolean) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = optOut
    ? `${OPT_OUT_COOKIE}=1; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax${secure}`
    : `${OPT_OUT_COOKIE}=; path=/; max-age=0; SameSite=Lax${secure}`;
  listeners.forEach((listener) => listener());
}

export function PrivacyChoicesToggle() {
  const snapshot = useSyncExternalStore<string | null>(subscribe, getSnapshot, getServerSnapshot);

  if (snapshot === null) {
    return <p aria-live="polite">Checking your current choice…</p>;
  }

  const optedOut = snapshot.startsWith("1");
  const gpc = snapshot.endsWith("1");

  const toggle = () => {
    const optOut = !optedOut;
    if (optOut && typeof window.fbq === "function") {
      try {
        window.fbq("consent", "revoke");
      } catch {
        // Ignore pixel errors.
      }
    }
    writeOptOutCookie(optOut);
  };

  return (
    <div aria-live="polite">
      <p>
        <strong>Current status: {optedOut ? "Opted out" : "Not opted out"}</strong>
      </p>
      {gpc && (
        <p>
          Your browser is sending a Global Privacy Control signal. We honor it automatically, so we do not share your
          data with Meta while it is on.
        </p>
      )}
      <p>
        <button className={optedOut ? "button button-secondary" : "button button-primary"} type="button" onClick={toggle}>
          {optedOut ? "Opt back in" : "Opt out of sharing"}
        </button>
      </p>
    </div>
  );
}
