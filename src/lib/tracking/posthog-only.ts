import type { Locale, SitePath } from "../../i18n/locales.ts";
import type { Audience } from "./audience.ts";
import type { PageContext } from "./page-context.ts";

// Events that exist only in PostHog. They never go to Meta, so they are not in
// track()'s TrackEventName (the Meta standard names) and have their own sender.

export type BuyerAudience = Exclude<Audience, "other">;

export type PostHogOnlyEvent =
  | { name: "buyer_card_click"; props: { audience: BuyerAudience; target: SitePath } }
  | { name: "language_switch"; props: { from: Locale; to: Locale } }
  | { name: "assistant_question"; props: { audience: BuyerAudience; question_id: string } };

// Locale-neutral, so the same card groups together on EN and ES.
const BUYER_TARGET = { team: "/teams", league: "/leagues" } as const satisfies Record<BuyerAudience, SitePath>;

/** A click on a "team" or "league" card or link that leads to that buyer's page. */
export function buyerCardClick(audience: BuyerAudience): PostHogOnlyEvent {
  return { name: "buyer_card_click", props: { audience, target: BUYER_TARGET[audience] } };
}

/** A click on the EN/ES switch: `from` is the page's language, `to` the one it links to. */
export function languageSwitch(from: Locale, to: Locale): PostHogOnlyEvent {
  return { name: "language_switch", props: { from, to } };
}

/** A tap on a suggested question in the Ask Onzio chat. `questionId` is the script's id, the same on EN and ES. */
export function assistantQuestion(audience: BuyerAudience, questionId: string): PostHogOnlyEvent {
  return { name: "assistant_question", props: { audience, question_id: questionId } };
}

/** The event's own props plus the page's page_type and lang. */
export function postHogOnlyProperties(event: PostHogOnlyEvent, context: PageContext): Record<string, string> {
  return { ...context, ...event.props };
}

/** The part of posthog-js this sender uses. */
export type PostHogCapturer = {
  capture(name: string, properties?: Record<string, unknown>, options?: { transport?: "sendBeacon"; send_instantly?: boolean }): unknown;
};

/**
 * Fire and forget. These events are sent on a link click that navigates away, so
 * they go out at once over sendBeacon, which the browser finishes after the page
 * unloads. Nothing here delays the click, and nothing throws into it.
 * Returns whether a capture was handed to PostHog.
 */
export function sendPostHogOnly(
  event: PostHogOnlyEvent,
  deps: { enabled: boolean; posthog: PostHogCapturer | undefined; context: PageContext },
): boolean {
  try {
    if (!deps.enabled || !deps.posthog) return false;
    deps.posthog.capture(event.name, postHogOnlyProperties(event, deps.context), {
      transport: "sendBeacon",
      send_instantly: true,
    });
    return true;
  } catch {
    return false;
  }
}
