"use client";

import type { AnchorHTMLAttributes } from "react";
import { trackPostHogOnly } from "@/lib/tracking/browser";
import type { PostHogOnlyEvent } from "@/lib/tracking/posthog-only";

/**
 * A plain <a> that also reports a PostHog-only event when it is clicked. The
 * click is never held back or prevented: the browser follows the link as usual
 * and the event goes out over sendBeacon (see sendPostHogOnly).
 */
export function TrackedLink({ event, onClick, children, ...anchor }: AnchorHTMLAttributes<HTMLAnchorElement> & {
  event: PostHogOnlyEvent;
}) {
  return (
    <a
      {...anchor}
      onClick={(clickEvent) => {
        onClick?.(clickEvent);
        trackPostHogOnly(event);
      }}
    >
      {children}
    </a>
  );
}
