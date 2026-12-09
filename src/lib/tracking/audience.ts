import type { AcceptedContactInterest } from "../contact.ts";
import { isPageType } from "./page-context.ts";
import type { PageType } from "./page-context.ts";

export const AUDIENCES = ["team", "league", "other"] as const;

export type Audience = (typeof AUDIENCES)[number];

export function isAudience(value: unknown): value is Audience {
  return typeof value === "string" && (AUDIENCES as readonly string[]).includes(value);
}

// Typed over every accepted interest, so a new option cannot ship without an audience.
const AUDIENCE_BY_INTEREST: Record<AcceptedContactInterest, Audience> = {
  "team-portal": "team",
  "league-portal": "league",
  "registration-forms": "other",
  "something-else": "other",
  "new-club-website": "team",
  "replace-club-website": "team",
  "learn-about-onzio": "other",
};

/** The Lead audience for a contact-form interest. Anything unrecognized is "other". */
export function audienceForInterest(interest: unknown): Audience {
  if (typeof interest !== "string" || !Object.hasOwn(AUDIENCE_BY_INTEREST, interest)) return "other";
  return AUDIENCE_BY_INTEREST[interest as AcceptedContactInterest];
}

/** The booking audience: the page it was started from. There is no interest field on a booking. */
export function audienceForPageType(pageType: unknown): Audience {
  if (pageType === "teams") return "team";
  if (pageType === "leagues") return "league";
  return "other";
}

const LANG_PATTERN = /^[a-z]{2}$/;

/** The custom props of a Lead or Schedule. page_type and lang are left out when unknown. */
export type AudienceProps = { audience: Audience; page_type?: PageType; lang?: string };

function withContext(audience: Audience, pageType: unknown, lang: unknown): AudienceProps {
  const props: AudienceProps = { audience };
  if (isPageType(pageType)) props.page_type = pageType;
  if (typeof lang === "string" && LANG_PATTERN.test(lang)) props.lang = lang;
  return props;
}

/**
 * The props of a Lead. The browser event and the server CAPI event both build
 * theirs here, so the two copies Meta dedupes by event_id agree.
 */
export function leadProps(input: { interest: unknown; pageType: unknown; lang: unknown }): AudienceProps {
  return withContext(audienceForInterest(input.interest), input.pageType, input.lang);
}

/** The props of a booking's Schedule, which has no interest: the audience follows the page. */
export function scheduleProps(input: { pageType: unknown; lang: unknown }): AudienceProps {
  return withContext(audienceForPageType(input.pageType), input.pageType, input.lang);
}
